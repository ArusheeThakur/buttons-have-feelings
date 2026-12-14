import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Canvas } from "@react-three/fiber"

// Stage 0 placeholder: an empty WebGL canvas. Buttons come with the creative brief.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div style={{ position: "fixed", inset: 0 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 35 }} dpr={[1, 2]}>
        <color attach="background" args={["#f2efe9"]} />
      </Canvas>
    </div>
  </StrictMode>,
)
