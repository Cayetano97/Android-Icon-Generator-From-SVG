import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Globe, RefreshCcw } from "lucide-react";
import SvgDropzone from "@/components/SvgDropzone";
import IconGrid from "@/components/IconGrid";
import { useLocale } from "@/hooks/use-locale";

import { Locale } from "@/lib/i18n";

const Index = () => {
  const [svg, setSvg] = useState<{ dataUrl: string; name: string } | null>(
    null,
  );
  const { t, locale, setLocale, availableLocales } = useLocale();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-5">
          <Smartphone className="h-6 w-6 text-primary" />
          <h1 className="font-heading text-xl font-bold text-foreground">
            Android Icon Generator
          </h1>
          <div className="ml-auto flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-md border border-border bg-background px-2 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {availableLocales.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <p className="text-muted-foreground">{t("app.subtitle")}</p>
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          {!svg ? (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: -10,
                transition: { duration: 0.15, ease: "easeIn" },
              }}
              transition={{ duration: 0.2 }}
            >
              <SvgDropzone
                onFileLoad={(dataUrl, name) => setSvg({ dataUrl, name })}
              />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: -10,
                transition: { duration: 0.15, ease: "easeIn" },
              }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              <div className="flex items-center gap-3 rounded-2xl p-4 shadow-border shadow-border-hover backdrop-blur-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted/50">
                  <img
                    src={svg.dataUrl}
                    alt="SVG original"
                    className="h-8 w-8"
                  />
                </div>
                <div>
                  <p className="font-heading text-sm font-medium text-foreground">
                    {svg.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t("source.label")}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSvg(null)}
                  className="ml-auto flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 font-heading text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                >
                  <RefreshCcw className="h-3 w-3" />
                  {t("source.change")}
                </motion.button>
              </div>
              <IconGrid svgDataUrl={svg.dataUrl} fileName={svg.name} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Index;
