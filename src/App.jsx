import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { 
  Github, 
  Mail, 
  MessageSquare, 
  Monitor, 
  Camera, 
  Cpu, 
  Zap, 
  Award, 
  Languages, 
  ChevronRight, 
  ExternalLink, 
  Smartphone, 
  Globe, 
  Palette, 
  ArrowRight,
  X,
  Play,
  Volume2,
  Maximize2,
  Image as ImageIcon
} from 'lucide-react';

const content = {
  en: {
    splash: { loading: "Initializing Portfolio", enter: "Enter Experience" },
    nav: { about: "About", skills: "Skills", experience: "Experience", education: "Education" },
    about: {
      title: "01 / IDENTITY",
      meta: [
        { label: "Name", value: "Hemo Chen" },
        { label: "Role", value: "Visual Architect" },
        { label: "Location", value: "Hangzhou / Shanghai" },
        { label: "Status", value: "Available" }
      ],
      lines: [
        "Language is the anchor of vision, expression the landing point of creativity.",
        "A restless INFP, a street-dance-loving ACG enthusiast.",
        "I am Hemo Chen. Looking forward to our future resonance."
      ]
    },
    hero: {
      tag: "Visual content architect",
      name: "Hemo Chen",
      bio: "Fusing Industrial Rendering, Cinematic Editing, and AIGC to drive brand growth in global markets.",
      cta: "View Portfolio"
    },
    stats: [
      { label: "Experience", value: "2+ Years" },
      { label: "Ultimate Drive", value: "Self-Taught" },
      { label: "Max Views", value: "2M+" }
    ],
    skills: {
      title: "Toolbox",
      groups: [
        { name: "Visual Design", items: ["C4D", "Keyshot", "After Effects", "Premiere Pro", "Photoshop"], hint: "Click to View Works" },
        { name: "AIGC Mastery", items: ["Gemini", "Kling", "Luma", "Midjourney", "Stable Diffusion"], hint: "Click to View Works" },
        { name: "Marketing", items: ["Amazon Visuals", "Temu Growth", "Brand Identity", "Social Media Ops"], hint: "Click to View Strategy" }
      ]
    },
    visualDesign: {
      title: "SELECTED WORKS",
      subtitle: "VISUAL_DESIGN_STUDIO",
      back: "Back to Home",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "Electric Sit-Stand Desk", 
          tech: "C4D / Redshift", 
          desc: "Exploring the intersection of structural ergonomics and mechanical aesthetic precision.",
          url: "https://1832952182.v.123pan.cn/1832952182/34347696",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347697"
        },
        { 
          id: "02", 
          type: "video",
          title: "Keyshot Renderings", 
          tech: "Keyshot", 
          desc: "Advanced material physics and photorealistic light-matter interaction experiments.",
          url: "https://1832952182.v.123pan.cn/1832952182/34347695",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347700"
        },
        { 
          id: "03", 
          type: "video",
          title: "C4D Creative Suite", 
          tech: "C4D / Octane", 
          desc: "Architecting abstract digital environments with high-fidelity procedural textures.",
          url: "https://1832952182.v.123pan.cn/1832952182/34347694",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347701"
        },
        { 
          id: "04", 
          type: "video",
          title: "Commercial AI Portrait", 
          tech: "Midjourney / PS", 
          desc: "Reconstructing studio lighting via AI for hyper-realistic commercial product and portrait mockups.",
          url: "https://1832952182.v.123pan.cn/1832952182/34347698",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347699"
        }
      ]
    },
    aigcMastery: {
      title: "AIGC MASTERY",
      subtitle: "AI_GENERATION_LAB",
      back: "Back to Home",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "Versatile AI Styles", 
          tech: "Nanobanan / Jimeng", 
          desc: "Exploring diverse visual aesthetics through advanced prompt engineering and multi-style AI generation.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348390",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348391"
        },
        { 
          id: "02", 
          type: "video",
          title: "3D Modeling + AI Showcase", 
          tech: "Nanobanan / Kling", 
          desc: "Fusing traditional 3D structural modeling with AI video generation for photorealistic product dynamics.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348389",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348392"
        },
        { 
          id: "03", 
          type: "video",
          title: "Live Action + AI Compositing", 
          tech: "Jimeng", 
          desc: "Seamlessly blending real-world cinematography with AI-generated visual effects for immersive storytelling.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348388",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348395"
        }
      ]
    },
    marketing: {
      title: "MARKETING",
      subtitle: "GROWTH_&_STRATEGY",
      back: "Back to Home",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "Outdoor Lounge Chair", 
          tech: "PR / AE", 
          desc: "Dynamic visual storytelling highlighting comfort and durability to maximize outdoor lifestyle product conversions.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348501",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348504"
        },
        { 
          id: "02", 
          type: "video",
          title: "Charging Side Table", 
          tech: "PR / AE", 
          desc: "Sleek feature demonstration focusing on smart utility and modern home integration through fast-paced editing.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348500",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348503"
        },
        { 
          id: "03", 
          type: "video",
          title: "BBQ Grill", 
          tech: "PR / AE", 
          desc: "High-energy commercial edit designed to stimulate appetite and drive social media engagement.",
          url: "https://1832952182.v.123pan.cn/1832952182/34348499",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348502"
        }
      ]
    },
    experience: {
      title: "Professional Journey",
      items: [
        {
          company: "Ningbo Kayue Group",
          role: "Visual Content Strategist / E-commerce Lead",
          period: "2023.10 - Present",
          description: "Leading visual transformation for high-volume cross-border brands.",
          achievements: [
            "Optimized Amazon conversion rates by creating industrial-grade C4D animations and lifestyle video content.",
            "Ranked 2 products in the Amazon BSR Top 10 through data-driven visual storytelling.",
            "Scaled Temu operations from 0 to 1, achieving $150k+ monthly revenue for US semi-managed stores.",
            "Built a standardized production pipeline, reducing video delivery time to 24 hours."
          ]
        },
        {
          company: "Luning Culture Media",
          role: "Video Director & Operations",
          period: "2021.10 - 2023.6",
          description: "End-to-end production for high-engagement social media accounts.",
          achievements: [
            "Achieved 2M+ views on flagship video content through viral trend analysis.",
            "Managed full-cycle production from storyboard scripting to final color grading."
          ]
        }
      ]
    },
    education: {
      title: "Academic Background",
      school: "Ningbo University",
      degree: "B.A. English Language & Literature",
      period: "2020 - 2024",
      items: [
        "Near-native proficiency: TEM-8, TEM-4 Certified.",
        "Director of Photography for the Street Dance Association.",
        "Editor-in-Chief of Campus Digital Media Department."
      ]
    },
    contact: {
      title: "Looking Forward to Working Together",
      email: "Email",
      wechat: "WeChat",
      location: "Hangzhou / Shanghai / Ningbo"
    }
  },
  zh: {
    splash: { loading: "正在初始化作品集", enter: "开启体验" },
    nav: { about: "关于", skills: "技能", experience: "经历", education: "教育" },
    about: {
      title: "01 / IDENTITY",
      meta: [
        { label: "姓名", value: "陈合末" },
        { label: "职位", value: "视觉内容架构师" },
        { label: "所在地", value: "杭州 / 上海" },
        { label: "状态", value: "求职中" }
      ],
      lines: [
        "语言是视觉的锚点，表达是创意的落点。",
        "一个不安静的INFP，一个爱上街舞的二次元。",
        "我是陈合末。期待我们未来的某次同频。"
      ]
    },
    hero: {
      tag: "视觉内容架构师",
      name: "陈合末",
      bio: "融合工业级渲染、电影级剪辑与 AIGC 技术，驱动全球市场品牌增长。",
      cta: "作品集展示"
    },
    stats: [
      { label: "工作经验", value: "2+ 年" },
      { label: "极致的自驱力", value: "自学成才" },
      { label: "最高播放", value: "200万+" }
    ],
    skills: {
      title: "核心技能",
      groups: [
        { name: "视觉设计", items: ["C4D", "Keyshot", "After Effects", "Premiere Pro", "Photoshop"], hint: "点击查看作品" },
        { name: "AIGC 专家", items: ["Gemini", "即梦", "Kling", "Midjourney", "Stable Diffusion"], hint: "点击查看作品" },
        { name: "电商增长", items: ["亚马逊视觉策划", "Temu 运营", "品牌 IP", "社媒运营"], hint: "点击查看案例" }
      ]
    },
    visualDesign: {
      title: "作品精选",
      subtitle: "视觉创作工作站",
      back: "返回主页",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "升降电竞桌", 
          tech: "C4D / Redshift", 
          desc: "探索人体工学结构与机械零件的精密美学，通过工业级渲染重塑产品质感。",
          url: "https://1832952182.v.123pan.cn/1832952182/34347696",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347697"
        },
        { 
          id: "02", 
          type: "video",
          title: "Keyshot作品集", 
          tech: "Keyshot", 
          desc: "专注于材质物理属性的深度还原，捕捉工业产品在真实光影下的流动美感。",
          url: "https://1832952182.v.123pan.cn/1832952182/34347695",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347700"
        },
        { 
          id: "03", 
          type: "video",
          title: "C4D 视觉创作", 
          tech: "C4D / Octane", 
          desc: "构建抽象的数字视界，利用程序化纹理与动态镜头营造独特的品牌空间叙事。",
          url: "https://1832952182.v.123pan.cn/1832952182/34347694",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347701"
        },
        { 
          id: "04", 
          type: "video",
          title: "高定商业静帧", 
          tech: "Midjourney / PS", 
          desc: "利用 AI 重塑商业摄影打光，呈现极具质感的高端产品海报与视觉隐喻。",
          url: "https://1832952182.v.123pan.cn/1832952182/34347698",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34347699"
        }
      ]
    },
    aigcMastery: {
      title: "AIGC 创作",
      subtitle: "人工智能视觉实验室",
      back: "返回主页",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "善用所用 AI 风格", 
          tech: "Nanobanan / 即梦", 
          desc: "探索多种视觉美学风格，通过精准的提示词工程与多模态生成技术实现风格的自由切换与表达。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348390",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348391"
        },
        { 
          id: "02", 
          type: "video",
          title: "建模 + AI 产品展示", 
          tech: "Nanobanan / Kling", 
          desc: "将传统 3D 结构建模与 AI 视频生成技术深度融合，打造兼具真实物理光影与奇幻创意的产品动态展示。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348389",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348392"
        },
        { 
          id: "03", 
          type: "video",
          title: "实拍 + AI 合成", 
          tech: "即梦", 
          desc: "将真实世界的实拍素材与 AI 生成的奇观特效无缝合成，打破虚实边界，拓展电影级视觉叙事的全新维度。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348388",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348395"
        }
      ]
    },
    marketing: {
      title: "电商与增长",
      subtitle: "品牌视觉与运营策略",
      back: "返回主页",
      works: [
        { 
          id: "01", 
          type: "video",
          title: "户外躺椅", 
          tech: "PR / AE", 
          desc: "通过动态剪辑与场景叙事，凸显产品的舒适度与耐用性，精准击中户外生活方式的消费诉求。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348501",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348504"
        },
        { 
          id: "02", 
          type: "video",
          title: "充电边桌", 
          tech: "PR / AE", 
          desc: "聚焦产品的智能充电属性与现代家居美学，利用快节奏特效包装实现高效的功能卖点转化。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348500",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348503"
        },
        { 
          id: "03", 
          type: "video",
          title: "烧烤架", 
          tech: "PR / AE", 
          desc: "高爆发力的美食与生活场景混剪，搭配富有节奏感的音乐，旨在强效拉动社媒平台的流量转化。",
          url: "https://1832952182.v.123pan.cn/1832952182/34348499",
          fullUrl: "https://1832952182.v.123pan.cn/1832952182/34348502"
        }
      ]
    },
    experience: {
      title: "职业经历",
      items: [
        {
          company: "宁波凯越集团",
          role: "视觉内容策划 / 跨境电商负责人",
          period: "2023.10 - 至今",
          description: "主导大流量跨境品牌的视觉体系升级。",
          achievements: [
            "通过工业级 C4D 建模渲染与场景视频，大幅提升亚马逊 Listing 转化率。",
            "成功打造 2 款进入亚马逊 BSR 前 10 的爆款产品。",
            "主导 Temu 业务从0到1，实现全托管首月 8万美金、半托管月销售 15万美金。",
            "建立标准化制作流程，实现安装类视频 1 天交付，高质广告 7 天闭环。"
          ]
        },
        {
          company: "鹭宁文化传播",
          role: "导演 / 拍摄剪辑",
          period: "2021.10 - 2023.6",
          description: "负责高热度自媒体账号的全链路内容产出。",
          achievements: [
            "独立运营自媒体账号，最高单条视频播放量突破 200万。",
            "负责从前期策划、分镜脚本到后期调色的全流程制作。"
          ]
        }
      ]
    },
    education: {
      title: "教育背景",
      school: "宁波大学",
      degree: "英语语言文学 | 本科",
      period: "2020 - 2024",
      items: [
        "专业水平：具备英语专业八级 (TEM-8)、专四 (TEM-4) 证书。",
        "曾任校级非线性编辑部干事，负责出镜与剪辑。",
        "街舞社摄影部部长，专注于 Hip-hop 视觉影像记录。"
      ]
    },
    contact: {
      title: "期待与诸位成为同事",
      email: "邮箱",
      wechat: "微信号",
      location: "杭州 / 上海 / 宁波"
    }
  }
};

const SplashScreen = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  const handleHoverCenter = () => {
    if (stage === 0) {
      setStage(1);
      setTimeout(() => {
        setStage(2);
      }, 1500); 
    }
  };

  const loopDuration = 4.0;
  const slamTime = 2.0;
  const rippleDuration = 0.8;
  const stagger = 0.025;
  const circles = Array.from({ length: 45 });

  return (
    <motion.div 
      exit={{ opacity: 0, filter: "blur(20px)", transition: { duration: 1.2 } }}
      className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,black_85%)] z-[5] pointer-events-none" />

      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-0"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          animate={stage > 0 ? {
            rotateX: 75,
            rotateZ: [0, 360],
            scale: 3,
            y: '20%'
          } : {
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            y: '0%'
          }}
          transition={stage > 0 ? {
            rotateX: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 1.5, ease: [0.16, 1, 0.3, 1] },
            rotateZ: { duration: 40, repeat: Infinity, ease: "linear" }
          } : {
            duration: 1.5, ease: [0.16, 1, 0.3, 1]
          }}
          className="absolute w-[200vw] h-[200vh] flex items-center justify-center origin-center"
        >
          <svg className="w-full h-full opacity-70" preserveAspectRatio="xMidYMid slice">
            <defs>
              <filter id="topo-wave" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" seed="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" xChannelSelector="R" yChannelSelector="G" scale="30" />
              </filter>
            </defs>
            <g filter="url(#topo-wave)">
              {circles.map((_, i) => {
                const radius = 80 + i * 22;
                const startTime = slamTime + i * stagger;
                const peakTime = startTime + rippleDuration / 2;
                const endTime = startTime + rippleDuration;
                const safeTimes = [0, startTime / loopDuration, peakTime / loopDuration, endTime / loopDuration, 1]
                  .map(t => Math.min(Math.max(t, 0), 1));

                return (
                  <motion.circle 
                    key={i} 
                    cx="50%" 
                    cy="50%" 
                    r={radius} 
                    fill="none" 
                    animate={stage === 0 ? {
                      scale: [1, 1, 1.05, 1, 1],
                      strokeWidth: [1, 1, 4, 1, 1],
                      stroke: [
                        'rgba(255,255,255,0.2)', 
                        'rgba(255,255,255,0.2)', 
                        'rgba(255,255,255,0.9)', 
                        'rgba(255,255,255,0.2)', 
                        'rgba(255,255,255,0.2)'
                      ]
                    } : {
                      scale: [1, 1.1, 1],
                      strokeWidth: [1, 3, 1],
                      stroke: [
                        'rgba(255,255,255,0.3)', 
                        'rgba(255,255,255,0.8)', 
                        'rgba(255,255,255,0.3)'
                      ]
                    }}
                    transition={stage === 0 ? {
                      duration: loopDuration,
                      times: safeTimes,
                      repeat: Infinity,
                      ease: ["linear", "easeOut", "easeInOut", "linear"]
                    } : {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.05
                    }}
                  />
                );
              })}
            </g>
          </svg>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {stage === 0 && (
          <motion.div
            className="relative z-10 w-40 h-40 rounded-full border-[2px] border-white/50 flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.1),inset_0_0_20px_rgba(255,255,255,0.1)] bg-black/40 backdrop-blur-md"
            onMouseEnter={handleHoverCenter}
            exit={{ scale: 8, opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 1.2, ease: "easeIn" }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.6, 0.8, 1, 1],
                textShadow: [
                  "0 0 15px rgba(255,255,255,0.5)", 
                  "0 0 30px rgba(255,255,255,1)", 
                  "0 0 5px rgba(255,255,255,0.5)", 
                  "0 0 15px rgba(255,255,255,0.5)", 
                  "0 0 15px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ 
                duration: loopDuration, 
                times: [0, slamTime/loopDuration, (slamTime+0.1)/loopDuration, (slamTime+0.3)/loopDuration, 1], 
                repeat: Infinity, 
                ease: ["easeInOut", "easeIn", "easeOut", "linear"]
              }}
              className="text-white font-black text-5xl tracking-widest pointer-events-none"
            >
              GO
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {stage === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(15px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute z-20 cursor-pointer pointer-events-auto flex items-center justify-center"
            onClick={onComplete}
          >
            <motion.div 
              animate={{ opacity: [0.7, 1, 0.7], y: [0, -10, 0] }}
              transition={{ 
                opacity: { duration: 2, repeat: Infinity },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="text-white text-3xl md:text-5xl tracking-[0.5em] font-light text-center hover:text-blue-400 hover:scale-105 transition-all duration-500 drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]"
            >
              无法停止 去想象
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FullscreenPlayer = ({ media, onClose }) => {
  if (!media) return null;
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[6000] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-4"
    >
      <motion.button
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={onClose}
        className="absolute top-8 right-8 z-[6010] p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/10 shadow-2xl"
      >
        <X size={24} />
      </motion.button>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.3)] bg-zinc-900 border border-white/10 flex items-center justify-center relative"
      >
        {media.type === 'video' || media.fullUrl ? (
          <video 
            src={media.fullUrl || media.url} 
            autoPlay 
            controls 
            className="w-full h-full object-contain"
          />
        ) : (
          <img 
            src={media.fullUrl || media.url} 
            alt={media.title}
            className="w-full h-full object-contain"
          />
        )}
      </motion.div>
    </motion.div>
  );
};

const PortfolioGallery = ({ data, onBack }) => {
  const [selectedMedia, setSelectedMedia] = useState(null);

  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '100%' }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-0 z-[5000] bg-zinc-950 overflow-y-auto"
    >
      <AnimatePresence>
        {selectedMedia && (
          <FullscreenPlayer 
            key="player"
            media={selectedMedia} 
            onClose={() => setSelectedMedia(null)} 
          />
        )}
      </AnimatePresence>

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-24">
          <div>
            <p className="text-xs font-bold tracking-[0.4em] text-blue-500 mb-4 uppercase">{data.subtitle}</p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white uppercase">{data.title}</h1>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold tracking-widest hover:bg-white/10 transition-all uppercase"
          >
            <X size={14} />
            {data.back}
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {data.works.map((work, idx) => (
            <motion.div 
              key={work.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`group relative ${data.works.length === 3 && idx === 0 ? 'lg:col-span-2' : ''}`}
            >
              <div 
                onClick={() => setSelectedMedia(work)}
                className={`relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02] cursor-pointer ${data.works.length === 3 && idx === 0 ? 'aspect-video lg:aspect-[21/9]' : 'aspect-video'}`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/10 transition-all duration-500 z-10">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/20 group-hover:border-blue-500/40 transition-all">
                    {work.type === 'video' ? (
                      <Play size={24} fill="white" className="ml-1 text-white" />
                    ) : (
                      <Maximize2 size={24} className="text-white" />
                    )}
                  </div>
                  <div className="mt-4 text-[10px] font-bold tracking-[0.3em] text-white/40 group-hover:text-white transition-colors uppercase">
                    {work.type === 'video' ? 'Launch Fullscreen' : 'View Image'}
                  </div>
                </div>
                
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-blue-500/10 via-transparent to-transparent z-[5]" />
                
                {work.type === 'video' ? (
                  <video 
                    src={work.url} 
                    autoPlay
                    muted 
                    loop 
                    playsInline 
                    className="w-full h-full object-cover opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                  />
                ) : (
                  <img 
                    src={work.url} 
                    alt={work.title}
                    className="w-full h-full object-cover opacity-60 transition-opacity duration-700 group-hover:opacity-100"
                  />
                )}
              </div>

              <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-[10px] font-mono text-zinc-500">{work.id}</span>
                    <h3 className="text-2xl font-semibold text-white tracking-tight">{work.title}</h3>
                  </div>
                  <p className="text-zinc-400 text-sm font-medium max-w-sm leading-relaxed">{work.desc}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 shrink-0">
                  {work.type === 'video' ? (
                    <Volume2 size={12} className="text-blue-500" />
                  ) : (
                    <ImageIcon size={12} className="text-blue-500" />
                  )}
                  <p className="text-[10px] font-bold tracking-[0.2em] text-blue-500 uppercase">{work.tech}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const GlassCard = ({ children, className = "", delay = 0, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    onClick={onClick}
    className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl ${className}`}
  >
    {children}
  </motion.div>
);

const Navbar = ({ lang, setLang, t }) => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-black/20 border-b border-white/5">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="text-xl font-bold tracking-tighter text-white"
    >
      HEMO<span className="text-blue-500">.</span>DESIGN
    </motion.div>
    
    <div className="flex items-center gap-8">
      <div className="hidden md:flex gap-6 text-sm font-medium text-zinc-400">
        {Object.entries(t.nav).map(([key, label]) => (
          <a key={key} href={`#${key}`} className="hover:text-white transition-colors uppercase tracking-widest">{label}</a>
        ))}
      </div>
      
      <button 
        onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
        className="px-3 py-1 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all text-xs font-bold text-white flex items-center gap-2"
      >
        <Languages size={14} />
        {lang === 'en' ? '中文' : 'EN'}
      </button>
    </div>
  </nav>
);

const MouseFollower = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        translateX: cursorX,
        translateY: cursorY,
        x: "-50%",
        y: "-50%",
      }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-blue-500/50 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
    />
  );
};

const FloatingImages = ({ hoveredIndex }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spring = { damping: 22, stiffness: 120 };
  const x = useSpring(mouseX, spring);
  const y = useSpring(mouseY, spring);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const imgWidth = 240; 
      const safeX = Math.max(imgWidth + 40, e.clientX); 
      mouseX.set(safeX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const hoverMedia = [
    ["https://i.postimg.cc/65QLWY2z/fabcffa8e4039b1b84622585529ae23c.jpg"], 
    ["https://i.postimg.cc/xTdyftJw/7ae20762effcca83313a00b5f039962d.jpg"], 
    [ 
      "https://i.postimg.cc/6qZQpTgj/wei-xin-tu-pian-20260306141350-400-1.jpg",
      "https://i.postimg.cc/3r0NBbNX/wei-xin-tu-pian-20260306142426-401-1.jpg",
      "https://i.postimg.cc/2jLywXyZ/wei-xin-tu-pian-20260306142507-402-1.jpg"
    ]
  ];

  const [carouselIdx, setCarouselIdx] = useState(0);

  useEffect(() => {
    let interval;
    if (hoveredIndex !== null && hoverMedia[hoveredIndex].length > 1) {
      interval = setInterval(() => {
        setCarouselIdx((prev) => (prev + 1) % hoverMedia[hoveredIndex].length);
      }, 800); 
    } else {
      setCarouselIdx(0); 
    }
    return () => clearInterval(interval);
  }, [hoveredIndex]);

  const rotations = [-4, 3, -2];

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
      <AnimatePresence mode='wait'>
        {hoveredIndex !== null && (
          <motion.div
            key={hoveredIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{ 
              x, 
              y, 
              translateX: '-110%', 
              translateY: '-40%' 
            }}
            className="absolute top-0 left-0"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-white/5 rounded-2xl blur-md opacity-50" />
              <img
                src={hoverMedia[hoveredIndex][carouselIdx]}
                className="relative w-44 md:w-60 aspect-[3/4] object-cover rounded-xl shadow-[0_40px_80px_-12px_rgba(0,0,0,0.8)] border border-white/10"
                style={{ transform: `rotate(${rotations[hoveredIndex]}deg)` }}
              />
              <div className="absolute inset-0 rounded-xl border border-white/20 pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]" />
              
              {/* 悬停第一句话时弹出的词条 */}
              {hoveredIndex === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, x: 0, y: 10 }}
                  animate={{ opacity: 1, scale: 1, x: -30, y: [10, 0, 10] }}
                  transition={{ 
                    opacity: { duration: 0.4, delay: 0.1 },
                    scale: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                    x: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute top-[30%] left-0 px-4 py-2 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)] z-30 flex items-center gap-2 pointer-events-none"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white whitespace-nowrap">国内英语最高级别证书</span>
                </motion.div>
              )}

              {/* 悬停第二句话时弹出的词条 */}
              {hoveredIndex === 1 && (
                <>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 0, y: 10 }}
                    animate={{ opacity: 1, scale: 1, x: -30, y: [10, 0, 10] }}
                    transition={{ 
                      opacity: { duration: 0.4, delay: 0.1 },
                      scale: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                      x: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                      y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute top-[20%] left-0 px-4 py-2 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)] z-30 flex items-center gap-2 pointer-events-none"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                    <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white whitespace-nowrap">自带学习引擎</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 0, y: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 30, y: [-10, -20, -10] }}
                    transition={{ 
                      opacity: { duration: 0.4, delay: 0.2 },
                      scale: { duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 },
                      x: { duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 },
                      y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }
                    }}
                    className="absolute bottom-[20%] right-0 px-4 py-2 rounded-full bg-zinc-900/60 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-30 flex items-center gap-2 pointer-events-none"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                    <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white whitespace-nowrap">超绝跨界融合</span>
                  </motion.div>
                </>
              )}

              {/* 悬停第三句话时弹出的词条 */}
              {hoveredIndex === 2 && (
                <>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 0, y: 10 }}
                    animate={{ opacity: 1, scale: 1, x: -30, y: [0, -10, 0] }}
                    transition={{ 
                      opacity: { duration: 0.4, delay: 0.1 },
                      scale: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                      x: { duration: 0.4, delay: 0.1, type: "spring", stiffness: 200 },
                      y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute top-[10%] left-0 px-4 py-2 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)] z-30 flex items-center gap-2 pointer-events-none"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white whitespace-nowrap">充满好奇心所以爱学</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 0, y: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 30, y: [0, 15, 0] }}
                    transition={{ 
                      opacity: { duration: 0.4, delay: 0.2 },
                      scale: { duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 },
                      x: { duration: 0.4, delay: 0.2, type: "spring", stiffness: 200 },
                      y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
                    }}
                    className="absolute bottom-[10%] right-0 px-4 py-2 rounded-full bg-blue-600/30 backdrop-blur-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] z-30 flex items-center gap-2 pointer-events-none"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                    <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-white whitespace-nowrap">永远让大脑装满想象</span>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState('zh');
  const [showSplash, setShowSplash] = useState(true);
  const [activeView, setActiveView] = useState('home'); 
  const [hoveredLineIndex, setHoveredLineIndex] = useState(null);
  const [scrollToTarget, setScrollToTarget] = useState(null); 
  const t = content[lang];
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const preloadImages = [
      "https://i.postimg.cc/65QLWY2z/fabcffa8e4039b1b84622585529ae23c.jpg",
      "https://i.postimg.cc/xTdyftJw/7ae20762effcca83313a00b5f039962d.jpg",
      "https://i.postimg.cc/6qZQpTgj/wei-xin-tu-pian-20260306141350-400-1.jpg",
      "https://i.postimg.cc/3r0NBbNX/wei-xin-tu-pian-20260306142426-401-1.jpg",
      "https://i.postimg.cc/2jLywXyZ/wei-xin-tu-pian-20260306142507-402-1.jpg"
    ];
    preloadImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    let frameId;
    const checkAndScroll = () => {
      if (activeView === 'home' && scrollToTarget) {
        const el = document.getElementById(scrollToTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setScrollToTarget(null);
        } else {
          frameId = requestAnimationFrame(checkAndScroll);
        }
      }
    };

    if (activeView === 'home' && scrollToTarget) {
      frameId = requestAnimationFrame(checkAndScroll);
    }
    
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [activeView, scrollToTarget]);

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {activeView === 'visualDesign' ? (
          <PortfolioGallery key="visual-design" data={t.visualDesign} onBack={() => { setActiveView('home'); setScrollToTarget('skills'); }} />
        ) : activeView === 'aigcMastery' ? (
          <PortfolioGallery key="aigc-mastery" data={t.aigcMastery} onBack={() => { setActiveView('home'); setScrollToTarget('skills'); }} />
        ) : activeView === 'marketing' ? (
          <PortfolioGallery key="marketing" data={t.marketing} onBack={() => { setActiveView('home'); setScrollToTarget('skills'); }} />
        ) : (
          !showSplash && (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <MouseFollower />
              <FloatingImages hoveredIndex={hoveredLineIndex} />
              <Navbar lang={lang} setLang={setLang} t={t} />

              <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden border-b border-white/5">
                <motion.div 
                  style={{ y: backgroundY }}
                  className="absolute inset-0 z-0"
                >
                  <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
                  <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
                </motion.div>

                <div className="relative z-10 max-w-5xl mx-auto text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-blue-400 text-sm font-medium mb-8"
                  >
                    <Zap size={14} />
                    {t.hero.tag}
                  </motion.div>
                  
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent uppercase"
                  >
                    {t.hero.name}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium tracking-tight"
                  >
                    {t.hero.bio}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-wrap justify-center gap-12"
                  >
                    {t.stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">{stat.label}</div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* About Section */}
              <section id="about" className="py-32 px-6 max-w-7xl mx-auto relative">
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute w-full h-full bg-blue-600/10 rounded-full blur-[120px]"
                  />
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  <div className="lg:col-span-3">
                    <motion.p 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-zinc-500 uppercase vertical-text lg:sticky lg:top-32"
                    >
                      {t.about.title}
                    </motion.p>
                  </div>

                  <div className="lg:col-span-9 space-y-12">
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/5 relative"
                    >
                      <motion.div 
                         animate={{ x: ['-100%', '100%'] }}
                         transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                         className="absolute bottom-0 left-0 h-[1px] w-1/4 bg-blue-500/50 blur-sm"
                      />
                      
                      {t.about.meta.map((item, idx) => (
                        <div key={idx} className="space-y-1">
                          <p className="text-[10px] font-bold tracking-[0.2em] text-zinc-600 uppercase">{item.label}</p>
                          <p className="text-sm md:text-base font-medium text-white/80">{item.value}</p>
                        </div>
                      ))}
                    </motion.div>

                    <div className="space-y-4 max-w-4xl">
                      {t.about.lines.map((line, idx) => {
                        const isFocused = hoveredLineIndex === idx;
                        const someLineIsHovered = hoveredLineIndex !== null;

                        return (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.15, ease: [0.215, 0.61, 0.355, 1] }}
                            onMouseEnter={() => setHoveredLineIndex(idx)}
                            onMouseLeave={() => setHoveredLineIndex(null)}
                            className="w-full py-6 transition-all duration-700"
                            style={{ 
                              opacity: someLineIsHovered ? (isFocused ? 1 : 0.08) : 0.8,
                              scale: someLineIsHovered ? (isFocused ? 1.02 : 0.98) : 1,
                              filter: someLineIsHovered ? (isFocused ? "blur(0px)" : "blur(2px)") : "blur(0px)"
                            }}
                          >
                            <span 
                              className="text-3xl md:text-6xl font-semibold tracking-tighter leading-[1.1] cursor-none block text-white"
                            >
                              {line}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* Skills Section */}
              <section id="skills" className="py-24 px-6 max-w-6xl mx-auto border-t border-white/5">
                <h2 className="text-sm font-bold tracking-[0.4em] text-zinc-500 mb-16 text-center uppercase">{t.skills.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {t.skills.groups.map((group, idx) => {
                    const isVisualDesign = idx === 0;
                    const isAigcMastery = idx === 1;
                    const isMarketing = idx === 2;
                    const isInteractive = isVisualDesign || isAigcMastery || isMarketing;

                    return (
                      <GlassCard 
                        key={idx} 
                        onClick={
                          isVisualDesign ? () => setActiveView('visualDesign') : 
                          isAigcMastery ? () => setActiveView('aigcMastery') : 
                          isMarketing ? () => setActiveView('marketing') : 
                          undefined
                        }
                        className={`p-10 group transition-all duration-500 ${isInteractive ? 'hover:border-blue-500/50 cursor-pointer hover:bg-blue-500/[0.03]' : ''}`}
                      >
                        <div className="mb-8 flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              {idx === 0 ? <Palette className="text-blue-500" /> : idx === 1 ? <Cpu className="text-purple-500" /> : <Globe className="text-zinc-400" />}
                              <h3 className="text-xl font-bold text-white uppercase tracking-tight">{group.name}</h3>
                            </div>
                            {isInteractive && (
                              <p className="text-[10px] font-bold tracking-widest text-blue-400 uppercase animate-pulse">{group.hint}</p>
                            )}
                          </div>
                          {isInteractive && <ChevronRight size={20} className="text-blue-500 group-hover:translate-x-1 transition-transform" />}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((skill, sIdx) => (
                            <span key={sIdx} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-sm text-zinc-400 font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    );
                  })}
                </div>
              </section>

              {/* Experience Section */}
              <section id="experience" className="py-24 px-6 bg-zinc-900/30 border-t border-white/5">
                <div className="max-w-5xl mx-auto">
                  <h2 className="text-sm font-bold tracking-[0.4em] text-zinc-500 mb-16 uppercase">{t.experience.title}</h2>
                  <div className="space-y-12">
                    {t.experience.items.map((item, idx) => (
                      <div key={idx} className="relative pl-8 border-l border-zinc-800">
                        <div className="absolute top-0 left-[-5px] w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                        <div className="mb-2 flex flex-wrap justify-between items-baseline gap-4">
                          <h3 className="text-2xl font-bold text-white tracking-tight uppercase">{item.company}</h3>
                          <span className="text-xs font-bold font-mono text-zinc-500 border border-white/10 px-2 py-1">{item.period}</span>
                        </div>
                        <div className="text-blue-400 font-bold text-sm mb-4 uppercase tracking-widest">{item.role}</div>
                        <p className="text-zinc-400 mb-6 italic leading-relaxed">{item.description}</p>
                        <ul className="space-y-3">
                          {item.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex gap-3 text-zinc-300 leading-relaxed text-sm">
                              <ChevronRight size={16} className="text-blue-500 shrink-0 mt-1" />
                              {ach}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Education Section */}
              <section id="education" className="py-24 px-6 max-w-4xl mx-auto">
                <GlassCard className="p-12 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Award size={120} />
                  </div>
                  <h2 className="text-sm font-bold tracking-[0.4em] text-zinc-500 mb-12 uppercase">{t.education.title}</h2>
                  <div className="mb-6">
                    <div className="text-2xl font-bold text-white uppercase tracking-tight">{t.education.school}</div>
                    <div className="text-lg text-blue-400 font-medium">{t.education.degree}</div>
                    <div className="text-xs font-bold text-zinc-500 mt-2 uppercase tracking-widest font-mono">{t.education.period}</div>
                  </div>
                  <div className="grid gap-4 mt-8">
                    {t.education.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-zinc-300 text-sm font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </section>

              <footer className="py-24 px-6 border-t border-white/5 bg-black">
                <div className="max-w-4xl mx-auto text-center">
                  <h2 className="text-sm font-bold tracking-[0.4em] text-zinc-500 mb-12 uppercase">{t.contact.title}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-left">
                    <a href="mailto:cnf1363175671@gmail.com" className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                      <Mail className="text-blue-500 mb-4" />
                      <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">{t.contact.email}</div>
                      <div className="text-sm font-medium break-all">cnf1363175671@gmail.com</div>
                    </a>
                    <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                      <MessageSquare className="text-blue-500 mb-4" />
                      <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">{t.contact.wechat}</div>
                      <div className="text-sm font-medium">wxid_sjwttxhfi81j22</div>
                    </div>
                    <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
                      <Globe className="text-blue-500 mb-4" />
                      <div className="text-[10px] font-bold text-zinc-500 uppercase mb-1">{t.contact.location}</div>
                      <div className="text-sm font-medium">杭州 / 上海</div>
                    </div>
                  </div>
                  
                  <p className="text-zinc-600 text-[10px] font-bold tracking-[0.3em] uppercase">
                    © {new Date().getFullYear()} HEMO CHEN. VISUAL ARCHITECTURE V2.0
                  </p>
                </div>
              </footer>
            </motion.div>
          )
        )}
      </AnimatePresence>

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        @media (max-width: 1024px) {
          .vertical-text {
            writing-mode: horizontal-tb;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}