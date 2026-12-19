/* eslint-disable react/prop-types */
import ErrorBoundary from "./ErrorBoundary";

let webgl2Support;

const hasWebGL2 = () => {
  if (webgl2Support === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl2Support = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl2Support = false;
    }
  }
  return webgl2Support;
};

// Error boundaries miss R3F's async renderer failure, so test before mounting anything 3D
const WebGLGuard = ({ fallback, children }) => {
  if (!hasWebGL2()) return fallback;
  return <ErrorBoundary fallback={fallback}>{children}</ErrorBoundary>;
};

export default WebGLGuard;
