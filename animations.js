// SVG Animations for each topic
function getSVGAnimation(topicId, color) {
    const animations = {
        // Ağaç Yıkımı
        1: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes treeGrow { 
            0%, 100% { transform: scale(0.3); opacity: 0.3; }
            50% { transform: scale(1); opacity: 1; }
          }
          @keyframes treeFall {
            0%, 100% { transform: rotate(0deg); opacity: 1; }
            50% { transform: rotate(90deg); opacity: 0.3; }
          }
          .tree { animation: treeGrow 4s ease-in-out infinite; transform-origin: bottom center; }
          .axe { animation: treeFall 4s ease-in-out infinite; }
        </style>
      </defs>
      <rect class="tree" x="85" y="60" width="30" height="80" fill="#8B4513"/>
      <circle class="tree" cx="100" cy="50" r="40" fill="${color}"/>
      <path class="axe" d="M 150 100 L 170 120 M 160 110 L 180 90" stroke="#666" stroke-width="3"/>
    </svg>`,

        // Su İsrafı
        2: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes drip {
            0% { cy: 60; opacity: 1; }
            100% { cy: 140; opacity: 0; }
          }
          @keyframes tap {
            0%, 50% { d: path("M 80 50 Q 100 40 120 50"); }
            51%, 100% { d: path("M 80 50 Q 100 60 120 50"); }
          }
          .drop { animation: drip 1.5s ease-in infinite; }
          .drop:nth-child(2) { animation-delay: 0.5s; }
          .drop:nth-child(3) { animation-delay: 1s; }
        </style>
      </defs>
      <rect x="70" y="30" width="60" height="20" fill="#999" rx="5"/>
      <circle class="drop" cx="100" cy="60" r="5" fill="${color}"/>
      <circle class="drop" cx="100" cy="60" r="5" fill="${color}"/>
      <circle class="drop" cx="100" cy="60" r="5" fill="${color}"/>
      <rect x="60" y="140" width="80" height="40" fill="${color}" opacity="0.3" rx="5"/>
    </svg>`,

        // Orman Yangını
        3: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes flame {
            0%, 100% { transform: scale(1) translateY(0); opacity: 1; }
            50% { transform: scale(1.2) translateY(-10px); opacity: 0.7; }
          }
          @keyframes extinguish {
            0%, 40% { opacity: 1; }
            60%, 100% { opacity: 0; }
          }
          .flame { animation: flame 1s ease-in-out infinite, extinguish 5s ease-in-out infinite; transform-origin: bottom center; }
          .flame:nth-child(2) { animation-delay: 0.2s; }
          .flame:nth-child(3) { animation-delay: 0.4s; }
        </style>
      </defs>
      <ellipse cx="100" cy="160" rx="60" ry="10" fill="#8B4513"/>
      <path class="flame" d="M 80 140 Q 80 100 100 80 Q 120 100 120 140 Z" fill="#ff6b35"/>
      <path class="flame" d="M 90 130 Q 90 100 100 85 Q 110 100 110 130 Z" fill="#ffd93d"/>
      <path class="flame" d="M 95 120 Q 95 100 100 90 Q 105 100 105 120 Z" fill="#fff"/>
    </svg>`,

        // Hava Kirliliği
        4: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes smoke {
            0% { opacity: 0.8; transform: translateY(0) scale(0.5); }
            100% { opacity: 0; transform: translateY(-50px) scale(1.5); }
          }
          @keyframes clear {
            0%, 50% { opacity: 0.8; }
            51%, 100% { opacity: 0; }
          }
          .smoke { animation: smoke 3s ease-out infinite, clear 6s ease-in-out infinite; }
          .smoke:nth-child(2) { animation-delay: 1s; }
          .smoke:nth-child(3) { animation-delay: 2s; }
        </style>
      </defs>
      <rect x="60" y="120" width="30" height="60" fill="#666"/>
      <rect x="110" y="120" width="30" height="60" fill="#666"/>
      <circle class="smoke" cx="75" cy="100" r="20" fill="#999"/>
      <circle class="smoke" cx="125" cy="100" r="20" fill="#999"/>
      <circle class="smoke" cx="100" cy="90" r="25" fill="#999"/>
      <circle cx="100" cy="50" r="30" fill="${color}" opacity="0.5"/>
    </svg>`,

        // Plastik Kirliliği
        5: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
          }
          @keyframes disappear {
            0%, 60% { opacity: 1; }
            100% { opacity: 0; }
          }
          .plastic { animation: float 3s ease-in-out infinite, disappear 6s ease-in-out infinite; }
          .plastic:nth-child(2) { animation-delay: 1s; }
          .plastic:nth-child(3) { animation-delay: 2s; }
        </style>
      </defs>
      <ellipse cx="100" cy="150" rx="80" ry="30" fill="${color}" opacity="0.3"/>
      <rect class="plastic" x="70" y="100" width="20" height="30" fill="#ff4757" rx="3"/>
      <circle class="plastic" cx="120" cy="110" r="10" fill="#ff4757"/>
      <path class="plastic" d="M 90 120 L 100 130 L 110 120 Z" fill="#ff4757"/>
    </svg>`,

        // Default animation for other topics
        default: `<svg viewBox="0 0 200 200">
      <defs>
        <style>
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.1); opacity: 1; }
          }
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .icon { animation: pulse 2s ease-in-out infinite; transform-origin: center; }
          .circle { animation: rotate 4s linear infinite; transform-origin: center; }
        </style>
      </defs>
      <circle class="circle" cx="100" cy="100" r="60" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="10 5"/>
      <circle class="icon" cx="100" cy="100" r="40" fill="${color}" opacity="0.3"/>
      <text x="100" y="115" text-anchor="middle" font-size="40" fill="${color}">✓</text>
    </svg>`
    };

    return animations[topicId] || animations.default;
}
