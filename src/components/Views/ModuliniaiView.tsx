import React from "react";

interface Props {
  onOpenAnalysisModal: () => void;
}

const BLOCKS = [
  {
    title: "Transportuojamas betoninis modulinis statinys",
    image: "/modulinis-statinys.jpg",
    imageAlt: "Transportuojamas betoninis modulinis statinys",
    imageFirst: true,
    paragraphs: [
      "Jei susidomėjote ir Jums įdomu išgirsti daugiau apie mūsų gaminamus namus, mielai laukiame atvykstate!",
    ],
  },
  {
    title: "Apsauginiai civiliniai statiniai",
    image: "/sleptuve.jpg",
    imageAlt: "Apsauginis civilinis statinys – slėptuvė",
    imageFirst: false,
    paragraphs: [
      "Aukščiausios kokybės apsauginiai civiliniai statiniai. Pilnai autonominiai požeminiai ar antžeminiai bunkeriai, apsaugantys nuo kinetinio poveikio, sprogimų, uraganinio vėjo, cheminio, branduolinio ar biologinio ginklo.",
      "Apsaugokite savo šeimą!",
    ],
  },
] as const;

export const ModuliniaiView: React.FC<Props> = ({ onOpenAnalysisModal }) => {
  return (
    <div className="py-12 bg-white space-y-16">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[#b8cd33] font-medium uppercase text-xs tracking-widest bg-[#b8cd33]/20 px-3 py-1 rounded-sm inline-block mb-8">
          MS ir slėptuvės
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 uppercase tracking-tight mb-8">
          Moduliniai statiniai ir slėptuvės
        </h1>
        <p className="text-slate-900 font-bold text-lg sm:text-xl mb-4">
          Transportuojami betoniniai moduliai ir apsauginiai civiliniai
          statiniai
        </p>
        <p className="text-slate-600 max-w-4xl mx-auto font-medium text-sm sm:text-base leading-relaxed">
          Betoniniai moduliniai statiniai (MS) ir slėptuvės – atskira Helstomm
          sritis šalia Filigran pastatų karkaso. Gaminame transportuojamus
          betoninius namus ir pilnai autonomines požemines ar antžemines
          slėptuves.
        </p>
      </div>

      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {BLOCKS.map((block) => (
          <article
            key={block.title}
            className="grid md:grid-cols-2 border border-[#C9CED6] rounded-sm overflow-hidden bg-white"
          >
            <div
              className={`relative min-h-[260px] sm:min-h-[340px] ${block.imageFirst ? "md:order-1" : "md:order-2"}`}
            >
              <img
                src={block.image}
                alt={block.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div
              className={`flex flex-col justify-center gap-5 p-8 sm:p-12 bg-[#F6F7F9] ${block.imageFirst ? "md:order-2" : "md:order-1"}`}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                {block.title}
              </h2>
              {block.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-slate-600 text-sm sm:text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              <div>
                <button
                  type="button"
                  onClick={onOpenAnalysisModal}
                  className="px-8 py-3.5 bg-[#b8cd33] hover:bg-[#a6ba2a] text-slate-950 font-medium rounded-sm text-sm transition-all"
                >
                  Susisiekti
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
