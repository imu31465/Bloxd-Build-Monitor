export const id = 96;
export const ids = [96];
export const modules = {
  5492: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => hX,
      d: () => fX,
      h: () => AX,
      i: () => eX,
      l: () => NX,
      n: () => oX,
      q: () => aX,
      t: () => nX,
      v: () => GX,
      z: () => PX
    });
    const fX = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function aX(XX) {
      try {
        return decodeURIComponent(XX.slice(1))
      } catch {
        return XX.slice(1)
      }
    }

    function nX(XX) {
      return XX.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const AX = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${fX.source}`, "g");

    function oX(XX, RX) {
      return 2 === XX.length ? RX.replace(/^ (.*) $/, "$1") : RX
    }

    function iX(XX) {
      return "" === XX.trim()
    }

    function LX(XX) {
      const RX = [];
      for (const CX of XX.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) RX.length > 0 && RX[RX.length - 1].endsWith("\\") ? RX[RX.length - 1] += `|${CX}` : RX.push(CX);
      return RX.map((XX => XX.trim().replaceAll("\\|", "|")))
    }
    const cX = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function dX(XX) {
      const RX = [],
        CX = [{
          indent: -1,
          items: RX
        }];
      let fX = null;
      for (const aX of XX) {
        const XX = aX.match(cX);
        if (!XX) {
          fX && (fX.text += ` ${aX.trim()}`);
          continue
        }
        const RX = XX[1].replace(/\t/g, "  ").length;
        for (; RX <= CX[CX.length - 1].indent;) CX.pop();
        fX = {
          text: XX[3].trim(),
          children: []
        }, CX[CX.length - 1].items.push(fX), CX.push({
          indent: RX,
          items: fX.children
        })
      }
      return RX
    }

    function hX(XX) {
      const RX = XX.replace(/\r\n/g, "\n").split("\n"),
        CX = [];
      let fX = 0;
      for (; fX < RX.length;) {
        const XX = RX[fX];
        if (iX(XX)) {
          fX++;
          continue
        }
        const aX = XX.match(/^\s*```\s*(\w*)\s*$/);
        if (aX) {
          const XX = [];
          for (fX++; fX < RX.length && !/^\s*```\s*$/.test(RX[fX]);) XX.push(RX[fX]), fX++;
          fX++, CX.push({
            kind: "code",
            lang: aX[1] || "text",
            code: XX.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const AX = XX.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (AX) {
          const XX = AX[2].trim();
          CX.push({
            kind: "heading",
            level: AX[1].length,
            text: XX,
            anchor: nX(XX)
          }), fX++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(XX)) {
          CX.push({
            kind: "rule"
          }), fX++;
          continue
        }
        if (XX.trim().startsWith("|") && fX + 1 < RX.length && /^\s*\|[\s:|-]+\|\s*$/.test(RX[fX + 1])) {
          const aX = LX(XX),
            nX = [];
          for (fX += 2; fX < RX.length && RX[fX].trim().startsWith("|");) nX.push(LX(RX[fX])), fX++;
          CX.push({
            kind: "table",
            header: aX,
            rows: nX
          });
          continue
        }
        if (XX.startsWith(">")) {
          const XX = [];
          for (; fX < RX.length && RX[fX].startsWith(">");) XX.push(RX[fX].replace(/^>\s?/, "")), fX++;
          CX.push({
            kind: "quote",
            blocks: hX(XX.join("\n"))
          });
          continue
        }
        if (cX.test(XX)) {
          const aX = [],
            nX = /^\s*\d+\./.test(XX);
          for (; fX < RX.length && !iX(RX[fX]) && (cX.test(RX[fX]) || /^\s+\S/.test(RX[fX]));) aX.push(RX[fX]), fX++;
          CX.push({
            kind: "list",
            ordered: nX,
            items: dX(aX)
          });
          continue
        }
        const oX = [];
        for (; fX < RX.length && !iX(RX[fX]) && !/^\s*```/.test(RX[fX]) && !/^#{1,6}\s/.test(RX[fX]) && !RX[fX].startsWith(">") && !cX.test(RX[fX]) && (!RX[fX].trim().startsWith("|") || 0 !== oX.length);) oX.push(RX[fX].trim()), fX++;
        0 === oX.length && (oX.push(RX[fX].trim()), fX++), CX.push({
          kind: "paragraph",
          text: oX.join(" ")
        })
      }
      return CX
    }

    function PX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const CX = hX(XX);
      let fX = "";
      const aX = [],
        nX = [],
        AX = new Map;
      for (const LX of CX) {
        if ("heading" === LX.kind) {
          var oX;
          const XX = (null !== (oX = AX.get(LX.anchor)) && void 0 !== oX ? oX : 0) + 1;
          AX.set(LX.anchor, XX), XX > 1 && (LX.anchor = `${LX.anchor}-${XX}`)
        }
        if ("heading" === LX.kind && 1 === LX.level && !fX) {
          fX = LX.text;
          continue
        }
        if ("heading" === LX.kind && LX.level <= RX) {
          nX.push({
            heading: LX,
            blocks: []
          });
          continue
        }
        const XX = nX.at(-1);
        XX ? XX.blocks.push(LX) : aX.push(LX)
      }
      const iX = XX => {
        for (;
          "rule" === (null === (RX = XX.at(-1)) || void 0 === RX ? void 0 : RX.kind);) {
          var RX;
          XX.pop()
        }
      };
      iX(aX);
      for (const LX of nX) iX(LX.blocks);
      return {
        title: fX,
        intro: aX,
        sections: nX
      }
    }

    function GX(XX) {
      return [{
        heading: null,
        blocks: XX.intro
      }, ...XX.sections.map((XX => ({
        heading: XX.heading,
        blocks: XX.blocks
      })))]
    }

    function NX(XX) {
      return XX.flatMap((XX => "code" === XX.kind ? [XX] : "quote" === XX.kind ? NX(XX.blocks) : []))
    }

    function eX(XX) {
      switch (XX.kind) {
        case "heading":
        case "paragraph":
          return XX.text;
        case "code":
          return XX.code;
        case "table":
          return [XX.header, ...XX.rows].map((XX => XX.join(" "))).join(" ");
        case "list": {
          const RX = XX => XX.map((XX => `${XX.text} ${RX(XX.children)}`)).join(" ");
          return RX(XX.items)
        }
        case "quote":
          return XX.blocks.map(eX).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7419: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => dX,
      e: () => AX,
      h: () => oX
    });
    CX(7413);
    var fX = CX(58),
      aX = CX(5492),
      nX = CX(1373);
    const AX = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function oX(XX, RX) {
      return XX === RX ? XX : `${XX} (${RX})`
    }

    function iX(XX) {
      const RX = [];
      let CX = 0;
      for (const fX of XX.matchAll(AX)) {
        fX.index > CX && RX.push(XX.slice(CX, fX.index));
        const [, aX, AX, iX, LX, cX, dX] = fX;
        void 0 !== aX ? RX.push(oX(aX, AX)) : void 0 !== iX || void 0 !== LX ? RX.push((0, nX.jsx)("strong", {
          children: null !== iX && void 0 !== iX ? iX : LX
        }, fX.index)) : void 0 !== cX ? RX.push((0, nX.jsx)("em", {
          children: cX
        }, fX.index)) : RX.push((0, nX.jsx)("code", {
          children: dX
        }, fX.index)), CX = fX.index + fX[0].length
      }
      return CX < XX.length && RX.push(XX.slice(CX)), RX
    }

    function LX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const fX = XX.map(((XX, RX) => (0, nX.jsxs)("li", {
        children: [iX(XX.text), XX.children.length > 0 && LX(XX.children, !1)]
      }, RX)));
      return RX ? (0, nX.jsx)("ol", {
        start: CX,
        children: fX
      }) : (0, nX.jsx)("ul", {
        children: fX
      })
    }

    function cX(XX, RX) {
      switch (XX.kind) {
        case "heading":
          return XX.level <= 2 ? (0, nX.jsx)("h3", {
            children: iX(XX.text)
          }, RX) : (0, nX.jsx)("h4", {
            children: iX(XX.text)
          }, RX);
        case "paragraph":
          return (0, nX.jsx)("p", {
            children: iX(XX.text)
          }, RX);
        case "list":
          return (0, nX.jsx)(fX.Fragment, {
            children: LX(XX.items, XX.ordered)
          }, RX);
        case "quote":
          return (0, nX.jsx)("blockquote", {
            children: XX.blocks.map(((XX, RX) => cX(XX, RX)))
          }, RX);
        case "code":
          return (0, nX.jsx)("pre", {
            children: (0, nX.jsx)("code", {
              children: XX.code
            })
          }, RX);
        case "table":
          return (0, nX.jsxs)("table", {
            children: [(0, nX.jsx)("thead", {
              children: (0, nX.jsx)("tr", {
                children: XX.header.map(((XX, RX) => (0, nX.jsx)("th", {
                  children: iX(XX)
                }, RX)))
              })
            }), (0, nX.jsx)("tbody", {
              children: XX.rows.map(((XX, RX) => (0, nX.jsx)("tr", {
                children: XX.map(((XX, RX) => (0, nX.jsx)("td", {
                  children: iX(XX)
                }, RX)))
              }, RX)))
            })]
          }, RX);
        case "rule":
          return (0, nX.jsx)("hr", {}, RX)
      }
    }

    function dX(XX) {
      let {
        markdown: RX
      } = XX, CX = 0;
      return (0, nX.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, aX.A)(RX).map(((XX, RX) => {
          if ("list" !== XX.kind || !XX.ordered) return CX = 0, cX(XX, RX);
          const aX = CX + 1;
          return CX += XX.items.length, (0, nX.jsx)(fX.Fragment, {
            children: LX(XX.items, !0, aX)
          }, RX)
        }))
      })
    }
  },
  7409: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => QX,
      g: () => TX,
      f: () => jX,
      i: () => GX
    });
    var fX = CX(1298),
      aX = CX(7379),
      nX = CX(5605);
    const AX = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function oX(XX) {
      return (0, nX.f)(XX, AX, (RX => !/^my/i.test(RX[0]) || !/follow $/i.test(XX.slice(0, RX.index)))).length > 0
    }
    const iX = /\byou(?:r|'re|'ll)?\b/i,
      LX = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      cX = 2;

    function dX(XX) {
      return function(XX) {
        const RX = [];
        let CX = !1;
        for (const fX of XX.split("\n")) {
          if (/^\s*(```|~~~)/.test(fX)) {
            CX = !CX;
            continue
          }
          if (CX || /^\s*>/.test(fX)) continue;
          const XX = fX.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          RX.push(...(0, aX.o)(XX))
        }
        return RX
      }(XX).filter((XX => oX(XX) || LX.test(XX) && !iX.test(XX)))
    }
    const hX = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      PX = [{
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

    function GX(XX) {
      const RX = PX.findIndex((RX => RX.name === XX));
      return -1 === RX ? PX.length : RX
    }
    const NX = 2500,
      eX = 12e4;
    class bX extends Error {
      constructor(XX) {
        super(`Studio AI chat ${XX}`), this.reason = XX
      }
    }

    function QX(XX, RX) {
      const CX = new AbortController,
        fX = () => {
          CX.abort()
        },
        aX = setTimeout(fX, XX);
      return null !== RX && void 0 !== RX && RX.aborted && fX(), null === RX || void 0 === RX || RX.addEventListener("abort", fX, {
        once: !0
      }), {
        signal: CX.signal,
        clear: () => {
          clearTimeout(aX), null === RX || void 0 === RX || RX.removeEventListener("abort", fX)
        }
      }
    }

    function TX(XX, RX, CX) {
      return new Promise(((aX, nX) => {
        const AX = new AbortController,
          oX = () => {
            AX.abort(), nX((0, fX.h)(CX))
          };
        if (null !== CX && void 0 !== CX && CX.aborted) return void oX();
        null === CX || void 0 === CX || CX.addEventListener("abort", oX, {
          once: !0
        });
        const iX = PX.map((() => !1));
        let LX = null;
        const cX = PX.map((() => !1)),
          dX = PX.map((() => !1));
        PX.forEach(((fX, hX) => {
          const GX = QX(eX, AX.signal);
          SX(fX, [{
            role: "user",
            content: XX
          }], GX.signal).then((XX => {
            AX.signal.aborted || ("busy" === XX || "failed" === XX ? (cX[hX] = "busy" === XX, dX[hX] = !0) : null !== XX && (null === LX || hX < LX.rank) && (LX = {
              rank: hX,
              answer: {
                text: XX.text,
                model: fX.name
              }
            }, RX(LX.answer)))
          }), (XX => {
            AX.signal.aborted || (dX[hX] = !0, console.warn(`Studio AI: ${fX.name} couldn't be reached`, XX))
          })).finally((() => {
            GX.clear(), iX[hX] = !0, AX.signal.aborted || (() => {
              var XX, RX;
              const fX = null !== (XX = null === (RX = LX) || void 0 === RX ? void 0 : RX.rank) && void 0 !== XX ? XX : PX.length;
              iX.slice(0, fX).includes(!1) || (null === CX || void 0 === CX || CX.removeEventListener("abort", oX), AX.abort(), null !== LX ? aX({
                ...LX.answer,
                isFinal: !dX.slice(0, LX.rank).includes(!0)
              }) : nX(new bX(cX.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((XX => {
            console.error("Studio AI: showing an answer failed", XX)
          }))
        }))
      }))
    }

    function uX(XX) {
      var RX, CX;
      return "length" === (null === XX || void 0 === XX || null === (RX = XX.choices) || void 0 === RX || null === (CX = RX[0]) || void 0 === CX ? void 0 : CX.finish_reason)
    }
    async function jX(XX, RX, CX) {
      const fX = PX.find((RX => RX.name === XX));
      if (void 0 === fX) return "failed";
      const aX = QX(eX, CX);
      try {
        const XX = await SX(fX, RX, aX.signal);
        return null !== XX && "object" === typeof XX ? XX.isCutOff ? (console.warn(`Studio AI: ${fX.name}'s answer was cut off at the token limit`), null) : {
          text: XX.text
        } : XX
      } finally {
        aX.clear()
      }
    }
    async function SX(XX, RX, CX) {
      const fX = await fetch(hX, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: XX.name,
          messages: RX,
          max_tokens: NX,
          temperature: XX.temperature,
          reasoning_effort: XX.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: CX
      });
      if (429 === fX.status) return "busy";
      if (!fX.ok) return console.warn(`Studio AI: ${XX.name} answered ${fX.status}`), "failed";
      const aX = await fX.json().catch((() => null)),
        nX = function(XX) {
          var RX, CX, fX;
          const aX = null === XX || void 0 === XX || null === (RX = XX.choices) || void 0 === RX || null === (CX = RX[0]) || void 0 === CX || null === (fX = CX.message) || void 0 === fX ? void 0 : fX.content;
          if ("string" !== typeof aX) return null;
          const nX = aX.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === nX ? null : nX
        }(aX);
      return null !== nX && function(XX) {
        const RX = dX(XX);
        return RX.length >= cX || RX.some((XX => oX(XX)))
      }(nX) ? (console.warn(`Studio AI: ${XX.name} thought out loud instead of answering`), "failed") : null === nX ? null : {
        text: nX,
        isCutOff: uX(aX)
      }
    }
  },
  7379: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => eX,
      E: () => TX,
      H: () => jX,
      J: () => QX,
      K: () => dX,
      N: () => LX,
      P: () => PX,
      e: () => GX,
      i: () => oX,
      l: () => AX,
      m: () => NX,
      n: () => hX,
      o: () => cX,
      p: () => nX,
      t: () => aX,
      v: () => uX,
      z: () => SX
    });
    var fX = CX(5605);
    const aX = 2e3,
      nX = 2e4;

    function AX(XX) {
      return XX.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function oX(XX) {
      return XX.replace(/\$/g, "\\$")
    }
    const iX = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function LX(XX, RX) {
      iX.lastIndex = RX;
      const CX = iX.exec(XX);
      return CX.index + CX[0].length
    }

    function cX(XX) {
      return (0, fX.z)(XX, /\s+/g, (0, fX.r)(".!?")).flatMap((XX => XX.split("\n")))
    }

    function dX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RX;
      const fX = [...XX.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((XX => XX.index)),
        aX = fX.filter((XX => XX < RX)),
        nX = fX.find((XX => XX >= CX));
      return [0 === aX.length ? 0 : aX.at(-1) + 1, void 0 === nX ? XX.length : nX + 1]
    }

    function hX(XX, RX) {
      const CX = XX.charCodeAt(RX - 1);
      return XX.slice(0, RX > 0 && RX < XX.length && CX >= 55296 && CX <= 56319 ? RX - 1 : RX)
    }

    function PX(XX, RX) {
      return `${RX}${XX.replace(/\\/g,"\\\\").split(RX).join(`\\${RX}`)}${RX}`
    }

    function GX(XX) {
      return XX.charAt(0).toUpperCase() + XX.slice(1)
    }

    function NX(XX) {
      return Math.round(XX).toLocaleString("en-US")
    }

    function eX(XX) {
      return XX.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((XX => "" !== XX))
    }
    const bX = 3;

    function QX(XX, RX) {
      return eX(XX).filter((XX => XX.length >= bX && !/\d/.test(XX))).map((XX => `${XX} ${RX}`))
    }

    function TX(XX) {
      return XX.split(/[\s:_]+/).filter((XX => "" !== XX)).map(AX).join("[`:_\\s]+")
    }

    function uX(XX) {
      return eX(XX.split(".").pop())
    }

    function jX(XX) {
      return XX.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function SX(XX) {
      let RX = null;
      return () => {
        const CX = RX ??= XX();
        return CX.catch((() => {
          RX === CX && (RX = null)
        })), CX
      }
    }
  },
  5605: (XX, RX, CX) => {
    function fX(XX) {
      return {
        notAfter: XX
      }
    }
    CX.d(RX, {
      b: () => iX,
      f: () => LX,
      g: () => oX,
      k: () => fX,
      n: () => aX,
      p: () => nX,
      r: () => AX,
      v: () => cX,
      z: () => dX
    });
    const aX = fX("\\w$."),
      nX = fX("\\w.,");

    function AX(XX) {
      return RX => iX(RX, XX)
    }

    function oX(XX) {
      return RX => !XX.test(RX.input.slice(0, RX.index))
    }

    function iX(XX, RX) {
      return XX.index > 0 && new RegExp(`[${RX}]`).test(XX.input[XX.index - 1])
    }

    function LX(XX, RX, CX) {
      return function(XX) {
        return void 0 !== XX && "function" !== typeof XX
      }(CX) ? function(XX, RX, CX) {
        const fX = RX.flags.replace(/[gy]/g, ""),
          aX = new RegExp(`[^${CX}](?:${RX.source})`, `${fX}g`),
          nX = [],
          AX = CX => {
            const fX = CX.index + CX[0].length;
            return ("" === CX[0] ? hX(XX, RX, fX) : fX) - 1
          },
          oX = new RegExp(`(?:${RX.source})`, `${fX}y`).exec(XX);
        if (oX) {
          if (nX.push(oX), !RX.global) return nX;
          aX.lastIndex = AX(oX)
        }
        for (let iX = aX.exec(XX); iX; iX = aX.exec(XX)) {
          const CX = hX(XX, RX, iX.index) - iX.index;
          if (iX[0] = iX[0].slice(CX), iX.index += CX, nX.push(iX), !RX.global) break;
          aX.lastIndex = AX(iX)
        }
        return nX
      }(XX, RX, CX.notAfter) : function(XX, RX, CX) {
        const fX = new RegExp(RX.source, `${RX.flags.replace(/[gy]/g,"")}g`),
          aX = [];
        for (let nX = fX.exec(XX); nX; nX = fX.exec(XX))
          if (!CX || CX(nX)) {
            if (aX.push(nX), !RX.global) break;
            "" === nX[0] && (fX.lastIndex = hX(XX, RX, fX.lastIndex))
          } else fX.lastIndex = hX(XX, RX, nX.index);
        return aX
      }(XX, RX, CX)
    }

    function cX(XX, RX, CX, fX) {
      let aX = "",
        nX = 0;
      for (const AX of LX(XX, RX, CX)) aX += XX.slice(nX, AX.index) + fX(AX), nX = AX.index + AX[0].length;
      return aX + XX.slice(nX)
    }

    function dX(XX, RX, CX) {
      const fX = [];
      let aX = 0;
      for (const nX of LX(XX, RX, CX)) fX.push(XX.slice(aX, nX.index)), aX = nX.index + nX[0].length;
      return [...fX, XX.slice(aX)]
    }

    function hX(XX, RX, CX) {
      var fX;
      return CX + (RX.unicode && (null !== (fX = XX.codePointAt(CX)) && void 0 !== fX ? fX : 0) > 65535 ? 2 : 1)
    }
  },
  7413: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);