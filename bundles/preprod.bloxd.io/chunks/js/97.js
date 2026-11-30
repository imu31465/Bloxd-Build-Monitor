export const id = 97;
export const ids = [97];
export const modules = {
  5872: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => kC,
      D: () => hC,
      e: () => oC,
      g: () => AC,
      k: () => yC,
      l: () => rC,
      n: () => KC,
      r: () => aC,
      v: () => PC,
      y: () => QC
    });
    const oC = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function aC(CC) {
      try {
        return decodeURIComponent(CC.slice(1))
      } catch {
        return CC.slice(1)
      }
    }

    function PC(CC) {
      return CC.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const AC = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${oC.source}`, "g");

    function KC(CC, DC) {
      return 2 === CC.length ? DC.replace(/^ (.*) $/, "$1") : DC
    }

    function LC(CC) {
      return "" === CC.trim()
    }

    function vC(CC) {
      const DC = [];
      for (const lC of CC.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) DC.length > 0 && DC[DC.length - 1].endsWith("\\") ? DC[DC.length - 1] += `|${lC}` : DC.push(lC);
      return DC.map((CC => CC.trim().replaceAll("\\|", "|")))
    }
    const bC = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function cC(CC) {
      const DC = [],
        lC = [{
          indent: -1,
          items: DC
        }];
      let oC = null;
      for (const aC of CC) {
        const CC = aC.match(bC);
        if (!CC) {
          oC && (oC.text += ` ${aC.trim()}`);
          continue
        }
        const DC = CC[1].replace(/\t/g, "  ").length;
        for (; DC <= lC[lC.length - 1].indent;) lC.pop();
        oC = {
          text: CC[3].trim(),
          children: []
        }, lC[lC.length - 1].items.push(oC), lC.push({
          indent: DC,
          items: oC.children
        })
      }
      return DC
    }

    function hC(CC) {
      const DC = CC.replace(/\r\n/g, "\n").split("\n"),
        lC = [];
      let oC = 0;
      for (; oC < DC.length;) {
        const CC = DC[oC];
        if (LC(CC)) {
          oC++;
          continue
        }
        const aC = CC.match(/^\s*```\s*(\w*)\s*$/);
        if (aC) {
          const CC = [];
          for (oC++; oC < DC.length && !/^\s*```\s*$/.test(DC[oC]);) CC.push(DC[oC]), oC++;
          oC++, lC.push({
            kind: "code",
            lang: aC[1] || "text",
            code: CC.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const AC = CC.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (AC) {
          const CC = AC[2].trim();
          lC.push({
            kind: "heading",
            level: AC[1].length,
            text: CC,
            anchor: PC(CC)
          }), oC++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(CC)) {
          lC.push({
            kind: "rule"
          }), oC++;
          continue
        }
        if (CC.trim().startsWith("|") && oC + 1 < DC.length && /^\s*\|[\s:|-]+\|\s*$/.test(DC[oC + 1])) {
          const aC = vC(CC),
            PC = [];
          for (oC += 2; oC < DC.length && DC[oC].trim().startsWith("|");) PC.push(vC(DC[oC])), oC++;
          lC.push({
            kind: "table",
            header: aC,
            rows: PC
          });
          continue
        }
        if (CC.startsWith(">")) {
          const CC = [];
          for (; oC < DC.length && DC[oC].startsWith(">");) CC.push(DC[oC].replace(/^>\s?/, "")), oC++;
          lC.push({
            kind: "quote",
            blocks: hC(CC.join("\n"))
          });
          continue
        }
        if (bC.test(CC)) {
          const aC = [],
            PC = /^\s*\d+\./.test(CC);
          for (; oC < DC.length && !LC(DC[oC]) && (bC.test(DC[oC]) || /^\s+\S/.test(DC[oC]));) aC.push(DC[oC]), oC++;
          lC.push({
            kind: "list",
            ordered: PC,
            items: cC(aC)
          });
          continue
        }
        const KC = [];
        for (; oC < DC.length && !LC(DC[oC]) && !/^\s*```/.test(DC[oC]) && !/^#{1,6}\s/.test(DC[oC]) && !DC[oC].startsWith(">") && !bC.test(DC[oC]) && (!DC[oC].trim().startsWith("|") || 0 !== KC.length);) KC.push(DC[oC].trim()), oC++;
        0 === KC.length && (KC.push(DC[oC].trim()), oC++), lC.push({
          kind: "paragraph",
          text: KC.join(" ")
        })
      }
      return lC
    }

    function kC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const lC = hC(CC);
      let oC = "";
      const aC = [],
        PC = [],
        AC = new Map;
      for (const vC of lC) {
        if ("heading" === vC.kind) {
          var KC;
          const CC = (null !== (KC = AC.get(vC.anchor)) && void 0 !== KC ? KC : 0) + 1;
          AC.set(vC.anchor, CC), CC > 1 && (vC.anchor = `${vC.anchor}-${CC}`)
        }
        if ("heading" === vC.kind && 1 === vC.level && !oC) {
          oC = vC.text;
          continue
        }
        if ("heading" === vC.kind && vC.level <= DC) {
          PC.push({
            heading: vC,
            blocks: []
          });
          continue
        }
        const CC = PC.at(-1);
        CC ? CC.blocks.push(vC) : aC.push(vC)
      }
      const LC = CC => {
        for (;
          "rule" === (null === (DC = CC.at(-1)) || void 0 === DC ? void 0 : DC.kind);) {
          var DC;
          CC.pop()
        }
      };
      LC(aC);
      for (const vC of PC) LC(vC.blocks);
      return {
        title: oC,
        intro: aC,
        sections: PC
      }
    }

    function QC(CC) {
      return [{
        heading: null,
        blocks: CC.intro
      }, ...CC.sections.map((CC => ({
        heading: CC.heading,
        blocks: CC.blocks
      })))]
    }

    function rC(CC) {
      return CC.flatMap((CC => "code" === CC.kind ? [CC] : "quote" === CC.kind ? rC(CC.blocks) : []))
    }

    function yC(CC) {
      switch (CC.kind) {
        case "heading":
        case "paragraph":
          return CC.text;
        case "code":
          return CC.code;
        case "table":
          return [CC.header, ...CC.rows].map((CC => CC.join(" "))).join(" ");
        case "list": {
          const DC = CC => CC.map((CC => `${CC.text} ${DC(CC.children)}`)).join(" ");
          return DC(CC.items)
        }
        case "quote":
          return CC.blocks.map(yC).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7691: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      i: () => AC,
      l: () => KC
    });
    lC(7684);
    var oC = lC(81),
      aC = lC(5872),
      PC = lC(1431);
    const AC = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function KC(CC, DC) {
      return CC === DC ? CC : `${CC} (${DC})`
    }

    function LC(CC) {
      const DC = [];
      let lC = 0;
      for (const oC of CC.matchAll(AC)) {
        oC.index > lC && DC.push(CC.slice(lC, oC.index));
        const [, aC, AC, LC, vC, bC, cC] = oC;
        void 0 !== aC ? DC.push(KC(aC, AC)) : void 0 !== LC || void 0 !== vC ? DC.push((0, PC.jsx)("strong", {
          children: null !== LC && void 0 !== LC ? LC : vC
        }, oC.index)) : void 0 !== bC ? DC.push((0, PC.jsx)("em", {
          children: bC
        }, oC.index)) : DC.push((0, PC.jsx)("code", {
          children: cC
        }, oC.index)), lC = oC.index + oC[0].length
      }
      return lC < CC.length && DC.push(CC.slice(lC)), DC
    }

    function vC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const oC = CC.map(((CC, DC) => (0, PC.jsxs)("li", {
        children: [LC(CC.text), CC.children.length > 0 && vC(CC.children, !1)]
      }, DC)));
      return DC ? (0, PC.jsx)("ol", {
        start: lC,
        children: oC
      }) : (0, PC.jsx)("ul", {
        children: oC
      })
    }

    function bC(CC, DC) {
      switch (CC.kind) {
        case "heading":
          return CC.level <= 2 ? (0, PC.jsx)("h3", {
            children: LC(CC.text)
          }, DC) : (0, PC.jsx)("h4", {
            children: LC(CC.text)
          }, DC);
        case "paragraph":
          return (0, PC.jsx)("p", {
            children: LC(CC.text)
          }, DC);
        case "list":
          return (0, PC.jsx)(oC.Fragment, {
            children: vC(CC.items, CC.ordered)
          }, DC);
        case "quote":
          return (0, PC.jsx)("blockquote", {
            children: CC.blocks.map(((CC, DC) => bC(CC, DC)))
          }, DC);
        case "code":
          return (0, PC.jsx)("pre", {
            children: (0, PC.jsx)("code", {
              children: CC.code
            })
          }, DC);
        case "table":
          return (0, PC.jsxs)("table", {
            children: [(0, PC.jsx)("thead", {
              children: (0, PC.jsx)("tr", {
                children: CC.header.map(((CC, DC) => (0, PC.jsx)("th", {
                  children: LC(CC)
                }, DC)))
              })
            }), (0, PC.jsx)("tbody", {
              children: CC.rows.map(((CC, DC) => (0, PC.jsx)("tr", {
                children: CC.map(((CC, DC) => (0, PC.jsx)("td", {
                  children: LC(CC)
                }, DC)))
              }, DC)))
            })]
          }, DC);
        case "rule":
          return (0, PC.jsx)("hr", {}, DC)
      }
    }

    function cC(CC) {
      let {
        markdown: DC
      } = CC, lC = 0;
      return (0, PC.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, aC.D)(DC).map(((CC, DC) => {
          if ("list" !== CC.kind || !CC.ordered) return lC = 0, bC(CC, DC);
          const aC = lC + 1;
          return lC += CC.items.length, (0, PC.jsx)(oC.Fragment, {
            children: vC(CC.items, !0, aC)
          }, DC)
        }))
      })
    }
  },
  7682: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => XC,
      k: () => RC,
      i: () => xC,
      m: () => QC
    });
    var oC = lC(1331),
      aC = lC(7647),
      PC = lC(6006);
    const AC = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function KC(CC) {
      return (0, PC.e)(CC, AC, (DC => !/^my/i.test(DC[0]) || !/follow $/i.test(CC.slice(0, DC.index)))).length > 0
    }
    const LC = /\byou(?:r|'re|'ll)?\b/i,
      vC = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      bC = 2;

    function cC(CC) {
      return function(CC) {
        const DC = [];
        let lC = !1;
        for (const oC of CC.split("\n")) {
          if (/^\s*(```|~~~)/.test(oC)) {
            lC = !lC;
            continue
          }
          if (lC || /^\s*>/.test(oC)) continue;
          const CC = oC.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          DC.push(...(0, aC.r)(CC))
        }
        return DC
      }(CC).filter((CC => KC(CC) || vC.test(CC) && !LC.test(CC)))
    }
    const hC = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      kC = [{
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

    function QC(CC) {
      const DC = kC.findIndex((DC => DC.name === CC));
      return -1 === DC ? kC.length : DC
    }
    const rC = 2500,
      yC = 12e4;
    class iC extends Error {
      constructor(CC) {
        super(`Studio AI chat ${CC}`), this.reason = CC
      }
    }

    function XC(CC, DC) {
      const lC = new AbortController,
        oC = () => {
          lC.abort()
        },
        aC = setTimeout(oC, CC);
      return null !== DC && void 0 !== DC && DC.aborted && oC(), null === DC || void 0 === DC || DC.addEventListener("abort", oC, {
        once: !0
      }), {
        signal: lC.signal,
        clear: () => {
          clearTimeout(aC), null === DC || void 0 === DC || DC.removeEventListener("abort", oC)
        }
      }
    }

    function RC(CC, DC, lC) {
      return new Promise(((aC, PC) => {
        const AC = new AbortController,
          KC = () => {
            AC.abort(), PC((0, oC.i)(lC))
          };
        if (null !== lC && void 0 !== lC && lC.aborted) return void KC();
        null === lC || void 0 === lC || lC.addEventListener("abort", KC, {
          once: !0
        });
        const LC = kC.map((() => !1));
        let vC = null;
        const bC = kC.map((() => !1)),
          cC = kC.map((() => !1));
        kC.forEach(((oC, hC) => {
          const QC = XC(yC, AC.signal);
          nC(oC, [{
            role: "user",
            content: CC
          }], QC.signal).then((CC => {
            AC.signal.aborted || ("busy" === CC || "failed" === CC ? (bC[hC] = "busy" === CC, cC[hC] = !0) : null !== CC && (null === vC || hC < vC.rank) && (vC = {
              rank: hC,
              answer: {
                text: CC.text,
                model: oC.name
              }
            }, DC(vC.answer)))
          }), (CC => {
            AC.signal.aborted || (cC[hC] = !0, console.warn(`Studio AI: ${oC.name} couldn't be reached`, CC))
          })).finally((() => {
            QC.clear(), LC[hC] = !0, AC.signal.aborted || (() => {
              var CC, DC;
              const oC = null !== (CC = null === (DC = vC) || void 0 === DC ? void 0 : DC.rank) && void 0 !== CC ? CC : kC.length;
              LC.slice(0, oC).includes(!1) || (null === lC || void 0 === lC || lC.removeEventListener("abort", KC), AC.abort(), null !== vC ? aC({
                ...vC.answer,
                isFinal: !cC.slice(0, vC.rank).includes(!0)
              }) : PC(new iC(bC.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((CC => {
            console.error("Studio AI: showing an answer failed", CC)
          }))
        }))
      }))
    }

    function EC(CC) {
      var DC, lC;
      return "length" === (null === CC || void 0 === CC || null === (DC = CC.choices) || void 0 === DC || null === (lC = DC[0]) || void 0 === lC ? void 0 : lC.finish_reason)
    }
    async function xC(CC, DC, lC) {
      const oC = kC.find((DC => DC.name === CC));
      if (void 0 === oC) return "failed";
      const aC = XC(yC, lC);
      try {
        const CC = await nC(oC, DC, aC.signal);
        return null !== CC && "object" === typeof CC ? CC.isCutOff ? (console.warn(`Studio AI: ${oC.name}'s answer was cut off at the token limit`), null) : {
          text: CC.text
        } : CC
      } finally {
        aC.clear()
      }
    }
    async function nC(CC, DC, lC) {
      const oC = await fetch(hC, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: CC.name,
          messages: DC,
          max_tokens: rC,
          temperature: CC.temperature,
          reasoning_effort: CC.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: lC
      });
      if (429 === oC.status) return "busy";
      if (!oC.ok) return console.warn(`Studio AI: ${CC.name} answered ${oC.status}`), "failed";
      const aC = await oC.json().catch((() => null)),
        PC = function(CC) {
          var DC, lC, oC;
          const aC = null === CC || void 0 === CC || null === (DC = CC.choices) || void 0 === DC || null === (lC = DC[0]) || void 0 === lC || null === (oC = lC.message) || void 0 === oC ? void 0 : oC.content;
          if ("string" !== typeof aC) return null;
          const PC = aC.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === PC ? null : PC
        }(aC);
      return null !== PC && function(CC) {
        const DC = cC(CC);
        return DC.length >= bC || DC.some((CC => KC(CC)))
      }(PC) ? (console.warn(`Studio AI: ${CC.name} thought out loud instead of answering`), "failed") : null === PC ? null : {
        text: PC,
        isCutOff: EC(aC)
      }
    }
  },
  7647: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => EC,
      E: () => nC,
      G: () => yC,
      J: () => RC,
      L: () => xC,
      P: () => XC,
      Q: () => cC,
      R: () => vC,
      V: () => kC,
      c: () => QC,
      g: () => KC,
      j: () => AC,
      m: () => rC,
      o: () => hC,
      r: () => bC,
      t: () => PC,
      x: () => aC
    });
    var oC = lC(6006);
    const aC = 2e3,
      PC = 2e4;

    function AC(CC) {
      return CC.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function KC(CC) {
      return CC.replace(/\$/g, "\\$")
    }
    const LC = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function vC(CC, DC) {
      LC.lastIndex = DC;
      const lC = LC.exec(CC);
      return lC.index + lC[0].length
    }

    function bC(CC) {
      return (0, oC.B)(CC, /\s+/g, (0, oC.v)(".!?")).flatMap((CC => CC.split("\n")))
    }

    function cC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC;
      const oC = [...CC.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((CC => CC.index)),
        aC = oC.filter((CC => CC < DC)),
        PC = oC.find((CC => CC >= lC));
      return [0 === aC.length ? 0 : aC.at(-1) + 1, void 0 === PC ? CC.length : PC + 1]
    }

    function hC(CC, DC) {
      const lC = CC.charCodeAt(DC - 1);
      return CC.slice(0, DC > 0 && DC < CC.length && lC >= 55296 && lC <= 56319 ? DC - 1 : DC)
    }

    function kC(CC, DC) {
      return `${DC}${CC.replace(/\\/g,"\\\\").split(DC).join(`\\${DC}`)}${DC}`
    }

    function QC(CC) {
      return CC.charAt(0).toUpperCase() + CC.slice(1)
    }

    function rC(CC) {
      return Math.round(CC).toLocaleString("en-US")
    }

    function yC(CC) {
      return CC.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((CC => "" !== CC))
    }
    const iC = 3;

    function XC(CC, DC) {
      return yC(CC).filter((CC => CC.length >= iC && !/\d/.test(CC))).map((CC => `${CC} ${DC}`))
    }

    function RC(CC) {
      return CC.split(/[\s:_]+/).filter((CC => "" !== CC)).map(AC).join("[`:_\\s]+")
    }

    function EC(CC) {
      return yC(CC.split(".").pop())
    }

    function xC(CC) {
      return CC.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function nC(CC) {
      let DC = null;
      return () => {
        const lC = DC ??= CC();
        return lC.catch((() => {
          DC === lC && (DC = null)
        })), lC
      }
    }
  },
  6006: (CC, DC, lC) => {
    function oC(CC) {
      return {
        notAfter: CC
      }
    }
    lC.d(DC, {
      B: () => cC,
      b: () => LC,
      e: () => vC,
      i: () => KC,
      l: () => oC,
      o: () => aC,
      r: () => PC,
      v: () => AC,
      y: () => bC
    });
    const aC = oC("\\w$."),
      PC = oC("\\w.,");

    function AC(CC) {
      return DC => LC(DC, CC)
    }

    function KC(CC) {
      return DC => !CC.test(DC.input.slice(0, DC.index))
    }

    function LC(CC, DC) {
      return CC.index > 0 && new RegExp(`[${DC}]`).test(CC.input[CC.index - 1])
    }

    function vC(CC, DC, lC) {
      return function(CC) {
        return void 0 !== CC && "function" !== typeof CC
      }(lC) ? function(CC, DC, lC) {
        const oC = DC.flags.replace(/[gy]/g, ""),
          aC = new RegExp(`[^${lC}](?:${DC.source})`, `${oC}g`),
          PC = [],
          AC = lC => {
            const oC = lC.index + lC[0].length;
            return ("" === lC[0] ? hC(CC, DC, oC) : oC) - 1
          },
          KC = new RegExp(`(?:${DC.source})`, `${oC}y`).exec(CC);
        if (KC) {
          if (PC.push(KC), !DC.global) return PC;
          aC.lastIndex = AC(KC)
        }
        for (let LC = aC.exec(CC); LC; LC = aC.exec(CC)) {
          const lC = hC(CC, DC, LC.index) - LC.index;
          if (LC[0] = LC[0].slice(lC), LC.index += lC, PC.push(LC), !DC.global) break;
          aC.lastIndex = AC(LC)
        }
        return PC
      }(CC, DC, lC.notAfter) : function(CC, DC, lC) {
        const oC = new RegExp(DC.source, `${DC.flags.replace(/[gy]/g,"")}g`),
          aC = [];
        for (let PC = oC.exec(CC); PC; PC = oC.exec(CC))
          if (!lC || lC(PC)) {
            if (aC.push(PC), !DC.global) break;
            "" === PC[0] && (oC.lastIndex = hC(CC, DC, oC.lastIndex))
          } else oC.lastIndex = hC(CC, DC, PC.index);
        return aC
      }(CC, DC, lC)
    }

    function bC(CC, DC, lC, oC) {
      let aC = "",
        PC = 0;
      for (const AC of vC(CC, DC, lC)) aC += CC.slice(PC, AC.index) + oC(AC), PC = AC.index + AC[0].length;
      return aC + CC.slice(PC)
    }

    function cC(CC, DC, lC) {
      const oC = [];
      let aC = 0;
      for (const PC of vC(CC, DC, lC)) oC.push(CC.slice(aC, PC.index)), aC = PC.index + PC[0].length;
      return [...oC, CC.slice(aC)]
    }

    function hC(CC, DC, lC) {
      var oC;
      return lC + (DC.unicode && (null !== (oC = CC.codePointAt(lC)) && void 0 !== oC ? oC : 0) > 65535 ? 2 : 1)
    }
  },
  7684: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);