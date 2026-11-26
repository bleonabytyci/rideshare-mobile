
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Njoftim = {
  id: string;
  kerkesaId: string;
  udhetimId: string;
  lloji: "kerkesa_pranuar";
  krijuarMe: string;
  lexuarMe: string | null;
};

type Toast = {
  id: string;
  mesazhi: string;
};

export default function Njoftimet() {
  const router = useRouter();

  const [njoftimet, setNjoftimet] = useState<Njoftim[]>([]);
  const [palexuara, setPalexuara] = useState(0);
  const [hapur, setHapur] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [gabimi, setGabimi] = useState("");
  const [dukeHapur, setDukeHapur] = useState<string | null>(null);

  const teParat = useRef(false);
  const idsEShikuara = useRef(new Set<string>());
  const kerkesaAktive = useRef(false);

  const kontrolloNjoftimet = useCallback(async () => {
    if (kerkesaAktive.current) return;

    kerkesaAktive.current = true;

    try {
      const pergjigjja = await fetch("/api/njoftimet", {
        cache: "no-store",
      });

      if (!pergjigjja.ok) return;

      const teDhenat = await pergjigjja.json();

      const lista: Njoftim[] = teDhenat.njoftimet ?? [];

      if (!teParat.current) {
        lista.forEach((njoftim) => {
          idsEShikuara.current.add(njoftim.id);
        });

        teParat.current = true;
      } else {
        const teReja = lista.filter(
          (njoftim) =>
            !idsEShikuara.current.has(njoftim.id) &&
            !njoftim.lexuarMe
        );

        lista.forEach((njoftim) => {
          idsEShikuara.current.add(njoftim.id);
        });

        if (teReja.length > 0) {
          setToasts((aktuale) => [
            ...aktuale,
            ...teReja.map((njoftim) => ({
              id: njoftim.id,
              mesazhi: "Shoferi e ka pranuar kërkesën tënde!",
            })),
          ]);

          teReja.forEach((njoftim) => {
            window.setTimeout(() => {
              setToasts((aktuale) =>
                aktuale.filter((toast) => toast.id !== njoftim.id)
              );
            }, 6000);
          });
        }
      }

      setNjoftimet(lista);
      setPalexuara(teDhenat.palexuara ?? 0);
      setGabimi("");
    } catch {
      // Nëse nuk ka lidhje, kontrolli provohet përsëri.
    } finally {
      kerkesaAktive.current = false;
    }
  }, []);

  useEffect(() => {
    void kontrolloNjoftimet();

    const intervali = window.setInterval(() => {
      void kontrolloNjoftimet();
    }, 5000);

    return () => window.clearInterval(intervali);
  }, [kontrolloNjoftimet]);

  async function hapNjoftimin(njoftimi: Njoftim) {
    if (dukeHapur) return;

    setDukeHapur(njoftimi.id);
    setGabimi("");

    try {
      const pergjigjja = await fetch(
        `/api/njoftimet/${njoftimi.id}`,
        { method: "PATCH" }
      );

      const teDhenat = await pergjigjja.json();

      if (!pergjigjja.ok) {
        throw new Error(
          teDhenat.error ?? "Njoftimi nuk mund të hapet."
        );
      }

      setNjoftimet((lista) =>
        lista.map((item) =>
          item.id === njoftimi.id
            ? teDhenat.njoftimi
            : item
        )
      );

      setPalexuara((numer) =>
        Math.max(
          0,
          numer - (njoftimi.lexuarMe ? 0 : 1)
        )
      );

      setToasts((lista) =>
        lista.filter((toast) => toast.id !== njoftimi.id)
      );

      router.push(
        `/udhetimi/${teDhenat.njoftimi.udhetimId}/kerkesa`
      );
    } catch (error) {
      setGabimi(
        error instanceof Error
          ? error.message
          : "Ndodhi një gabim. Provo përsëri."
      );
    } finally {
      setDukeHapur(null);
    }
  }

  return (
    <>
      <div className="njoftimet-kontroll">
        <button
          type="button"
          className="njoftimet-butoni"
          onClick={() => setHapur((v) => !v)}
          aria-expanded={hapur}
        >
          Njoftimet
          {palexuara > 0 && (
            <span className="njoftimet-numer">
              {palexuara}
            </span>
          )}
        </button>

        {hapur && (
          <div className="njoftimet-paneli">
            <h3>Njoftimet e mia</h3>

            {gabimi && (
              <p role="alert" className="njoftimet-gabim">
                {gabimi}
              </p>
            )}

            {njoftimet.length === 0 ? (
              <p>Nuk ke ende njoftime.</p>
            ) : (
              <ul>
                {njoftimet.map((njoftimi) => (
                  <li
                    key={njoftimi.id}
                    className={
                      njoftimi.lexuarMe
                        ? "njoftim-lexuar"
                        : "njoftim-palexuar"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => void hapNjoftimin(njoftimi)}
                      disabled={dukeHapur !== null}
                    >
                      <strong>
                        Kërkesa jote është pranuar
                      </strong>
                      <span>
                        {new Date(
                          njoftimi.krijuarMe
                        ).toLocaleString("sq-AL")}
                      </span>
                      <span>
                        {njoftimi.lexuarMe
                          ? "E lexuar"
                          : "E palexuar"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="njoftimet-toasts" aria-live="polite">
        {toasts.map((toast) => (
          <button
            type="button"
            key={toast.id}
            className="njoftimet-toast"
            onClick={() => {
              const njoftimi = njoftimet.find(
                (item) => item.id === toast.id
              );

              if (njoftimi) {
                void hapNjoftimin(njoftimi);
              }
            }}
          >
            {toast.mesazhi}
          </button>
        ))}
      </div>
    </>
  );
}
