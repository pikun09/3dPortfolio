// Example shader for hero object
// This can be used with ShaderMaterial for custom effects

uniform float uTime;
uniform float uIntensity;

varying vec3 vPosition;
varying vec3 vNormal;

void main() {
  vec3 color = vec3(0.1, 0.1, 0.15);
  
  // Fresnel effect
  vec3 viewDirection = normalize(cameraPosition - position);
  float fresnel = pow(1.0 - dot(viewDirection, normal), 2.0);
  
  // Add subtle glow
  color += vec3(0.2, 0.4, 0.8) * fresnel * uIntensity;
  
  gl_FragColor = vec4(color, 1.0);
}
