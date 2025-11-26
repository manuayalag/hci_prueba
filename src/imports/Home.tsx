import React, { useState } from "react";
import svgPaths from "./svg-dq6oorc1ue";
import Courses from "./Courses";
import imgAvatar from "figma:asset/9cc0bc3320d053feaf59fe2f4a117d6b8872a49f.png";

function HelpCircle() {
  return (
    <div className="absolute inset-[2.96%_5.87%_93.6%_86.67%]" data-name="Help circle">
      <div className="absolute inset-[-0.36%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29 29">
          <g id="Help circle">
            <g clipPath="url(#clip0_1_1246)">
              <path d={svgPaths.p22b11100} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
            </g>
            <rect height="28.1" stroke="var(--stroke-0, white)" strokeWidth="0.1" width="28.1" x="0.05" y="0.05" />
          </g>
          <defs>
            <clipPath id="clip0_1_1246">
              <rect fill="white" height="28" width="28" x="0.1" y="0.1" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function IconAndroid24CheckboxOff() {
  return (
    <div className="absolute inset-[20.69%_86.93%_77.34%_8.8%]" data-name="icon / android / 24 / checkbox-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon / android / 24 / checkbox-off">
          <path clipRule="evenodd" d={svgPaths.pf4a5480} fill="var(--fill-0, #020202)" fillRule="evenodd" id=" â³Color" />
        </g>
      </svg>
    </div>
  );
}

function IconAndroid24CheckboxOff1() {
  return (
    <div className="absolute inset-[23.15%_86.93%_74.88%_8.8%]" data-name="icon / android / 24 / checkbox-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon / android / 24 / checkbox-off">
          <path clipRule="evenodd" d={svgPaths.pf4a5480} fill="var(--fill-0, #020202)" fillRule="evenodd" id=" â³Color" />
        </g>
      </svg>
    </div>
  );
}

function IconAndroid24CheckboxOff2() {
  return (
    <div className="absolute inset-[25.62%_86.93%_72.41%_8.8%]" data-name="icon / android / 24 / checkbox-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon / android / 24 / checkbox-off">
          <path clipRule="evenodd" d={svgPaths.pf4a5480} fill="var(--fill-0, #020202)" fillRule="evenodd" id=" â³Color" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAndroidSmallOutlineDefaultNoIconRoboto() {
  return (
    <div className="absolute bg-[#211f1f] box-border content-stretch flex gap-[4px] inset-[29.31%_8.53%_67.36%_72.27%] items-center px-[12px] py-[10px] rounded-[4px]" data-name="button / android / small / outline / default / no-icon / Roboto">
      <div aria-hidden="true" className="absolute border border-[#482049] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[11px] text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        + NUEVA
      </p>
    </div>
  );
}

function IconAndroid24CheckboxOff3() {
  return (
    <div className="absolute inset-[22.17%_25.6%_75.74%_69.87%]" data-name="icon / android / 24 / checkbox-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
        <g id="icon / android / 24 / checkbox-off">
          <rect fill="var(--fill-0, #242222)" height="16.5" width="16.5" x="0.25" y="0.25" />
          <rect height="16.5" stroke="var(--stroke-0, black)" strokeWidth="0.5" width="16.5" x="0.25" y="0.25" />
          <path clipRule="evenodd" d={svgPaths.p18c30500} fill="var(--fill-0, #020202)" fillRule="evenodd" id=" â³Color" />
        </g>
      </svg>
    </div>
  );
}

function TitleDescription() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[0] not-italic relative shrink-0 w-full" data-name="Title + Description">
      <div className="flex flex-col font-['Imprima:Regular',sans-serif] justify-center relative shrink-0 text-[#131927] text-[24px] w-full">
        <p className="leading-[40px]">Esta semana</p>
      </div>
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#6d717f] text-[12px] tracking-[0.12px] w-full">
        <p className="leading-[20px] whitespace-pre-wrap">{`2hs /  15hs`}</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Content">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[16px] relative w-full">
          <TitleDescription />
        </div>
      </div>
    </div>
  );
}

function CardHorizontalSmall() {
  return (
    <div className="absolute bg-white box-border content-stretch flex inset-[39.78%_48%_42.86%_1.33%] items-start overflow-clip rounded-[12px] shadow-[0px_6px_14px_-6px_rgba(19,25,39,0.12),0px_10px_32px_-4px_rgba(19,25,39,0.1)]" data-name="Card (Horizontal - Small)">
      <Content />
    </div>
  );
}

function PieChart() {
  return (
    <div className="absolute h-[90px] left-[154px] top-[139px] w-[95px]" data-name="Pie chart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 95 90">
        <g id="Pie chart">
          <path d={svgPaths.p165c4280} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAndroidSmallOutlineDefaultNoIconRoboto1() {
  return (
    <div className="absolute bottom-[67.36%] box-border content-stretch flex gap-[4px] items-center left-[calc(50%+35px)] px-[12px] py-[10px] rounded-[4px] top-[29.31%] translate-x-[-50%] w-[83px]" data-name="button / android / small / outline / default / no-icon / Roboto">
      <div aria-hidden="true" className="absolute border border-[#482049] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#020202] text-[11px] text-nowrap tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        VER TODAS
      </p>
    </div>
  );
}

function ButtonAndroidSmallOutlineDefaultNoIconRoboto2() {
  return (
    <div className="absolute bottom-[67.36%] box-border content-stretch flex gap-[4px] items-center left-[calc(50%-108px)] px-[12px] py-[10px] rounded-[4px] top-[29.31%] translate-x-[-50%]" data-name="button / android / small / outline / default / no-icon / Roboto">
      <div aria-hidden="true" className="absolute border border-[#482049] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]" />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[16px] relative shrink-0 text-[#020202] text-[11px] text-nowrap tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        VER TODAS
      </p>
    </div>
  );
}

function IconAndroid24CheckboxOff4() {
  return (
    <div className="absolute inset-[18.23%_86.93%_79.8%_8.8%]" data-name="icon / android / 24 / checkbox-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon / android / 24 / checkbox-off">
          <path clipRule="evenodd" d={svgPaths.pf4a5480} fill="var(--fill-0, #020202)" fillRule="evenodd" id=" â³Color" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="box-border content-stretch flex items-center justify-center px-[8px] py-0 relative shrink-0" data-name="Text">
      <div className="flex flex-col font-['Work_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-white tracking-[0.14px]">
        <p className="leading-[24px] whitespace-pre">ver todos</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#7e4669] box-border content-stretch flex h-[30px] items-center justify-center left-[26px] overflow-clip px-[20px] py-[14px] rounded-[12px] top-[102px] w-[96px]" data-name="Button">
      <Text />
    </div>
  );
}

function TitleDescription1() {
  return (
    <div className="absolute h-[124px] left-[9px] top-0 w-[204px]" data-name="Title + Description">
      <div className="absolute flex flex-col font-['Imprima:Regular',sans-serif] h-[47px] justify-center leading-[0] left-0 not-italic text-[#131927] text-[18.5px] top-[23.5px] translate-y-[-50%] w-[204px]">
        <p className="leading-[20px]">Proximas Fechas Importantes</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[20px] left-0 not-italic text-[#6d717f] text-[12px] top-[80px] tracking-[0.12px] translate-y-[-50%] w-[204px]">
        <p className="mb-0">21/10/25: Evento 1 (1 dia)</p>
        <p className="mb-0">25/10/25: Evento 2 (5 dias)</p>
        <p>&nbsp;</p>
      </div>
      <Button />
    </div>
  );
}

function Buttons() {
  return <div className="absolute h-[48px] left-[60px] top-[138px] w-[131px]" data-name="Buttons" />;
}

function Content1() {
  return (
    <div className="absolute h-[244px] left-0 top-0 w-[252px]" data-name="Content">
      <TitleDescription1 />
      <Buttons />
    </div>
  );
}

function CardVertical() {
  return (
    <div className="absolute bg-white h-[141px] left-[197px] overflow-clip rounded-[12px] shadow-[0px_6px_14px_-6px_rgba(19,25,39,0.12),0px_10px_32px_-4px_rgba(19,25,39,0.1)] top-[323px] w-[174px]" data-name="Card (Vertical)">
      <Content1 />
    </div>
  );
}

function BookOpen() {
  return (
    <div className="absolute left-[88px] size-[48px] top-[45px]" data-name="Book open">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Book open">
          <path d={svgPaths.p34ed2100} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Calendar() {
  return (
    <div className="absolute left-[159px] size-[48px] top-[42px]" data-name="Calendar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Calendar">
          <path d={svgPaths.p2cc22600} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function CheckSquare() {
  return (
    <div className="absolute left-[234px] size-[48px] top-[45px]" data-name="Check square">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Check square">
          <path d={svgPaths.p229a9080} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Person() {
  return (
    <div className="absolute h-[65px] left-[296px] top-[34px] w-[63px]" data-name="person">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63 65">
        <g id="person">
          <path d={svgPaths.p24b12500} fill="var(--fill-0, #1D1B20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Settings() {
  return (
    <div className="absolute h-[54px] left-[369px] top-[42px] w-[53px]" data-name="settings">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 54">
        <g id="settings">
          <path d={svgPaths.pa30fa00} fill="var(--fill-0, #1D1B20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Navbar({ onToggle }: { onToggle?: () => void }) {
  return (
    <div className="absolute contents left-[81px] top-[34px]" data-name="Navbar">
      <button onClick={onToggle} className="absolute font-['Imprima:Regular',sans-serif] inset-[55.35%_69.62%_31.16%_16.04%] leading-[40px] not-italic text-[#020202] text-[16px] cursor-pointer">Materias</button>
      <BookOpen />
      <Calendar />
      <p className="absolute font-['Imprima:Regular',sans-serif] inset-[55.35%_53.88%_31.16%_31.78%] leading-[40px] not-italic text-[#020202] text-[16px]">Horario</p>
      <CheckSquare />
      <p className="absolute font-['Imprima:Regular',sans-serif] inset-[55.35%_41.13%_31.16%_44.53%] leading-[40px] not-italic text-[#020202] text-[16px]">Objetivos</p>
      <Person />
      <p className="absolute font-['Imprima:Regular',sans-serif] inset-[55.35%_25.2%_31.16%_60.46%] leading-[40px] not-italic text-[#020202] text-[16px]">Amigos</p>
      <Settings />
      <p className="absolute font-['Imprima:Regular',sans-serif] inset-[55.35%_12.45%_31.16%_73.21%] leading-[40px] not-italic text-[#020202] text-[16px]">Ajustes</p>
    </div>
  );
}

function Square({ onToggle }: { onToggle?: () => void }) {
  return (
    <div className="absolute h-[159px] left-[-65px] overflow-clip top-[673px] w-[505px]" data-name="Square">
      <div className="absolute inset-[12.5%]" data-name="Icon">
        <div className="absolute inset-[-1.68%_-0.53%]" style={{ "--fill-0": "rgba(255, 255, 255, 1)", "--stroke-0": "rgba(30, 30, 30, 1)" } as React.CSSProperties}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 383 124">
            <path d={svgPaths.p275b1a00} fill="var(--fill-0, white)" id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          </svg>
        </div>
      </div>
      <Navbar onToggle={onToggle} />
    </div>
  );
}

function Avatar() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Avatar">
      <img alt="" className="block max-w-none size-full" height="64" src={imgAvatar} width="64" />
      <div className="absolute bottom-0 right-0 size-[16px]" data-name="Dot">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <circle cx="8" cy="8" fill="var(--fill-0, #43B75D)" id="Dot" r="6.75" stroke="var(--stroke-0, white)" strokeWidth="2.5" />
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-white box-border content-end flex flex-wrap gap-[19px] h-[121px] items-end left-[9px] pb-[12px] pl-[12px] pr-0 pt-0 top-[531px] w-[357px]">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      <p className="font-['Imprima:Regular',sans-serif] leading-[40px] not-italic relative shrink-0 text-[#020202] text-[19px] w-[279px]">Amigos estudiando ahora mismo</p>
      {[...Array(4).keys()].map((_, i) => (
        <Avatar key={i} />
      ))}
    </div>
  );
}

function Flame() {
  return (
    <div className="absolute left-[285px] size-[24px] top-[25px]" data-name="flame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="flame">
          <path d={svgPaths.p158ede00} id="Vector" stroke="var(--stroke-0, #E1BED2)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function ProgressBar() {
  return (
    <div className="basis-0 content-stretch flex grow items-center min-h-px min-w-px overflow-clip relative rounded-[8px] shrink-0" data-name="Progress Bar">
      <div className="basis-0 bg-[#7e4669] grow h-[8px] min-h-px min-w-px shrink-0" />
      <div className="basis-0 bg-[#7e4669] grow h-[8px] min-h-px min-w-px shrink-0" />
      <div className="basis-0 bg-[#7e4669] grow h-[8px] min-h-px min-w-px shrink-0" />
      <div className="basis-0 bg-[#e1bed2] grow h-[8px] min-h-px min-w-px shrink-0" />
      <div className="basis-0 bg-[#e1bed2] grow h-[8px] min-h-px min-w-px shrink-0" />
    </div>
  );
}

function ProgressBar1() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-[36px] top-[27px] w-[243px]" data-name="Progress Bar">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#131927] text-[14px] text-nowrap">
        <p className="leading-[20px] whitespace-pre">&nbsp;</p>
      </div>
      <ProgressBar />
    </div>
  );
}

export default function Home() {
  const [showCourses, setShowCourses] = useState(false);

  return (
    <div className="bg-[#482049] relative rounded-[50px] size-full" data-name="home">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[3.33%_86.67%_94.21%_5.87%] leading-[20px] not-italic text-[#e1bed2] text-[12px] tracking-[0.12px]">XP</p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[3.33%_10.4%_94.21%_82.13%] leading-[20px] not-italic text-[12px] text-white tracking-[0.12px]">6</p>
        <HelpCircle />
        <div className="absolute bg-white inset-[11.82%_5.87%_63.3%_5.87%]">
          <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
          <div className="p-[12px]">
            {showCourses ? <Courses embedded={true} /> : null}
          </div>
        </div>
        <p className="absolute font-['Red_Hat_Display:Bold',sans-serif] font-bold inset-[6.16%_16.53%_79.06%_6.67%] leading-[60px] text-[36px] text-white tracking-[0.36px]">HOY, Lunes 20/10/25</p>
        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal inset-[13.55%_68.53%_83.5%_9.6%] leading-[24px] text-[#020202] text-[16px] tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Tareas
        </p>
        <p className="absolute font-['Roboto:Regular',sans-serif] font-normal inset-[13.55%_8.53%_83.5%_42.4%] leading-[24px] text-[#020202] text-[16px] tracking-[0.15px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Estudio: 2hs/3hs
        </p>
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[18.23%_59.73%_79.8%_13.33%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Pendiente 1
        </p>
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[20.69%_59.73%_77.34%_13.33%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Pendiente 2
        </p>
        <IconAndroid24CheckboxOff />
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[23.15%_59.73%_74.88%_13.33%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Pendiente 3
        </p>
        <IconAndroid24CheckboxOff1 />
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[25.62%_59.73%_72.41%_13.33%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Pendiente 4
        </p>
        <IconAndroid24CheckboxOff2 />
        <ButtonAndroidSmallOutlineDefaultNoIconRoboto />
        <IconAndroid24CheckboxOff3 />
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[19.21%_8.53%_78.82%_75.47%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Materia 1
        </p>
        <p className="absolute font-['Roboto:Medium',sans-serif] font-medium inset-[22.41%_8%_75.62%_76%] leading-[16px] text-[#020202] text-[11px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          Materia 2
        </p>
        <CardHorizontalSmall />
        <div className="absolute bg-[#482049] bottom-[48.03%] left-[13.07%] right-[57.07%] rounded-[100px] top-1/2" data-name="home indicator">
          <div aria-hidden="true" className="absolute border border-black border-solid inset-[-0.5px] pointer-events-none rounded-[100.5px]" />
        </div>
        <div className="absolute bg-[#020202] bottom-[48.03%] left-[10.13%] right-[82.67%] rounded-[100px] top-1/2" data-name="home indicator">
          <div aria-hidden="true" className="absolute border border-black border-solid inset-[-0.5px] pointer-events-none rounded-[100.5px]" />
        </div>
        <PieChart />
        <ButtonAndroidSmallOutlineDefaultNoIconRoboto1 />
        <ButtonAndroidSmallOutlineDefaultNoIconRoboto2 />
        <IconAndroid24CheckboxOff4 />
        <CardVertical />
        <Square />
        <Frame />
        <Flame />
        <ProgressBar1 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-black border-solid inset-0 pointer-events-none rounded-[50px]" />
      {/* Square / Navbar area: pass toggle */}
      <Square onToggle={() => setShowCourses(s => !s)} />
    </div>
  );
}