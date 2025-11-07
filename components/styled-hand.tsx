type StyledHandProps = {
  nailColor: string;
  outfitColor: string;
  handTone: string;
  finishOverlay: string;
};

export function StyledHand({ nailColor, outfitColor, handTone, finishOverlay }: StyledHandProps) {
  return (
    <div className="relative h-72 w-full">
      <div className="absolute inset-x-0 bottom-0 h-20 rounded-full bg-black/30 blur-xl" />

      <div
        className="absolute inset-x-10 bottom-8 h-24 rounded-[60px]"
        style={{
          background: `linear-gradient(120deg, ${outfitColor}, rgba(255,255,255,0.1))`
        }}
      >
        <div className="absolute inset-0 rounded-[60px] border border-white/10" />
      </div>

      <div
        className="absolute inset-x-[18%] bottom-16 h-40 rounded-[120px]"
        style={{
          background: `linear-gradient(135deg, ${handTone}, ${shadeColor(handTone, -12)})`
        }}
      >
        <div
          className="absolute inset-0 rounded-[120px]"
          style={{
            backgroundImage: finishOverlay,
            mixBlendMode: "screen",
            opacity: 0.65
          }}
        />
      </div>

      <Finger index={0} nailColor={nailColor} handTone={handTone} finishOverlay={finishOverlay} />
      <Finger index={1} nailColor={nailColor} handTone={handTone} finishOverlay={finishOverlay} />
      <Finger index={2} nailColor={nailColor} handTone={handTone} finishOverlay={finishOverlay} />
      <Finger index={3} nailColor={nailColor} handTone={handTone} finishOverlay={finishOverlay} />
      <Finger
        index={4}
        nailColor={nailColor}
        handTone={handTone}
        finishOverlay={finishOverlay}
        rotate={8}
        offset={18}
        length={150}
      />
    </div>
  );
}

type FingerProps = {
  index: number;
  nailColor: string;
  handTone: string;
  finishOverlay: string;
  rotate?: number;
  offset?: number;
  length?: number;
};

function Finger({
  index,
  nailColor,
  handTone,
  finishOverlay,
  rotate = -6 + index * 3.5,
  offset = index * 10,
  length = 140 - index * 8
}: FingerProps) {
  const base = 60 + offset;
  return (
    <div
      className="absolute bottom-24 flex w-12 origin-bottom items-center justify-center"
      style={{
        left: `${base}px`,
        transform: `rotate(${rotate}deg)`
      }}
    >
      <div
        className="relative w-12 rounded-full"
        style={{
          height: `${length}px`,
          background: `linear-gradient(145deg, ${handTone}, ${shadeColor(handTone, -10)})`
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundImage: finishOverlay,
            mixBlendMode: "screen",
            opacity: 0.55
          }}
        />

        <div
          className="absolute left-1/2 top-0 h-10 w-8 -translate-x-1/2 rounded-[18px]"
          style={{
            background: `linear-gradient(180deg, ${lightenColor(nailColor, 15)}, ${nailColor})`
          }}
        >
          <div
            className="absolute inset-0 rounded-[18px]"
            style={{
              backgroundImage: finishOverlay,
              mixBlendMode: "screen",
              opacity: 0.45
            }}
          />
        </div>
      </div>
    </div>
  );
}

function shadeColor(color: string, percent: number) {
  return adjustColor(color, percent);
}

function lightenColor(color: string, percent: number) {
  return adjustColor(color, percent);
}

function adjustColor(hexColor: string, percent: number) {
  const sanitized = hexColor.replace("#", "");
  if (sanitized.length !== 6) {
    return hexColor;
  }
  const num = parseInt(sanitized, 16);
  const r = clamp((num >> 16) + Math.round((percent / 100) * 255), 0, 255);
  const g = clamp(((num >> 8) & 0x00ff) + Math.round((percent / 100) * 255), 0, 255);
  const b = clamp((num & 0x0000ff) + Math.round((percent / 100) * 255), 0, 255);
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
