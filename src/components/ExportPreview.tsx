import React, { useMemo } from "react";
import { ExportPreviewProps, PositionPreset } from "../global";
import { en } from "../i18n/en";


// Derive transform styles dynamically based on scaled frame dimensions
const getExportDeviceStyle = (
  preset: PositionPreset,
): React.CSSProperties => {

  switch (preset) {
    case "centered":     return {};
    case "bleed-bottom": return { transform: "translateY(30%)" };
    case "bleed-top":    return { transform: "translateY(-30%)" };
    case "float-center": return { transform: `translateY(-${scaledHeight * 0.06}px)`, filter: shadow };
    case "float-bottom": return { transform: `translateY(${scaledHeight * 0.05}px)`,  filter: shadow };
    case "tilt-left":    return { transform: "rotate(-8deg) translateY(-8px)" };
    case "tilt-right":   return { transform: "rotate(8deg) translateY(-8px)" };
    case "perspective":  return { transform: `perspective(${p}px) rotateY(12deg)` };
  }
};

const DEVICE_CONTAINER_ALIGN: Record<PositionPreset, string> = {
  "centered":     "items-center",
  "bleed-bottom": "items-end",
  "bleed-top":    "items-start",
  "float-center": "items-center",
  "float-bottom": "items-end",
  "tilt-left":    "items-center",
  "tilt-right":   "items-center",
  "perspective":  "items-center",
};

export const ExportPreview: React.FC<ExportPreviewProps> = ({
  exportRef,
  title,
  subtitle,
  screenshot,
  textAlign,
  bgStyle,
  customBg,
  layout,
  titleColor,
  subtitleColor,
  positionPreset
}) => {
  const isInverted = layout === "inverted";

  const titleStyle = useMemo(
    () => ({
      unicodeBidi: "plaintext" as const,
      direction: "ltr" as const,
      textAlign,
      color: titleColor,
    }),
    [textAlign, titleColor]
  );

  const subtitleStyle = useMemo(
    () => ({
      unicodeBidi: "plaintext" as const,
      direction: "ltr" as const,
      textAlign,
      color: subtitleColor,
    }),
    [textAlign, subtitleColor]
  );

  const containerStyle = useMemo(
    () => ({
      overflow: "hidden",
      textAlign,
      background: customBg || undefined,
    }),
    [customBg, textAlign]
  );

  const TextBlock = (
    <div className="space-y-8">
      <h2
        className="text-8xl font-bold leading-tight"
        style={titleStyle}
      >
        {title}
      </h2>

      <p
        className="text-5xl leading-snug"
        style={subtitleStyle}
      >
        {subtitle}
      </p>
    </div>
  );

  const PhoneNotch = () => (
    <>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-6 bg-black rounded-b-2xl z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-2.5 bg-gray-700 rounded-full mt-[10px]" />
    </>
  );

  

  return (
    <div className="invisible absolute pointer-events-none">
      <div
        ref={exportRef}
        className={`relative w-[1290px] h-[2796px] px-32 pt-32 pb-32 rounded-xl shadow-xl flex flex-col ${
          customBg ? "" : bgStyle
        }`}
        style={containerStyle}
      >
        {!isInverted && TextBlock}

        <div className="flex-1 flex items-center justify-center">
          <div style={getExportDeviceStyle(positionPreset)}>
          <div className="bg-black rounded-[110px] p-6 border-[10px] border-black">
            <div className="w-[950px] h-[1900px] bg-white rounded-[106px] overflow-hidden relative flex items-center justify-center">
              <PhoneNotch />

              {screenshot ? (
                <img
                  src={screenshot}
                  alt={en.exportPreview.altScreenshot}
                  className={`object-cover w-full h-full ${
                    isInverted ? "rotate-180" : ""
                  }`}
                />
              ) : (
                <span className="text-gray-400 text-2xl text-center">
                  {en.exportPreview.noScreenshot}
                </span>
              )}
              
            </div>
          </div>
          </div>
          
        </div>

        {isInverted && <div className="mt-16">{TextBlock}</div>}
      </div>
    </div>
  );
};
