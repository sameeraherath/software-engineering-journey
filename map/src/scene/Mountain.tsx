// The mountains. Each shape is one SVG <path>.
// "M x y" = move, "L x y" = line to, "C ..." = curve, "Z" = close the shape.

export function Mountain() {
  return (
    <g>
      {/* Far mountain range: pale and hazy, so it looks far away */}
      <path
        className="mtn-far"
        d="M -700 1300 L -700 380 L -560 300 L -420 360 L -300 250 L -160 340 L 0 420 L 110 350 L 200 395 L 330 280 L 450 360 L 560 310 L 700 380
           L 1050 380 L 1180 190 L 1240 230 L 1420 150 L 1520 240 L 1600 215 L 1720 300 L 1850 200 L 1980 290 L 2120 230 L 2300 330 L 2300 1300 Z"
      />
      <path
        className="snow-far"
        d="M 1150 225 L 1180 190 L 1240 230 L 1300 195 L 1420 150 L 1470 190 L 1440 200
           L 1415 185 L 1380 205 L 1320 205 L 1290 215 L 1250 240 L 1215 222 Z"
      />

      {/* Main mountain + side peak */}
      <path
        className="mtn"
        d="M -700 1300 L -700 760 C -500 720, -250 690, -50 630 C 100 576, 200 504, 300 468 C 380 423, 400 360, 470 324
           C 560 270, 650 234, 720 216 L 830 144 L 900 108 L 960 153 C 1020 207, 1080 270, 1130 342
           C 1180 297, 1240 252, 1300 234 C 1360 261, 1450 342, 1650 414 C 1850 480, 2100 540, 2300 560 L 2300 1300 Z"
      />

      {/* Shadow side: the light comes from the left */}
      <path
        className="mtn-shade"
        d="M 900 108 L 960 153 C 1020 207, 1080 270, 1130 342 C 1100 500, 1060 700, 1040 1300
           L 880 1300 C 900 600, 910 350, 900 108 Z"
      />
      <path
        className="mtn-shade"
        d="M 1300 234 C 1360 261, 1450 342, 1650 414 C 1850 480, 2100 540, 2300 560 L 2300 1300 L 1380 1300 C 1350 600, 1320 400, 1300 234 Z"
      />

      {/* Rock lines for a hand-drawn look */}
      <g className="rock-lines">
        <path d="M 560 330 q 30 40 10 90" />
        <path d="M 820 260 q -20 60 10 120" />
        <path d="M 1000 300 q 20 80 -10 150" />
        <path d="M 400 470 q 30 30 20 80" />
        <path d="M 700 420 q -15 40 5 70" />
        <path d="M 1220 360 q 25 60 0 120" />
      </g>

      {/* Snow caps */}
      <path
        className="snow"
        d="M 742 202 L 830 144 L 900 108 L 960 153 L 1005 195 C 985 205, 965 186, 945 204
           C 925 222, 905 196, 885 214 C 865 230, 845 202, 822 222 C 800 238, 785 212, 742 202 Z"
      />
      <path
        className="snow"
        d="M 1250 250 L 1300 234 L 1350 258 C 1334 266, 1320 254, 1306 264 C 1290 272, 1274 256, 1250 250 Z"
      />
    </g>
  );
}
