const highlights = [
  {
    title: "पारंपरिक खेती की आत्मा",
    description:
      "हल किसान और बैलों के तालमेल का प्रतीक है, जो भूमि को जागृत कर आने वाली फसल का स्वागत करता है।",
  },
  {
    title: "धरती से संवाद",
    description:
      "धरती की बनावट और मिट्टी की सुगंध, मानव और प्रकृति के अटूट रिश्ते को दर्शाती है।",
  },
  {
    title: "मेहनत की लहरें",
    description:
      "हर पंक्ति में पसीना, धैर्य और उम्मीदें समाई हैं—ये ही हर भारतीय खेत की धड़कन हैं।",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fdf6e6] via-[#f7ebc8] to-[#e1d0a1] pb-24 font-sans text-[#3b2b11]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-16 sm:px-10 lg:pt-24">
        <header className="flex flex-col gap-4 text-center lg:text-left">
          <p className="text-sm uppercase tracking-[0.3em] text-[#9b7632]">
            ग्रामीण भारत की झलक
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#2a1b0c] sm:text-5xl">
            किसान और दो बैलों के साथ खेत में हल चलाते हुए दृश्य
          </h1>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-[#594224] lg:mx-0">
            यह दृश्य किसान की अटूट मेहनत, मिट्टी से उसका रिश्ता और दो बैलों के
            तालमेल को जीवंत करता है। सूर्योदय की नरम रोशनी में मिट्टी की रेखाएँ
            चमक उठती हैं और दूर तक फैली धरती आने वाली फसल का संकेत देती है।
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
          <section className="flex flex-col gap-8">
            <div className="rounded-2xl border border-[#dcb86c]/60 bg-[#fff9eb]/90 p-8 shadow-[0_20px_80px_-40px_rgba(68,43,12,0.6)] backdrop-blur">
              <h2 className="text-2xl font-semibold text-[#2a1b0c]">
                दृश्य की अनुभूति
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5f4527]">
                किसान की मजबूत पकड़, बैलों की संयुक्त चाल और पीछे मिट्टी में
                उभरती सीधी रेखाएँ मेहनत की लय को दर्शाती हैं। आसमान में उगता सूरज
                नई उम्मीदों का इशारा है और उसके रंग खेत की सतह पर बिखरते हैं।
                मिट्टी पर हल के निशान आने वाले मौसम की तैयारी की कहानी कहते हैं।
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#dcb86c]/60 bg-[#fff7e4] p-6 shadow-[0_16px_40px_-30px_rgba(68,43,12,0.75)]"
                >
                  <h3 className="text-lg font-semibold text-[#2f210f]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#614627]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="relative">
            <div className="rounded-3xl border border-[#dcb86c]/70 bg-gradient-to-br from-[#fffdf5] via-[#fff3d6] to-[#f5dc9c] p-4 shadow-[0_30px_60px_-35px_rgba(64,36,6,0.55)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#dcb86c]/60 bg-[#f5dfae] shadow-inner">
                <svg
                  viewBox="0 0 800 600"
                  role="img"
                  aria-labelledby="kisan-scene-title"
                  className="h-full w-full"
                >
                  <title id="kisan-scene-title">
                    किसान दो बैलों के साथ खेत में हल चला रहा है
                  </title>
                  <defs>
                    <linearGradient
                      id="skyGradient"
                      x1="0%"
                      x2="0%"
                      y1="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#fef1be" />
                      <stop offset="55%" stopColor="#fde6a5" />
                      <stop offset="100%" stopColor="#f8d483" />
                    </linearGradient>
                    <linearGradient
                      id="fieldGradient"
                      x1="0%"
                      x2="100%"
                      y1="0%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#d6b561" />
                      <stop offset="100%" stopColor="#c2933e" />
                    </linearGradient>
                    <linearGradient
                      id="highlight"
                      x1="0%"
                      x2="0%"
                      y1="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#fff4cc" stopOpacity="0.5" />
                      <stop
                        offset="100%"
                        stopColor="#fff4cc"
                        stopOpacity="0"
                      />
                    </linearGradient>
                  </defs>

                  <rect width="800" height="360" fill="url(#skyGradient)" />
                  <rect
                    y="360"
                    width="800"
                    height="240"
                    fill="url(#fieldGradient)"
                  />

                  <circle cx="140" cy="160" r="70" fill="#fee893" />

                  <path
                    d="M0 330 C140 280 280 320 380 300 C520 270 640 320 800 300 L800 360 L0 360 Z"
                    fill="#e4c985"
                  />

                  {["420", "452", "484", "516", "548"].map((y, index) => (
                    <path
                      key={y}
                      d={`M-20 ${y} C 200 ${Number(y) - 40}, 420 ${
                        Number(y) + 30
                      }, 820 ${Number(y) - 10}`}
                      fill="none"
                      stroke={index % 2 === 0 ? "#b97b2f" : "#a66b29"}
                      strokeWidth={14}
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  ))}

                  <g opacity="0.55">
                    <path
                      d="M60 470 C180 380 300 400 360 392"
                      fill="none"
                      stroke="url(#highlight)"
                      strokeWidth={24}
                      strokeLinecap="round"
                    />
                    <path
                      d="M60 502 C220 420 320 436 420 424"
                      fill="none"
                      stroke="url(#highlight)"
                      strokeWidth={18}
                      strokeLinecap="round"
                    />
                  </g>

                  <g transform="translate(260 340)">
                    <path
                      d="M0 110 L220 90"
                      stroke="#4a3213"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M230 94 L300 120"
                      stroke="#4a3213"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />

                    {[0, 170].map((offset) => (
                      <g key={offset} transform={`translate(${offset} 40)`}>
                        <path
                          d="M40 80 C20 70 20 40 50 32 C70 26 110 34 130 50 C150 68 140 92 110 100 Z"
                          fill="#fff0d3"
                          stroke="#8a5a21"
                          strokeWidth="6"
                        />
                        <ellipse
                          cx="110"
                          cy="64"
                          rx="32"
                          ry="28"
                          fill="#f2d4a0"
                          stroke="#8a5a21"
                          strokeWidth="6"
                        />
                        <path
                          d="M118 48 C126 46 140 48 146 62"
                          fill="none"
                          stroke="#563816"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <circle cx="126" cy="64" r="4" fill="#41250b" />
                        <path
                          d="M30 86 L8 120"
                          stroke="#77501c"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M42 94 L12 128"
                          stroke="#77501c"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                      </g>
                    ))}

                    <g transform="translate(270 70)">
                      <path
                        d="M10 80 L-6 92"
                        stroke="#4a3213"
                        strokeWidth="9"
                        strokeLinecap="round"
                      />
                      <circle cx="20" cy="18" r="14" fill="#f6c89f" />
                      <path
                        d="M20 32 C36 40 42 58 38 82 L4 84"
                        fill="#1c4528"
                      />
                      <path
                        d="M18 32 Q2 44 0 68 L-10 68 L-20 36"
                        fill="#1a3a22"
                      />
                      <path
                        d="M4 84 C10 116 10 136 12 148"
                        stroke="#1a3a22"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M36 82 C40 114 42 140 44 156"
                        stroke="#1a3a22"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M-8 92 L-36 142"
                        stroke="#452a10"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                    </g>

                    <path
                      d="M186 62 L266 34"
                      stroke="#8a5a21"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M186 78 L260 46"
                      stroke="#8a5a21"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>

                  <path
                    d="M0 600 L0 520 C140 500 260 520 400 508 C540 496 660 532 800 520 L800 600 Z"
                    fill="#9f6b27"
                    opacity="0.28"
                  />
                </svg>
              </div>

              <div className="absolute -bottom-12 left-1/2 hidden w-4/5 -translate-x-1/2 justify-between rounded-2xl border border-[#dcb86c]/60 bg-[#fff7e4]/95 px-6 py-4 text-sm text-[#574120] shadow-[0_32px_60px_-35px_rgba(53,33,10,0.6)] lg:flex">
                <span>🌾 सूर्योदय की रोशनी</span>
                <span>🐂 बैलों की संयुक्त लय</span>
                <span>🛠️ किसान का धैर्य</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
