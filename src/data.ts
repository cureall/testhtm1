// 乒乓球正手拉攻球数据结构
export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  correct: {
    label: string;
    desc: string;
  };
  errors: {
    label: string;
    manifestation: string; // 回球体现
    physics: string; // 物理原因
  }[];
  tips?: string;
  image?: string;
}

export const checklistData: ChecklistItem[] = [
  {
    id: "timing",
    title: "1) 击球时机 (Timing)",
    description: "寻找最佳的击球点，利用球的反弹动能。",
    image: "timing",
    correct: {
      label: "正确：最高点 (Peak)",
      desc: "在球弹起的最高处击球。此时垂直速度为零，容错率最高。",
    },
    errors: [
      {
        label: "过早：上升期 (Rising Stage)",
        manifestation: "频繁出界，且回球感觉是被“顶”回来的。",
        physics: "球自带的向上反弹力正处于峰值，叠加您的发力，合力矢量过大，难以控制长度。",
      },
      {
        label: "过晚：下降期 (Descending Stage)",
        manifestation: "回球无力、下网，或迫使你向上“撩”出高而慢的球。",
        physics: "球的重力势能开始释放，您必须消耗额外的能量去“提吊”它。发力方向与球的运动方向产生夹角，极不高效。",
      },
    ],
  },
  {
    id: "trajectory",
    title: "2) 挥拍轨迹 (Swing Trajectory)",
    description: "塑造完美的弧线，保证过网与落点。",
    image: "swing",
    correct: {
      label: "正确：前斜上方 30°-45°",
      desc: "动作轨迹像是在推一个斜坡，向前为主，带一点向上摩擦。",
    },
    errors: [
      {
        label: "轨迹太上 (敬礼式/垂直)",
        manifestation: "弧线过高，落点极深（容易底线出界）。",
        physics: "施加了过多的垂直分力。产生过大的马格努斯力（向上飘），导致球飞出台面。",
      },
      {
        label: "轨迹太水平 (横着转圈/横摆)",
        manifestation: "回球下网，或者落点过短。",
        physics: "缺乏向上的摩擦来制造“弧线保险”。一旦速度稍慢，受重力影响就会下网。",
      },
    ],
  },
  {
    id: "finish",
    title: "3) 随挥结束位置 (Finish Position)",
    description: "完整的动量传递与发力方向锁定。",
    correct: {
      label: "正确：眉心/前额正前方",
      desc: "拍子停在脸部中线稍偏左，板面扣向地面。",
    },
    errors: [
      {
        label: "太向左 (抹脖子/横扫)",
        manifestation: "回球偏向左侧大角出界，或者球带有不稳定的侧旋。",
        physics: "过多的“胳膊发力”而非“转腰”。挥拍半径过短，球拍过早地横向扫过球体。",
      },
      {
        label: "停在右边 (缩手/随挥不足)",
        manifestation: "回球下网，或者球速极慢，落点在中场。",
        physics: "动量传递不完整。球拍没有陪同球走完“导向区间”，导致球的矢量方向不明确。",
      },
    ],
  },
  {
    id: "friction",
    title: "4) 摩擦感调节 (Friction vs Impact)",
    description: "撞击与摩擦的黄金比例。",
    correct: {
      label: "平衡调节",
      desc: "根据来球旋转调整板形角度与发力方向。",
    },
    errors: [
      {
        label: "摩擦太弱 (太“撞”)",
        manifestation: "回球啪啪响，球速快但无下坠感，易失控。",
        physics: "缺乏制造上旋的摩擦力。建议：放慢动作，体会“抓球感”，触球瞬间内旋前臂。",
      },
      {
        label: "摩擦太多 (太“薄”)",
        manifestation: "听不到木板声，回球不走，易掉台。",
        physics: "缺乏向前的撞击力。建议：增加“打”的成分，先“吞”进海绵再“吐”出来。",
      },
    ],
  },
  {
    id: "body",
    title: "5) 身体重心 (Body Weight Transfer)",
    description: "力量的源泉。",
    correct: {
      label: "正确：右脚蹬地 -> 转腰 -> 左脚",
      desc: "力量从右脚蹬地，通过转腰平推到左脚。",
    },
    errors: [
      {
        label: "错误：后仰/坐着拉",
        manifestation: "球总是高高地出界。",
        physics: "重心向后掉，导致挥拍轨迹被迫向上撩。",
      },
    ],
  },
  {
    id: "armpit",
    title: "6) 腋下空间 (Armpit Space)",
    description: "保持发力的杠杆结构。",
    correct: {
      label: "正确：约一个拳头空间",
      desc: "腋下始终保持约一个拳头的空间（像夹着一个网球）。",
    },
    errors: [
      {
        label: "错误：夹臂/紧贴",
        manifestation: "动作僵硬，无法发力，回球落点死板。",
        physics: "失去了杠杆的力臂。只能动肩膀和手腕，无法动用核心大肌群。",
      },
    ],
  },
  {
    id: "recovery",
    title: "7) 还原意识 (Recovery)",
    description: "为下一板做好准备。",
    correct: {
      label: "正确：顺势还原",
      desc: "击球随挥结束后，利用惯性顺势弹回“中间位”。",
    },
    errors: [
      {
        label: "错误：看球不动",
        manifestation: "能拉进第一板，但第二板绝对接不到。",
        physics: "保持着拉完球的姿势在“欣赏”，失去了位置和重心。",
      },
    ],
  },
];

export const practiceSteps = [
  {
    step: "第一步",
    title: "定点稳拉",
    desc: "专注把球“碰”过去，落点要稳。不求力量，求轨迹。",
  },
  {
    step: "第二步",
    title: "完整随挥",
    desc: "加上随挥的“收口”动作，确保球拍每一次都停在额前。",
  },
  {
    step: "第三步",
    title: "爆发力",
    desc: "在稳定的基础上，增加蹬地转腰的爆发力。",
  },
];

export const selfCheckLogic = [
  {
    condition: "如果球下网",
    checks: ["引拍是否太低？", "板形是否压得太死？", "向上摩擦是否不够？"],
  },
  {
    condition: "如果球底线出界",
    checks: ["击球点是否太晚？", "挥拍轨迹是否太向上？", "随挥是否没有“刹车”收口？"],
  },
  {
    condition: "如果球拉不出力道",
    checks: ["是否只用了胳膊没转腰？", "重心是否没往前送？"],
  },
];
