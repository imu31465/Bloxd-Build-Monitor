export const id = 96;
export const ids = [96];
export const modules = {
  5621: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => RJ,
      C: () => SJ,
      e: () => eJ,
      h: () => WJ,
      j: () => gJ,
      m: () => tJ,
      q: () => PJ,
      u: () => sJ,
      w: () => nJ,
      x: () => CJ
    });
    const eJ = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function sJ(JJ) {
      try {
        return decodeURIComponent(JJ.slice(1))
      } catch {
        return JJ.slice(1)
      }
    }

    function nJ(JJ) {
      return JJ.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const WJ = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${eJ.source}`, "g");

    function PJ(JJ, ZJ) {
      return 2 === JJ.length ? ZJ.replace(/^ (.*) $/, "$1") : ZJ
    }

    function xJ(JJ) {
      return "" === JJ.trim()
    }

    function FJ(JJ) {
      const ZJ = [];
      for (const cJ of JJ.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ZJ.length > 0 && ZJ[ZJ.length - 1].endsWith("\\") ? ZJ[ZJ.length - 1] += `|${cJ}` : ZJ.push(cJ);
      return ZJ.map((JJ => JJ.trim().replaceAll("\\|", "|")))
    }
    const iJ = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function hJ(JJ) {
      const ZJ = [],
        cJ = [{
          indent: -1,
          items: ZJ
        }];
      let eJ = null;
      for (const sJ of JJ) {
        const JJ = sJ.match(iJ);
        if (!JJ) {
          eJ && (eJ.text += ` ${sJ.trim()}`);
          continue
        }
        const ZJ = JJ[1].replace(/\t/g, "  ").length;
        for (; ZJ <= cJ[cJ.length - 1].indent;) cJ.pop();
        eJ = {
          text: JJ[3].trim(),
          children: []
        }, cJ[cJ.length - 1].items.push(eJ), cJ.push({
          indent: ZJ,
          items: eJ.children
        })
      }
      return ZJ
    }

    function SJ(JJ) {
      const ZJ = JJ.replace(/\r\n/g, "\n").split("\n"),
        cJ = [];
      let eJ = 0;
      for (; eJ < ZJ.length;) {
        const JJ = ZJ[eJ];
        if (xJ(JJ)) {
          eJ++;
          continue
        }
        const sJ = JJ.match(/^\s*```\s*(\w*)\s*$/);
        if (sJ) {
          const JJ = [];
          for (eJ++; eJ < ZJ.length && !/^\s*```\s*$/.test(ZJ[eJ]);) JJ.push(ZJ[eJ]), eJ++;
          eJ++, cJ.push({
            kind: "code",
            lang: sJ[1] || "text",
            code: JJ.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const WJ = JJ.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (WJ) {
          const JJ = WJ[2].trim();
          cJ.push({
            kind: "heading",
            level: WJ[1].length,
            text: JJ,
            anchor: nJ(JJ)
          }), eJ++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(JJ)) {
          cJ.push({
            kind: "rule"
          }), eJ++;
          continue
        }
        if (JJ.trim().startsWith("|") && eJ + 1 < ZJ.length && /^\s*\|[\s:|-]+\|\s*$/.test(ZJ[eJ + 1])) {
          const sJ = FJ(JJ),
            nJ = [];
          for (eJ += 2; eJ < ZJ.length && ZJ[eJ].trim().startsWith("|");) nJ.push(FJ(ZJ[eJ])), eJ++;
          cJ.push({
            kind: "table",
            header: sJ,
            rows: nJ
          });
          continue
        }
        if (JJ.startsWith(">")) {
          const JJ = [];
          for (; eJ < ZJ.length && ZJ[eJ].startsWith(">");) JJ.push(ZJ[eJ].replace(/^>\s?/, "")), eJ++;
          cJ.push({
            kind: "quote",
            blocks: SJ(JJ.join("\n"))
          });
          continue
        }
        if (iJ.test(JJ)) {
          const sJ = [],
            nJ = /^\s*\d+\./.test(JJ);
          for (; eJ < ZJ.length && !xJ(ZJ[eJ]) && (iJ.test(ZJ[eJ]) || /^\s+\S/.test(ZJ[eJ]));) sJ.push(ZJ[eJ]), eJ++;
          cJ.push({
            kind: "list",
            ordered: nJ,
            items: hJ(sJ)
          });
          continue
        }
        const PJ = [];
        for (; eJ < ZJ.length && !xJ(ZJ[eJ]) && !/^\s*```/.test(ZJ[eJ]) && !/^#{1,6}\s/.test(ZJ[eJ]) && !ZJ[eJ].startsWith(">") && !iJ.test(ZJ[eJ]) && (!ZJ[eJ].trim().startsWith("|") || 0 !== PJ.length);) PJ.push(ZJ[eJ].trim()), eJ++;
        0 === PJ.length && (PJ.push(ZJ[eJ].trim()), eJ++), cJ.push({
          kind: "paragraph",
          text: PJ.join(" ")
        })
      }
      return cJ
    }

    function RJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const cJ = SJ(JJ);
      let eJ = "";
      const sJ = [],
        nJ = [],
        WJ = new Map;
      for (const FJ of cJ) {
        if ("heading" === FJ.kind) {
          var PJ;
          const JJ = (null !== (PJ = WJ.get(FJ.anchor)) && void 0 !== PJ ? PJ : 0) + 1;
          WJ.set(FJ.anchor, JJ), JJ > 1 && (FJ.anchor = `${FJ.anchor}-${JJ}`)
        }
        if ("heading" === FJ.kind && 1 === FJ.level && !eJ) {
          eJ = FJ.text;
          continue
        }
        if ("heading" === FJ.kind && FJ.level <= ZJ) {
          nJ.push({
            heading: FJ,
            blocks: []
          });
          continue
        }
        const JJ = nJ.at(-1);
        JJ ? JJ.blocks.push(FJ) : sJ.push(FJ)
      }
      const xJ = JJ => {
        for (;
          "rule" === (null === (ZJ = JJ.at(-1)) || void 0 === ZJ ? void 0 : ZJ.kind);) {
          var ZJ;
          JJ.pop()
        }
      };
      xJ(sJ);
      for (const FJ of nJ) xJ(FJ.blocks);
      return {
        title: eJ,
        intro: sJ,
        sections: nJ
      }
    }

    function CJ(JJ) {
      return [{
        heading: null,
        blocks: JJ.intro
      }, ...JJ.sections.map((JJ => ({
        heading: JJ.heading,
        blocks: JJ.blocks
      })))]
    }

    function tJ(JJ) {
      return JJ.flatMap((JJ => "code" === JJ.kind ? [JJ] : "quote" === JJ.kind ? tJ(JJ.blocks) : []))
    }

    function gJ(JJ) {
      switch (JJ.kind) {
        case "heading":
        case "paragraph":
          return JJ.text;
        case "code":
          return JJ.code;
        case "table":
          return [JJ.header, ...JJ.rows].map((JJ => JJ.join(" "))).join(" ");
        case "list": {
          const ZJ = JJ => JJ.map((JJ => `${JJ.text} ${ZJ(JJ.children)}`)).join(" ");
          return ZJ(JJ.items)
        }
        case "quote":
          return JJ.blocks.map(gJ).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7558: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      c: () => WJ,
      d: () => PJ
    });
    cJ(7549);
    var eJ = cJ(45),
      sJ = cJ(5621),
      nJ = cJ(1317);
    const WJ = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function PJ(JJ, ZJ) {
      return JJ === ZJ ? JJ : `${JJ} (${ZJ})`
    }

    function xJ(JJ) {
      const ZJ = [];
      let cJ = 0;
      for (const eJ of JJ.matchAll(WJ)) {
        eJ.index > cJ && ZJ.push(JJ.slice(cJ, eJ.index));
        const [, sJ, WJ, xJ, FJ, iJ, hJ] = eJ;
        void 0 !== sJ ? ZJ.push(PJ(sJ, WJ)) : void 0 !== xJ || void 0 !== FJ ? ZJ.push((0, nJ.jsx)("strong", {
          children: null !== xJ && void 0 !== xJ ? xJ : FJ
        }, eJ.index)) : void 0 !== iJ ? ZJ.push((0, nJ.jsx)("em", {
          children: iJ
        }, eJ.index)) : ZJ.push((0, nJ.jsx)("code", {
          children: hJ
        }, eJ.index)), cJ = eJ.index + eJ[0].length
      }
      return cJ < JJ.length && ZJ.push(JJ.slice(cJ)), ZJ
    }

    function FJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const eJ = JJ.map(((JJ, ZJ) => (0, nJ.jsxs)("li", {
        children: [xJ(JJ.text), JJ.children.length > 0 && FJ(JJ.children, !1)]
      }, ZJ)));
      return ZJ ? (0, nJ.jsx)("ol", {
        start: cJ,
        children: eJ
      }) : (0, nJ.jsx)("ul", {
        children: eJ
      })
    }

    function iJ(JJ, ZJ) {
      switch (JJ.kind) {
        case "heading":
          return JJ.level <= 2 ? (0, nJ.jsx)("h3", {
            children: xJ(JJ.text)
          }, ZJ) : (0, nJ.jsx)("h4", {
            children: xJ(JJ.text)
          }, ZJ);
        case "paragraph":
          return (0, nJ.jsx)("p", {
            children: xJ(JJ.text)
          }, ZJ);
        case "list":
          return (0, nJ.jsx)(eJ.Fragment, {
            children: FJ(JJ.items, JJ.ordered)
          }, ZJ);
        case "quote":
          return (0, nJ.jsx)("blockquote", {
            children: JJ.blocks.map(((JJ, ZJ) => iJ(JJ, ZJ)))
          }, ZJ);
        case "code":
          return (0, nJ.jsx)("pre", {
            children: (0, nJ.jsx)("code", {
              children: JJ.code
            })
          }, ZJ);
        case "table":
          return (0, nJ.jsxs)("table", {
            children: [(0, nJ.jsx)("thead", {
              children: (0, nJ.jsx)("tr", {
                children: JJ.header.map(((JJ, ZJ) => (0, nJ.jsx)("th", {
                  children: xJ(JJ)
                }, ZJ)))
              })
            }), (0, nJ.jsx)("tbody", {
              children: JJ.rows.map(((JJ, ZJ) => (0, nJ.jsx)("tr", {
                children: JJ.map(((JJ, ZJ) => (0, nJ.jsx)("td", {
                  children: xJ(JJ)
                }, ZJ)))
              }, ZJ)))
            })]
          }, ZJ);
        case "rule":
          return (0, nJ.jsx)("hr", {}, ZJ)
      }
    }

    function hJ(JJ) {
      let {
        markdown: ZJ
      } = JJ, cJ = 0;
      return (0, nJ.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, sJ.C)(ZJ).map(((JJ, ZJ) => {
          if ("list" !== JJ.kind || !JJ.ordered) return cJ = 0, iJ(JJ, ZJ);
          const sJ = cJ + 1;
          return cJ += JJ.items.length, (0, nJ.jsx)(eJ.Fragment, {
            children: FJ(JJ.items, !0, sJ)
          }, ZJ)
        }))
      })
    }
  },
  7542: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => qJ,
      f: () => jJ,
      e: () => wJ,
      g: () => CJ
    });
    var eJ = cJ(1229),
      sJ = cJ(7517),
      nJ = cJ(5742);
    const WJ = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function PJ(JJ) {
      return (0, nJ.f)(JJ, WJ, (ZJ => !/^my/i.test(ZJ[0]) || !/follow $/i.test(JJ.slice(0, ZJ.index)))).length > 0
    }
    const xJ = /\byou(?:r|'re|'ll)?\b/i,
      FJ = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      iJ = 2;

    function hJ(JJ) {
      return function(JJ) {
        const ZJ = [];
        let cJ = !1;
        for (const eJ of JJ.split("\n")) {
          if (/^\s*(```|~~~)/.test(eJ)) {
            cJ = !cJ;
            continue
          }
          if (cJ || /^\s*>/.test(eJ)) continue;
          const JJ = eJ.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          ZJ.push(...(0, sJ.t)(JJ))
        }
        return ZJ
      }(JJ).filter((JJ => PJ(JJ) || FJ.test(JJ) && !xJ.test(JJ)))
    }
    const SJ = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      RJ = [{
        name: "Qwen3.6-27B",
        temperature: .7,
        reasoningEffort: "none"
      }, {
        name: "Qwen3.5-397B-A17B",
        temperature: .7,
        reasoningEffort: "none"
      }, {
        name: "Mistral-Small-3.2-24B-Instruct-2506",
        temperature: .15
      }];

    function CJ(JJ) {
      const ZJ = RJ.findIndex((ZJ => ZJ.name === JJ));
      return -1 === ZJ ? RJ.length : ZJ
    }
    const tJ = 2500,
      gJ = 12e4;
    class pJ extends Error {
      constructor(JJ) {
        super(`Studio AI chat ${JJ}`), this.reason = JJ
      }
    }

    function qJ(JJ, ZJ) {
      const cJ = new AbortController,
        eJ = () => {
          cJ.abort()
        },
        sJ = setTimeout(eJ, JJ);
      return null !== ZJ && void 0 !== ZJ && ZJ.aborted && eJ(), null === ZJ || void 0 === ZJ || ZJ.addEventListener("abort", eJ, {
        once: !0
      }), {
        signal: cJ.signal,
        clear: () => {
          clearTimeout(sJ), null === ZJ || void 0 === ZJ || ZJ.removeEventListener("abort", eJ)
        }
      }
    }

    function jJ(JJ, ZJ, cJ) {
      return new Promise(((sJ, nJ) => {
        const WJ = new AbortController,
          PJ = () => {
            WJ.abort(), nJ((0, eJ.e)(cJ))
          };
        if (null !== cJ && void 0 !== cJ && cJ.aborted) return void PJ();
        null === cJ || void 0 === cJ || cJ.addEventListener("abort", PJ, {
          once: !0
        });
        const xJ = RJ.map((() => !1));
        let FJ = null;
        const iJ = RJ.map((() => !1)),
          hJ = RJ.map((() => !1));
        RJ.forEach(((eJ, SJ) => {
          const CJ = qJ(gJ, WJ.signal);
          LJ(eJ, [{
            role: "user",
            content: JJ
          }], CJ.signal).then((JJ => {
            WJ.signal.aborted || ("busy" === JJ || "failed" === JJ ? (iJ[SJ] = "busy" === JJ, hJ[SJ] = !0) : null !== JJ && (null === FJ || SJ < FJ.rank) && (FJ = {
              rank: SJ,
              answer: {
                text: JJ.text,
                model: eJ.name
              }
            }, ZJ(FJ.answer)))
          }), (JJ => {
            WJ.signal.aborted || (hJ[SJ] = !0, console.warn(`Studio AI: ${eJ.name} couldn't be reached`, JJ))
          })).finally((() => {
            CJ.clear(), xJ[SJ] = !0, WJ.signal.aborted || (() => {
              var JJ, ZJ;
              const eJ = null !== (JJ = null === (ZJ = FJ) || void 0 === ZJ ? void 0 : ZJ.rank) && void 0 !== JJ ? JJ : RJ.length;
              xJ.slice(0, eJ).includes(!1) || (null === cJ || void 0 === cJ || cJ.removeEventListener("abort", PJ), WJ.abort(), null !== FJ ? sJ({
                ...FJ.answer,
                isFinal: !hJ.slice(0, FJ.rank).includes(!0)
              }) : nJ(new pJ(iJ.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((JJ => {
            console.error("Studio AI: showing an answer failed", JJ)
          }))
        }))
      }))
    }

    function IJ(JJ) {
      var ZJ, cJ;
      return "length" === (null === JJ || void 0 === JJ || null === (ZJ = JJ.choices) || void 0 === ZJ || null === (cJ = ZJ[0]) || void 0 === cJ ? void 0 : cJ.finish_reason)
    }
    async function wJ(JJ, ZJ, cJ) {
      const eJ = RJ.find((ZJ => ZJ.name === JJ));
      if (void 0 === eJ) return "failed";
      const sJ = qJ(gJ, cJ);
      try {
        const JJ = await LJ(eJ, ZJ, sJ.signal);
        return null !== JJ && "object" === typeof JJ ? JJ.isCutOff ? (console.warn(`Studio AI: ${eJ.name}'s answer was cut off at the token limit`), null) : {
          text: JJ.text
        } : JJ
      } finally {
        sJ.clear()
      }
    }
    async function LJ(JJ, ZJ, cJ) {
      const eJ = await fetch(SJ, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: JJ.name,
          messages: ZJ,
          max_tokens: tJ,
          temperature: JJ.temperature,
          reasoning_effort: JJ.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: cJ
      });
      if (429 === eJ.status) return "busy";
      if (!eJ.ok) return console.warn(`Studio AI: ${JJ.name} answered ${eJ.status}`), "failed";
      const sJ = await eJ.json().catch((() => null)),
        nJ = function(JJ) {
          var ZJ, cJ, eJ;
          const sJ = null === JJ || void 0 === JJ || null === (ZJ = JJ.choices) || void 0 === ZJ || null === (cJ = ZJ[0]) || void 0 === cJ || null === (eJ = cJ.message) || void 0 === eJ ? void 0 : eJ.content;
          if ("string" !== typeof sJ) return null;
          const nJ = sJ.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === nJ ? null : nJ
        }(sJ);
      return null !== nJ && function(JJ) {
        const ZJ = hJ(JJ);
        return ZJ.length >= iJ || ZJ.some((JJ => PJ(JJ)))
      }(nJ) ? (console.warn(`Studio AI: ${JJ.name} thought out loud instead of answering`), "failed") : null === nJ ? null : {
        text: nJ,
        isCutOff: IJ(sJ)
      }
    }
  },
  7517: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => sJ,
      D: () => IJ,
      H: () => LJ,
      I: () => gJ,
      J: () => jJ,
      L: () => wJ,
      O: () => qJ,
      R: () => hJ,
      T: () => FJ,
      U: () => RJ,
      e: () => CJ,
      h: () => PJ,
      l: () => WJ,
      p: () => tJ,
      r: () => SJ,
      t: () => iJ,
      w: () => nJ
    });
    var eJ = cJ(5742);
    const sJ = 2e3,
      nJ = 2e4;

    function WJ(JJ) {
      return JJ.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function PJ(JJ) {
      return JJ.replace(/\$/g, "\\$")
    }
    const xJ = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function FJ(JJ, ZJ) {
      xJ.lastIndex = ZJ;
      const cJ = xJ.exec(JJ);
      return cJ.index + cJ[0].length
    }

    function iJ(JJ) {
      return (0, eJ.u)(JJ, /\s+/g, (0, eJ.r)(".!?")).flatMap((JJ => JJ.split("\n")))
    }

    function hJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ;
      const eJ = [...JJ.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((JJ => JJ.index)),
        sJ = eJ.filter((JJ => JJ < ZJ)),
        nJ = eJ.find((JJ => JJ >= cJ));
      return [0 === sJ.length ? 0 : sJ.at(-1) + 1, void 0 === nJ ? JJ.length : nJ + 1]
    }

    function SJ(JJ, ZJ) {
      const cJ = JJ.charCodeAt(ZJ - 1);
      return JJ.slice(0, ZJ > 0 && ZJ < JJ.length && cJ >= 55296 && cJ <= 56319 ? ZJ - 1 : ZJ)
    }

    function RJ(JJ, ZJ) {
      return `${ZJ}${JJ.replace(/\\/g,"\\\\").split(ZJ).join(`\\${ZJ}`)}${ZJ}`
    }

    function CJ(JJ) {
      return JJ.charAt(0).toUpperCase() + JJ.slice(1)
    }

    function tJ(JJ) {
      return Math.round(JJ).toLocaleString("en-US")
    }

    function gJ(JJ) {
      return JJ.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((JJ => "" !== JJ))
    }
    const pJ = 3;

    function qJ(JJ, ZJ) {
      return gJ(JJ).filter((JJ => JJ.length >= pJ && !/\d/.test(JJ))).map((JJ => `${JJ} ${ZJ}`))
    }

    function jJ(JJ) {
      return JJ.split(/[\s:_]+/).filter((JJ => "" !== JJ)).map(WJ).join("[`:_\\s]+")
    }

    function IJ(JJ) {
      return gJ(JJ.split(".").pop())
    }

    function wJ(JJ) {
      return JJ.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function LJ(JJ) {
      let ZJ = null;
      return () => {
        const cJ = ZJ ??= JJ();
        return cJ.catch((() => {
          ZJ === cJ && (ZJ = null)
        })), cJ
      }
    }
  },
  5742: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return {
        notAfter: JJ
      }
    }
    cJ.d(ZJ, {
      e: () => xJ,
      f: () => FJ,
      h: () => PJ,
      k: () => eJ,
      l: () => sJ,
      p: () => nJ,
      r: () => WJ,
      t: () => iJ,
      u: () => hJ
    });
    const sJ = eJ("\\w$."),
      nJ = eJ("\\w.,");

    function WJ(JJ) {
      return ZJ => xJ(ZJ, JJ)
    }

    function PJ(JJ) {
      return ZJ => !JJ.test(ZJ.input.slice(0, ZJ.index))
    }

    function xJ(JJ, ZJ) {
      return JJ.index > 0 && new RegExp(`[${ZJ}]`).test(JJ.input[JJ.index - 1])
    }

    function FJ(JJ, ZJ, cJ) {
      return function(JJ) {
        return void 0 !== JJ && "function" !== typeof JJ
      }(cJ) ? function(JJ, ZJ, cJ) {
        const eJ = ZJ.flags.replace(/[gy]/g, ""),
          sJ = new RegExp(`[^${cJ}](?:${ZJ.source})`, `${eJ}g`),
          nJ = [],
          WJ = cJ => {
            const eJ = cJ.index + cJ[0].length;
            return ("" === cJ[0] ? SJ(JJ, ZJ, eJ) : eJ) - 1
          },
          PJ = new RegExp(`(?:${ZJ.source})`, `${eJ}y`).exec(JJ);
        if (PJ) {
          if (nJ.push(PJ), !ZJ.global) return nJ;
          sJ.lastIndex = WJ(PJ)
        }
        for (let xJ = sJ.exec(JJ); xJ; xJ = sJ.exec(JJ)) {
          const cJ = SJ(JJ, ZJ, xJ.index) - xJ.index;
          if (xJ[0] = xJ[0].slice(cJ), xJ.index += cJ, nJ.push(xJ), !ZJ.global) break;
          sJ.lastIndex = WJ(xJ)
        }
        return nJ
      }(JJ, ZJ, cJ.notAfter) : function(JJ, ZJ, cJ) {
        const eJ = new RegExp(ZJ.source, `${ZJ.flags.replace(/[gy]/g,"")}g`),
          sJ = [];
        for (let nJ = eJ.exec(JJ); nJ; nJ = eJ.exec(JJ))
          if (!cJ || cJ(nJ)) {
            if (sJ.push(nJ), !ZJ.global) break;
            "" === nJ[0] && (eJ.lastIndex = SJ(JJ, ZJ, eJ.lastIndex))
          } else eJ.lastIndex = SJ(JJ, ZJ, nJ.index);
        return sJ
      }(JJ, ZJ, cJ)
    }

    function iJ(JJ, ZJ, cJ, eJ) {
      let sJ = "",
        nJ = 0;
      for (const WJ of FJ(JJ, ZJ, cJ)) sJ += JJ.slice(nJ, WJ.index) + eJ(WJ), nJ = WJ.index + WJ[0].length;
      return sJ + JJ.slice(nJ)
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = [];
      let sJ = 0;
      for (const nJ of FJ(JJ, ZJ, cJ)) eJ.push(JJ.slice(sJ, nJ.index)), sJ = nJ.index + nJ[0].length;
      return [...eJ, JJ.slice(sJ)]
    }

    function SJ(JJ, ZJ, cJ) {
      var eJ;
      return cJ + (ZJ.unicode && (null !== (eJ = JJ.codePointAt(cJ)) && void 0 !== eJ ? eJ : 0) > 65535 ? 2 : 1)
    }
  },
  7549: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);