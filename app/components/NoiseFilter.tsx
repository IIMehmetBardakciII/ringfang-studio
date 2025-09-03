const NoiseFilter = () => {
  return (
    <svg style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="1" result="noise"/>
          <feFlood floodColor="#000000" floodOpacity="0.1" result="color"/>
          <feComposite in="color" in2="noise" operator="in" result="coloredNoise"/>
          <feBlend in="SourceGraphic" in2="coloredNoise" mode="overlay"/>
        </filter>
      </defs>
    </svg>
  );
};


export default NoiseFilter;
