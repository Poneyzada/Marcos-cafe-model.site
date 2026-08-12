import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { Sparkles } from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";

interface LiquidMetalButtonProps {
  label?: string;
  onClick?: () => void;
  viewMode?: "text" | "icon";
  width?: number;
  variant?: "red" | "green" | "outline";
  className?: string;
}

export function LiquidMetalButton({
  label = "Get Started",
  onClick,
  viewMode = "text",
  width,
  variant = "red",
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);
  const shaderRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleId = useRef(0);

  const dimensions = useMemo(() => {
    if (viewMode === "icon") {
      return {
        width: 46,
        height: 46,
        innerWidth: 42,
        innerHeight: 42,
        shaderWidth: 46,
        shaderHeight: 46,
      };
    } else {
      const minWidth = label ? Math.max(160, label.length * 9.5 + 44) : 200;
      const calcWidth = width ? Math.max(width, minWidth) : minWidth;
      return {
        width: calcWidth,
        height: 48,
        innerWidth: calcWidth - 4,
        innerHeight: 44,
        shaderWidth: calcWidth,
        shaderHeight: 48,
      };
    }
  }, [viewMode, width, label]);

  // Variant styling for clean luxury borders & colors
  const variantConfig = useMemo(() => {
    if (variant === "green") {
      return {
        innerBg: "linear-gradient(180deg, #25D366 0%, #128C7E 100%)",
        borderColor: isHovered ? "rgba(37, 211, 102, 0.9)" : "rgba(37, 211, 102, 0.6)",
        boxShadow: isHovered
          ? "0 0 20px rgba(37, 211, 102, 0.4), 0 4px 12px rgba(0,0,0,0.3)"
          : "0 0 10px rgba(37, 211, 102, 0.2), 0 2px 6px rgba(0,0,0,0.2)",
        shiftRed: 0.1,
        shiftBlue: 0.8,
        textColor: "#FFFFFF",
      };
    } else if (variant === "outline") {
      return {
        innerBg: "linear-gradient(180deg, #141418 0%, #09090b 100%)",
        borderColor: isHovered ? "rgba(255, 255, 255, 0.6)" : "rgba(255, 255, 255, 0.25)",
        boxShadow: isHovered
          ? "0 0 16px rgba(255, 255, 255, 0.2), 0 4px 12px rgba(0,0,0,0.4)"
          : "0 2px 6px rgba(0,0,0,0.25)",
        shiftRed: 0.3,
        shiftBlue: 0.3,
        textColor: isHovered ? "#FFFFFF" : "rgba(255, 255, 255, 0.75)",
      };
    } else {
      // Red Default
      return {
        innerBg: "linear-gradient(180deg, #FF3300 0%, #991f00 100%)",
        borderColor: isHovered ? "rgba(255, 51, 0, 0.9)" : "rgba(255, 51, 0, 0.6)",
        boxShadow: isHovered
          ? "0 0 20px rgba(255, 51, 0, 0.45), 0 4px 12px rgba(0,0,0,0.3)"
          : "0 0 10px rgba(255, 51, 0, 0.2), 0 2px 6px rgba(0,0,0,0.2)",
        shiftRed: 0.9,
        shiftBlue: 0.2,
        textColor: "#FFFFFF",
      };
    }
  }, [variant, isHovered]);

  useEffect(() => {
    const styleId = "shader-canvas-style-exploded";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .shader-container-exploded canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
          object-fit: cover !important;
        }
        @keyframes ripple-animation {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.6;
          }
          100% {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    const loadShader = async () => {
      try {
        if (shaderRef.current) {
          if (shaderMount.current?.destroy) {
            shaderMount.current.destroy();
            shaderMount.current = null;
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: variantConfig.shiftRed,
              u_shiftBlue: variantConfig.shiftBlue,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            1.0,
          );
        }
      } catch (error) {
        // Silently catch shader init fallback
      }
    };

    loadShader();

    return () => {
      if (shaderMount.current?.destroy) {
        try {
          shaderMount.current.destroy();
        } catch (e) {
          // cleanup
        }
        shaderMount.current = null;
      }
    };
  }, [variantConfig.shiftRed, variantConfig.shiftBlue]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    shaderMount.current?.setSpeed?.(1.5);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    shaderMount.current?.setSpeed?.(1.0);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shaderMount.current?.setSpeed) {
      shaderMount.current.setSpeed(2.5);
      setTimeout(() => {
        if (isHovered) {
          shaderMount.current?.setSpeed?.(1.5);
        } else {
          shaderMount.current?.setSpeed?.(1.0);
        }
      }, 300);
    }

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = { x, y, id: rippleId.current++ };

      setRipples((prev) => [...prev, ripple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    }

    onClick?.();
  };

  return (
    <div className="relative inline-block select-none overflow-visible">
      <div
        style={{
          perspective: "1000px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          style={{
            position: "relative",
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transformStyle: "preserve-3d",
            transition:
              "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
            transform: "none",
          }}
        >
          {/* Text/Label Layer */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              paddingLeft: "16px",
              paddingRight: "16px",
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, gap 0.4s ease",
              transform: "translateZ(20px)",
              zIndex: 30,
              pointerEvents: "none",
            }}
          >
            {viewMode === "icon" && (
              <Sparkles
                size={18}
                style={{
                  color: variant === "green" ? "#25D366" : "#FF3300",
                  filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.8))",
                  transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: "scale(1)",
                }}
              />
            )}
            {viewMode === "text" && (
              <span
                style={{
                  fontSize: "11px",
                  color: variantConfig.textColor,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  textShadow: "0px 1px 3px rgba(0, 0, 0, 0.9)",
                  transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: "scale(1)",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </span>
            )}
          </div>

          {/* Inner Background Pill */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `translateZ(10px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: `${dimensions.innerWidth}px`,
                height: `${dimensions.innerHeight}px`,
                margin: "2px",
                borderRadius: "100px",
                background: variantConfig.innerBg,
                boxShadow: isPressed
                  ? "inset 0px 2px 4px rgba(0, 0, 0, 0.5)"
                  : "none",
                transition:
                  "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              }}
            />
          </div>

          {/* Outer Border Pill */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transformStyle: "preserve-3d",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `translateZ(0px) ${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: `${dimensions.height}px`,
                width: `${dimensions.width}px`,
                borderRadius: "100px",
                border: `1.5px solid ${variantConfig.borderColor}`,
                boxShadow: variantConfig.boxShadow,
                transition:
                  "all 0.4s ease",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-exploded"
                style={{
                  borderRadius: "100px",
                  overflow: "hidden",
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
              />
            </div>
          </div>

          {/* Clickable Overlay */}
          <button
            ref={buttonRef}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              outline: "none",
              zIndex: 40,
              transformStyle: "preserve-3d",
              transform: "translateZ(25px)",
              transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              overflow: "hidden",
              borderRadius: "100px",
            }}
            aria-label={label}
          >
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                style={{
                  position: "absolute",
                  left: `${ripple.x}px`,
                  top: `${ripple.y}px`,
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0) 70%)",
                  pointerEvents: "none",
                  animation: "ripple-animation 0.6s ease-out",
                }}
              />
            ))}
          </button>
        </div>
      </div>
    </div>
  );
}
