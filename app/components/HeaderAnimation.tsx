"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function createTextureForText(
  text: string,               // Görselleştirmek istediğin metin
  font: string,               // Kullanılacak font ailesi (örneğin "Bebas Neue")
  unitWidth: number,          // Three.js sahnesinde plane'in genişliği (unit cinsinden)
  unitHeight: number,         // Plane'in yüksekliği (unit cinsinden)
  color = "#1a1a1a",          // Yazı rengi (varsayılan koyu gri)
  fontWeight = "400"          // Yazı kalınlığı (varsayılan yarı kalın)
) {

  // ✏️ Yazının gerçek piksel boyutunu ölçmek için geçici bir canvas oluşturuyoruz
  const tempCanvas = document.createElement("canvas");
  const tempCtx = tempCanvas.getContext("2d")!;

  // 📐 Font boyutunu unitWidth ve unitHeight'e göre tahmini olarak hesaplıyoruz
  const estimatedFontSize = Math.min(unitWidth, unitHeight) * 200; // unit → px dönüşümü
  tempCtx.font = `${fontWeight} ${estimatedFontSize}px ${font}`;

  // 📏 Yazının genişliğini ölçüyoruz (text'e göre dinamik)
  const metrics = tempCtx.measureText(text);
  const textWidth = metrics.width;
  const textHeight = estimatedFontSize; // Yükseklik genellikle fontSize kadar olur

  // 🧱 Canvas boyutunu yazının etrafına padding ekleyerek belirliyoruz
  const padding = 0; // Görsel boşluk için padding
  const canvasWidth = Math.ceil(textWidth + padding * 2);   // Yazının sağ-sol boşlukları
  const canvasHeight = textHeight; // Yazının üst-alt boşlukları

  // 🖼️ Gerçek canvas'ı oluşturuyoruz ve retina ekranlar için çözünürlüğü artırıyoruz
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth ;   
  canvas.height = canvasHeight ;

  const ctx = canvas.getContext("2d", { alpha: true })!;

  // ✍️ Yazı stilini ayarlıyoruz
  ctx.font = `${fontWeight} ${estimatedFontSize}px ${font}`;
  ctx.textAlign = "center";     // Yatayda ortalama
  ctx.textBaseline = "middle";  // Dikeyde ortalama
  ctx.fillStyle = color;        // Yazı rengi

  // 🧾 Yazıyı tam ortalayarak canvas'a çiziyoruz
  ctx.fillText(text, canvasWidth / 2, canvasHeight / 2);

  // 🧵 Canvas'tan bir THREE.js texture oluşturuyoruz
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter; // Küçük boyutlarda yumuşatma
  texture.magFilter = THREE.LinearFilter; // Büyük boyutlarda yumuşatma
  texture.needsUpdate = true;             // Texture'ın güncellenmesi gerektiğini belirtiyoruz

  return texture; // 🎁 Shader'da kullanılacak texture'ı döndürüyoruz
}

// Ortak props
type BaseTextProps = {
  text: string;
  font?: string;
  color?: string;
  fontWeight?: string;
};

// DistortedMesh için canvasRef ekle
type DistortedMeshProps = BaseTextProps & {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
};

const DistoredMesh = ({
  text,
  font,
  color = "#f2eadf",
  // fontWeight = "600",
  canvasRef,
}: DistortedMeshProps) => {
  //* Animasyon için window değerleri ve meshin referansı lazım.
  const meshRef = useRef<THREE.Mesh>(null);
  // Size piksel cinsinden canvasın değerlerini döner width,height
  // Viewport camera açısından unit birim olarak döner geometry için viewport kullan , mouse eventi gibi yapılarda size kullanarka mouseun yerini keşfet.
  const { viewport } = useThree();

  //* Mouse başlnagıç değerleri
  const mouse = useRef({ x: 0.5, y: 0.5 });
  const targetMouse = useRef({ x: 0.5, y: 0.5 });
  const prevMouse = useRef({ x: 0.5, y: 0.5 });
  const easeFactor = useRef(0.02);
  //* YUKARDA oluşturduğumuz texture fonksiyonunu çağırma.
  const root = document.documentElement;
  // const font = getComputedStyle(root)
  //   .getPropertyValue("--font-bebas")
  //   .replace(/"/g, "")
  //   .trim();
  const actualFont =
    font ||
    getComputedStyle(root)
      .getPropertyValue("--font-bebas")
      .replace(/"/g, "")
      .trim();

  const texture = useMemo(
    () =>
      createTextureForText(
        text,
        actualFont,
        viewport.width,
        viewport.height,
        color
      ),
    [ viewport.width, viewport.height,actualFont,color,text]
  );
  const aberrationIntensity = useRef(0.0); // animasyon mantığı burada

  //* Uniformslar shadera dışarıdan verilebilen animasyon için gerekli özellikler
  const uniforms = useRef({
    //*u_texture , oluşturduğumuz texture için gerekli
    u_texture: { value: texture },
    u_mouse: { value: new THREE.Vector2(mouse.current.x, mouse.current.y) },
    u_prevMouse: {
      value: new THREE.Vector2(prevMouse.current.x, prevMouse.current.y),
    },
    u_aberrationIntensity: { type: "f", value: 0.0 },
  });

  //* useFrame hooku three.jsin frame by frame animasyonu için gerekli

  useFrame(() => {
    mouse.current.x +=
      (targetMouse.current.x - mouse.current.x) * easeFactor.current;
    mouse.current.y +=
      (targetMouse.current.y - mouse.current.y) * easeFactor.current;

    prevMouse.current.x +=
      (mouse.current.x - prevMouse.current.x) * easeFactor.current;
    prevMouse.current.y +=
      (mouse.current.y - prevMouse.current.y) * easeFactor.current;

    // 🔥 Hız hesaplama burada
    const dx = mouse.current.x - prevMouse.current.x;
    const dy = mouse.current.y - prevMouse.current.y;
    const speed = Math.sqrt(dx * dx + dy * dy);

    aberrationIntensity.current += speed * 0.2;
    aberrationIntensity.current *= 0.98;

    uniforms.current.u_aberrationIntensity.value = aberrationIntensity.current;

    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.u_mouse.value.set(mouse.current.x, mouse.current.y);
      uniforms.current.u_aberrationIntensity.value =
        aberrationIntensity.current;
      mat.uniforms.u_prevMouse.value.set(
        prevMouse.current.x,
        prevMouse.current.y
      );
    }
  });

  //* Vertex shader -> piksellerin konum bilgileri için gerekli, fragmentShader animasyon ve diğer her şey için gerekli shader bu ikisinden oluşur.

  const vertexShader = `
    varying vec2 vUv;
    void main(){
        vUv=uv;
        gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.0);
    }
`;
  const fragmentShader = `
    varying vec2 vUv;
    uniform sampler2D u_texture;
    uniform vec2 u_mouse;
    uniform vec2 u_prevMouse;
    uniform float u_aberrationIntensity;

    
    void main(){
      vec2 gridUV = floor(vUv * vec2(20.0,20.0)) / vec2(20.0,20.0);
      vec2 centerOfPixel = gridUV + vec2(1.0/20.0,1.0/20.0);

      vec2 mouseDirection = u_mouse - u_prevMouse;
      vec2 pixelToMouseDirection = centerOfPixel - u_mouse;
      float pixelDistanceToMouse = length(pixelToMouseDirection);
      float strength = smoothstep(0.3, 0.0, pixelDistanceToMouse);

      //* uvOffset → etkiyi hesaplıyor (ne kadar ve hangi yönde kaydırma).
      //*uv → orijinal UV’den offset çıkarıp yeni dokunun okunacağı koordinat yapıyor.
      vec2 uvOffset = strength * -mouseDirection * 0.2;
      vec2 uv = vUv - uvOffset;
// gl_FragColor = texture2D(u_texture, uv); // Chromatic aberationsız animasyon.
      vec4 colorR = texture2D(u_texture, uv + vec2(strength * u_aberrationIntensity * 0.001, 0.0));
        vec4 colorG = texture2D(u_texture, uv);
        vec4 colorB = texture2D(u_texture, uv - vec2(strength * u_aberrationIntensity * 0.001, 0.0));

gl_FragColor = vec4(colorR.r, colorG.g, colorB.b, texture2D(u_texture, uv).a);
    }
`;

  return (
    <mesh
      ref={meshRef}
      //   scale={[viewport.width, viewport.height, 1]}
      onPointerMove={(e) => {
        if (!canvasRef.current) return;
        const bounds = canvasRef.current.getBoundingClientRect();
        const x = (e.clientX - bounds.left) / bounds.width;
        const y = (e.clientY - bounds.top) / bounds.height;

        targetMouse.current = {
          x,
          y: 1 - y,
        };
        easeFactor.current = 0.04;
      }}
      onPointerEnter={() => {
        easeFactor.current = 0.02;
      }}
      onPointerLeave={() => {
        targetMouse.current = { ...prevMouse.current };
        easeFactor.current = 0.02;
      }}
    >
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms.current}
      />
    </mesh>
  );
};

const HeaderAnimation = ({ text, color, font, fontWeight }: BaseTextProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  return (
    <Canvas
      ref={canvasRef}
      gl={{ antialias: true, alpha: true }}
      orthographic
      className="w-full h-full relative z-[0]   "
      camera={{ zoom: 100, position: [0, 0, 10] }}
    >
      <DistoredMesh
        canvasRef={canvasRef}
        text={text}
        font={font}
        color={color}
        fontWeight={fontWeight}
      />
    </Canvas>
  );
};

export default HeaderAnimation;
