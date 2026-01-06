import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function MediaVaultHomepage() {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const frameIdRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    rendererRef.current = renderer;

    // Geometry
    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0x00ff88,
      metalness: 0.6,
      roughness: 0.2,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Light
    const light = new THREE.PointLight(0xffffff, 2);
    light.position.set(5, 5, 5);
    scene.add(light);

    // Animation
    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler (IMPORTANT – error avoid)
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // Cleanup (VERY IMPORTANT – React strict mode safe)
    return () => {
      cancelAnimationFrame(frameIdRef.current);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="homepage-container">
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="bg-canvas"
        style={{ pointerEvents: "none" }}
      />

      {/* Center Title */}
      <div className="center-text">
        MediaVault
      </div>

      {/* Get Started Button */}
      <button
        onClick={() => window.location.href = "/login"}
        style={{
          position: "absolute",
          bottom: "80px",
          left: "50%",
          transform: "translateX(-50%)",
          padding: "14px 34px",
          fontSize: "18px",
          borderRadius: "30px",
          border: "none",
          background: "linear-gradient(135deg,#00ff88,#0088ff)",
          color: "#000",
          cursor: "pointer",
          fontWeight: "bold",
          zIndex: 50
        }}
      >
        Get Started
      </button>
    </div>
  );
}