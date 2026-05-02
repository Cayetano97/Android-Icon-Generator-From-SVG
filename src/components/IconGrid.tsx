import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Package } from "lucide-react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import {
  ANDROID_ICON_SIZES,
  ADAPTIVE_ICON_SIZES,
  svgToPng,
  dataUrlToBlob,
  type IconSize,
} from "@/lib/android-icons";
import { useLocale } from "@/hooks/use-locale";

interface GeneratedIcon {
  meta: IconSize;
  dataUrl: string;
}

interface IconGridProps {
  svgDataUrl: string;
  fileName: string;
}

export default function IconGrid({ svgDataUrl, fileName }: IconGridProps) {
  const [icons, setIcons] = useState<GeneratedIcon[]>([]);
  const [adaptiveIcons, setAdaptiveIcons] = useState<GeneratedIcon[]>([]);
  const [generating, setGenerating] = useState(true);

  const { t } = useLocale();

  useEffect(() => {
    setGenerating(true);
    Promise.all([
      Promise.all(
        ANDROID_ICON_SIZES.map(async (meta) => ({
          meta,
          dataUrl: await svgToPng(svgDataUrl, meta.size),
        })),
      ),
      Promise.all(
        ADAPTIVE_ICON_SIZES.map(async (meta) => ({
          meta,
          dataUrl: await svgToPng(svgDataUrl, meta.size),
        })),
      ),
    ]).then(([std, adaptive]) => {
      setIcons(std);
      setAdaptiveIcons(adaptive);
      setGenerating(false);
    });
  }, [svgDataUrl]);

  const downloadSingle = (icon: GeneratedIcon, type: string) => {
    const link = document.createElement("a");
    link.href = icon.dataUrl;
    const baseName = fileName
      .replace(".svg", "")
      .toLowerCase()
      .replace(/\s+/g, "_");
    link.download = `${baseName}_${type}_${icon.meta.name}.png`;
    link.click();
  };

  const downloadAll = async () => {
    const zip = new JSZip();

    icons.forEach((icon) => {
      const folder = zip.folder(icon.meta.folder);
      folder?.file("ic_launcher.png", dataUrlToBlob(icon.dataUrl));
    });

    const adaptiveFolder = zip.folder("adaptive-foreground");
    adaptiveIcons.forEach((icon) => {
      const sub = adaptiveFolder?.folder(icon.meta.folder);
      sub?.file("ic_launcher_foreground.png", dataUrlToBlob(icon.dataUrl));
    });

    const blob = await zip.generateAsync({ type: "blob" });
    const baseName = fileName.replace(".svg", "");
    saveAs(blob, `${baseName}_android_icons.zip`);
  };

  if (generating) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span className="ml-3 font-heading text-muted-foreground">
          {t("generating")}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Download all */}
      <div className="flex justify-end">
        <button
          onClick={downloadAll}
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-sm font-semibold text-primary-foreground active:scale-[0.96] transition-[scale,background-color] duration-150 ease-out hover:opacity-90 glow"
        >
          <Package className="h-4 w-4" />
          {t("download.all")}
        </button>
      </div>

      {/* Standard icons */}
      <Section
        title={t("section.standard")}
        icons={icons}
        onDownload={(i) => downloadSingle(i, "standard")}
        downloadLabel={t("download.single")}
      />

      {/* Adaptive icons */}
      <Section
        title={t("section.adaptive")}
        icons={adaptiveIcons}
        onDownload={(i) => downloadSingle(i, "adaptive")}
        downloadLabel={t("download.single")}
      />
    </motion.div>
  );
}

function Section({
  title,
  icons,
  onDownload,
  downloadLabel,
}: {
  title: string;
  icons: GeneratedIcon[];
  onDownload: (i: GeneratedIcon) => void;
  downloadLabel: string;
}) {
  return (
    <div>
      <h2 className="mb-4 font-heading text-lg text-foreground">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {icons.map((icon, idx) => (
          <motion.div
            key={icon.meta.folder}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="group flex items-center gap-4 rounded-2xl p-4 shadow-border shadow-border-hover bg-card"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-secondary">
              <img
                src={icon.dataUrl}
                alt={icon.meta.name}
                className="max-h-12 max-w-12"
                style={{
                  imageRendering: icon.meta.size <= 48 ? "pixelated" : "auto",
                }}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm text-foreground">
                {icon.meta.folder}
              </p>
              <p className="text-xs text-muted-foreground">
                <span className="tabular-nums">{icon.meta.size}</span>×
                <span className="tabular-nums">{icon.meta.size}</span>px ·{" "}
                {icon.meta.description}
              </p>
            </div>
            <button
              onClick={() => onDownload(icon)}
              className="relative shrink-0 rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-primary after:absolute after:-inset-1 active:scale-[0.96] transition-[scale,background-color] duration-150 ease-out"
              title={downloadLabel}
            >
              <Download className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
