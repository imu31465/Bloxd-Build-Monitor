export const id = 96;
export const ids = [96];
export const modules = {
  5546: (tt, jt, bt) => {
    bt.d(jt, {
      D: () => pt,
      e: () => dt,
      h: () => Wt,
      j: () => ot,
      k: () => nt,
      o: () => Dt,
      r: () => qt,
      s: () => Kt,
      v: () => Tt,
      z: () => It
    });
    const dt = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function qt(tt) {
      try {
        return decodeURIComponent(tt.slice(1))
      } catch {
        return tt.slice(1)
      }
    }

    function Kt(tt) {
      return tt.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const Wt = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${dt.source}`, "g");

    function Dt(tt, jt) {
      return 2 === tt.length ? jt.replace(/^ (.*) $/, "$1") : jt
    }

    function Qt(tt) {
      return "" === tt.trim()
    }

    function Ct(tt) {
      const jt = [];
      for (const bt of tt.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) jt.length > 0 && jt[jt.length - 1].endsWith("\\") ? jt[jt.length - 1] += `|${bt}` : jt.push(bt);
      return jt.map((tt => tt.trim().replaceAll("\\|", "|")))
    }
    const Jt = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function Vt(tt) {
      const jt = [],
        bt = [{
          indent: -1,
          items: jt
        }];
      let dt = null;
      for (const qt of tt) {
        const tt = qt.match(Jt);
        if (!tt) {
          dt && (dt.text += ` ${qt.trim()}`);
          continue
        }
        const jt = tt[1].replace(/\t/g, "  ").length;
        for (; jt <= bt[bt.length - 1].indent;) bt.pop();
        dt = {
          text: tt[3].trim(),
          children: []
        }, bt[bt.length - 1].items.push(dt), bt.push({
          indent: jt,
          items: dt.children
        })
      }
      return jt
    }

    function pt(tt) {
      const jt = tt.replace(/\r\n/g, "\n").split("\n"),
        bt = [];
      let dt = 0;
      for (; dt < jt.length;) {
        const tt = jt[dt];
        if (Qt(tt)) {
          dt++;
          continue
        }
        const qt = tt.match(/^\s*```\s*(\w*)\s*$/);
        if (qt) {
          const tt = [];
          for (dt++; dt < jt.length && !/^\s*```\s*$/.test(jt[dt]);) tt.push(jt[dt]), dt++;
          dt++, bt.push({
            kind: "code",
            lang: qt[1] || "text",
            code: tt.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const Wt = tt.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (Wt) {
          const tt = Wt[2].trim();
          bt.push({
            kind: "heading",
            level: Wt[1].length,
            text: tt,
            anchor: Kt(tt)
          }), dt++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(tt)) {
          bt.push({
            kind: "rule"
          }), dt++;
          continue
        }
        if (tt.trim().startsWith("|") && dt + 1 < jt.length && /^\s*\|[\s:|-]+\|\s*$/.test(jt[dt + 1])) {
          const qt = Ct(tt),
            Kt = [];
          for (dt += 2; dt < jt.length && jt[dt].trim().startsWith("|");) Kt.push(Ct(jt[dt])), dt++;
          bt.push({
            kind: "table",
            header: qt,
            rows: Kt
          });
          continue
        }
        if (tt.startsWith(">")) {
          const tt = [];
          for (; dt < jt.length && jt[dt].startsWith(">");) tt.push(jt[dt].replace(/^>\s?/, "")), dt++;
          bt.push({
            kind: "quote",
            blocks: pt(tt.join("\n"))
          });
          continue
        }
        if (Jt.test(tt)) {
          const qt = [],
            Kt = /^\s*\d+\./.test(tt);
          for (; dt < jt.length && !Qt(jt[dt]) && (Jt.test(jt[dt]) || /^\s+\S/.test(jt[dt]));) qt.push(jt[dt]), dt++;
          bt.push({
            kind: "list",
            ordered: Kt,
            items: Vt(qt)
          });
          continue
        }
        const Dt = [];
        for (; dt < jt.length && !Qt(jt[dt]) && !/^\s*```/.test(jt[dt]) && !/^#{1,6}\s/.test(jt[dt]) && !jt[dt].startsWith(">") && !Jt.test(jt[dt]) && (!jt[dt].trim().startsWith("|") || 0 !== Dt.length);) Dt.push(jt[dt].trim()), dt++;
        0 === Dt.length && (Dt.push(jt[dt].trim()), dt++), bt.push({
          kind: "paragraph",
          text: Dt.join(" ")
        })
      }
      return bt
    }

    function It(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const bt = pt(tt);
      let dt = "";
      const qt = [],
        Kt = [],
        Wt = new Map;
      for (const Ct of bt) {
        if ("heading" === Ct.kind) {
          var Dt;
          const tt = (null !== (Dt = Wt.get(Ct.anchor)) && void 0 !== Dt ? Dt : 0) + 1;
          Wt.set(Ct.anchor, tt), tt > 1 && (Ct.anchor = `${Ct.anchor}-${tt}`)
        }
        if ("heading" === Ct.kind && 1 === Ct.level && !dt) {
          dt = Ct.text;
          continue
        }
        if ("heading" === Ct.kind && Ct.level <= jt) {
          Kt.push({
            heading: Ct,
            blocks: []
          });
          continue
        }
        const tt = Kt.at(-1);
        tt ? tt.blocks.push(Ct) : qt.push(Ct)
      }
      const Qt = tt => {
        for (;
          "rule" === (null === (jt = tt.at(-1)) || void 0 === jt ? void 0 : jt.kind);) {
          var jt;
          tt.pop()
        }
      };
      Qt(qt);
      for (const Ct of Kt) Qt(Ct.blocks);
      return {
        title: dt,
        intro: qt,
        sections: Kt
      }
    }

    function Tt(tt) {
      return [{
        heading: null,
        blocks: tt.intro
      }, ...tt.sections.map((tt => ({
        heading: tt.heading,
        blocks: tt.blocks
      })))]
    }

    function nt(tt) {
      return tt.flatMap((tt => "code" === tt.kind ? [tt] : "quote" === tt.kind ? nt(tt.blocks) : []))
    }

    function ot(tt) {
      switch (tt.kind) {
        case "heading":
        case "paragraph":
          return tt.text;
        case "code":
          return tt.code;
        case "table":
          return [tt.header, ...tt.rows].map((tt => tt.join(" "))).join(" ");
        case "list": {
          const jt = tt => tt.map((tt => `${tt.text} ${jt(tt.children)}`)).join(" ");
          return jt(tt.items)
        }
        case "quote":
          return tt.blocks.map(ot).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7433: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Vt,
      f: () => Wt,
      g: () => Dt
    });
    bt(7426);
    var dt = bt(44),
      qt = bt(5546),
      Kt = bt(1317);
    const Wt = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function Dt(tt, jt) {
      return tt === jt ? tt : `${tt} (${jt})`
    }

    function Qt(tt) {
      const jt = [];
      let bt = 0;
      for (const dt of tt.matchAll(Wt)) {
        dt.index > bt && jt.push(tt.slice(bt, dt.index));
        const [, qt, Wt, Qt, Ct, Jt, Vt] = dt;
        void 0 !== qt ? jt.push(Dt(qt, Wt)) : void 0 !== Qt || void 0 !== Ct ? jt.push((0, Kt.jsx)("strong", {
          children: null !== Qt && void 0 !== Qt ? Qt : Ct
        }, dt.index)) : void 0 !== Jt ? jt.push((0, Kt.jsx)("em", {
          children: Jt
        }, dt.index)) : jt.push((0, Kt.jsx)("code", {
          children: Vt
        }, dt.index)), bt = dt.index + dt[0].length
      }
      return bt < tt.length && jt.push(tt.slice(bt)), jt
    }

    function Ct(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const dt = tt.map(((tt, jt) => (0, Kt.jsxs)("li", {
        children: [Qt(tt.text), tt.children.length > 0 && Ct(tt.children, !1)]
      }, jt)));
      return jt ? (0, Kt.jsx)("ol", {
        start: bt,
        children: dt
      }) : (0, Kt.jsx)("ul", {
        children: dt
      })
    }

    function Jt(tt, jt) {
      switch (tt.kind) {
        case "heading":
          return tt.level <= 2 ? (0, Kt.jsx)("h3", {
            children: Qt(tt.text)
          }, jt) : (0, Kt.jsx)("h4", {
            children: Qt(tt.text)
          }, jt);
        case "paragraph":
          return (0, Kt.jsx)("p", {
            children: Qt(tt.text)
          }, jt);
        case "list":
          return (0, Kt.jsx)(dt.Fragment, {
            children: Ct(tt.items, tt.ordered)
          }, jt);
        case "quote":
          return (0, Kt.jsx)("blockquote", {
            children: tt.blocks.map(((tt, jt) => Jt(tt, jt)))
          }, jt);
        case "code":
          return (0, Kt.jsx)("pre", {
            children: (0, Kt.jsx)("code", {
              children: tt.code
            })
          }, jt);
        case "table":
          return (0, Kt.jsxs)("table", {
            children: [(0, Kt.jsx)("thead", {
              children: (0, Kt.jsx)("tr", {
                children: tt.header.map(((tt, jt) => (0, Kt.jsx)("th", {
                  children: Qt(tt)
                }, jt)))
              })
            }), (0, Kt.jsx)("tbody", {
              children: tt.rows.map(((tt, jt) => (0, Kt.jsx)("tr", {
                children: tt.map(((tt, jt) => (0, Kt.jsx)("td", {
                  children: Qt(tt)
                }, jt)))
              }, jt)))
            })]
          }, jt);
        case "rule":
          return (0, Kt.jsx)("hr", {}, jt)
      }
    }

    function Vt(tt) {
      let {
        markdown: jt
      } = tt, bt = 0;
      return (0, Kt.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, qt.D)(jt).map(((tt, jt) => {
          if ("list" !== tt.kind || !tt.ordered) return bt = 0, Jt(tt, jt);
          const qt = bt + 1;
          return bt += tt.items.length, (0, Kt.jsx)(dt.Fragment, {
            children: Ct(tt.items, !0, qt)
          }, jt)
        }))
      })
    }
  },
  7421: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => it,
      i: () => Rt,
      e: () => lt,
      j: () => Tt
    });
    var dt = bt(1226),
      qt = bt(7385),
      Kt = bt(5653);
    const Wt = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function Dt(tt) {
      return (0, Kt.f)(tt, Wt, (jt => !/^my/i.test(jt[0]) || !/follow $/i.test(tt.slice(0, jt.index)))).length > 0
    }
    const Qt = /\byou(?:r|'re|'ll)?\b/i,
      Ct = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      Jt = 2;

    function Vt(tt) {
      return function(tt) {
        const jt = [];
        let bt = !1;
        for (const dt of tt.split("\n")) {
          if (/^\s*(```|~~~)/.test(dt)) {
            bt = !bt;
            continue
          }
          if (bt || /^\s*>/.test(dt)) continue;
          const tt = dt.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          jt.push(...(0, qt.t)(tt))
        }
        return jt
      }(tt).filter((tt => Dt(tt) || Ct.test(tt) && !Qt.test(tt)))
    }
    const pt = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      It = [{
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

    function Tt(tt) {
      const jt = It.findIndex((jt => jt.name === tt));
      return -1 === jt ? It.length : jt
    }
    const nt = 2500,
      ot = 12e4;
    class rt extends Error {
      constructor(tt) {
        super(`Studio AI chat ${tt}`), this.reason = tt
      }
    }

    function it(tt, jt) {
      const bt = new AbortController,
        dt = () => {
          bt.abort()
        },
        qt = setTimeout(dt, tt);
      return null !== jt && void 0 !== jt && jt.aborted && dt(), null === jt || void 0 === jt || jt.addEventListener("abort", dt, {
        once: !0
      }), {
        signal: bt.signal,
        clear: () => {
          clearTimeout(qt), null === jt || void 0 === jt || jt.removeEventListener("abort", dt)
        }
      }
    }

    function Rt(tt, jt, bt) {
      return new Promise(((qt, Kt) => {
        const Wt = new AbortController,
          Dt = () => {
            Wt.abort(), Kt((0, dt.h)(bt))
          };
        if (null !== bt && void 0 !== bt && bt.aborted) return void Dt();
        null === bt || void 0 === bt || bt.addEventListener("abort", Dt, {
          once: !0
        });
        const Qt = It.map((() => !1));
        let Ct = null;
        const Jt = It.map((() => !1)),
          Vt = It.map((() => !1));
        It.forEach(((dt, pt) => {
          const Tt = it(ot, Wt.signal);
          Bt(dt, [{
            role: "user",
            content: tt
          }], Tt.signal).then((tt => {
            Wt.signal.aborted || ("busy" === tt || "failed" === tt ? (Jt[pt] = "busy" === tt, Vt[pt] = !0) : null !== tt && (null === Ct || pt < Ct.rank) && (Ct = {
              rank: pt,
              answer: {
                text: tt.text,
                model: dt.name
              }
            }, jt(Ct.answer)))
          }), (tt => {
            Wt.signal.aborted || (Vt[pt] = !0, console.warn(`Studio AI: ${dt.name} couldn't be reached`, tt))
          })).finally((() => {
            Tt.clear(), Qt[pt] = !0, Wt.signal.aborted || (() => {
              var tt, jt;
              const dt = null !== (tt = null === (jt = Ct) || void 0 === jt ? void 0 : jt.rank) && void 0 !== tt ? tt : It.length;
              Qt.slice(0, dt).includes(!1) || (null === bt || void 0 === bt || bt.removeEventListener("abort", Dt), Wt.abort(), null !== Ct ? qt({
                ...Ct.answer,
                isFinal: !Vt.slice(0, Ct.rank).includes(!0)
              }) : Kt(new rt(Jt.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((tt => {
            console.error("Studio AI: showing an answer failed", tt)
          }))
        }))
      }))
    }

    function zt(tt) {
      var jt, bt;
      return "length" === (null === tt || void 0 === tt || null === (jt = tt.choices) || void 0 === jt || null === (bt = jt[0]) || void 0 === bt ? void 0 : bt.finish_reason)
    }
    async function lt(tt, jt, bt) {
      const dt = It.find((jt => jt.name === tt));
      if (void 0 === dt) return "failed";
      const qt = it(ot, bt);
      try {
        const tt = await Bt(dt, jt, qt.signal);
        return null !== tt && "object" === typeof tt ? tt.isCutOff ? (console.warn(`Studio AI: ${dt.name}'s answer was cut off at the token limit`), null) : {
          text: tt.text
        } : tt
      } finally {
        qt.clear()
      }
    }
    async function Bt(tt, jt, bt) {
      const dt = await fetch(pt, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: tt.name,
          messages: jt,
          max_tokens: nt,
          temperature: tt.temperature,
          reasoning_effort: tt.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: bt
      });
      if (429 === dt.status) return "busy";
      if (!dt.ok) return console.warn(`Studio AI: ${tt.name} answered ${dt.status}`), "failed";
      const qt = await dt.json().catch((() => null)),
        Kt = function(tt) {
          var jt, bt, dt;
          const qt = null === tt || void 0 === tt || null === (jt = tt.choices) || void 0 === jt || null === (bt = jt[0]) || void 0 === bt || null === (dt = bt.message) || void 0 === dt ? void 0 : dt.content;
          if ("string" !== typeof qt) return null;
          const Kt = qt.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === Kt ? null : Kt
        }(qt);
      return null !== Kt && function(tt) {
        const jt = Vt(tt);
        return jt.length >= Jt || jt.some((tt => Dt(tt)))
      }(Kt) ? (console.warn(`Studio AI: ${tt.name} thought out loud instead of answering`), "failed") : null === Kt ? null : {
        text: Kt,
        isCutOff: zt(qt)
      }
    }
  },
  7385: (tt, jt, bt) => {
    bt.d(jt, {
      D: () => Bt,
      F: () => ot,
      I: () => Rt,
      K: () => lt,
      L: () => it,
      P: () => Vt,
      R: () => Ct,
      S: () => It,
      d: () => Tt,
      h: () => Dt,
      j: () => Wt,
      n: () => nt,
      q: () => pt,
      t: () => Jt,
      v: () => Kt,
      y: () => qt,
      z: () => zt
    });
    var dt = bt(5653);
    const qt = 2e3,
      Kt = 2e4;

    function Wt(tt) {
      return tt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Dt(tt) {
      return tt.replace(/\$/g, "\\$")
    }
    const Qt = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Ct(tt, jt) {
      Qt.lastIndex = jt;
      const bt = Qt.exec(tt);
      return bt.index + bt[0].length
    }

    function Jt(tt) {
      return (0, dt.x)(tt, /\s+/g, (0, dt.r)(".!?")).flatMap((tt => tt.split("\n")))
    }

    function Vt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt;
      const dt = [...tt.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((tt => tt.index)),
        qt = dt.filter((tt => tt < jt)),
        Kt = dt.find((tt => tt >= bt));
      return [0 === qt.length ? 0 : qt.at(-1) + 1, void 0 === Kt ? tt.length : Kt + 1]
    }

    function pt(tt, jt) {
      const bt = tt.charCodeAt(jt - 1);
      return tt.slice(0, jt > 0 && jt < tt.length && bt >= 55296 && bt <= 56319 ? jt - 1 : jt)
    }

    function It(tt, jt) {
      return `${jt}${tt.replace(/\\/g,"\\\\").split(jt).join(`\\${jt}`)}${jt}`
    }

    function Tt(tt) {
      return tt.charAt(0).toUpperCase() + tt.slice(1)
    }

    function nt(tt) {
      return Math.round(tt).toLocaleString("en-US")
    }

    function ot(tt) {
      return tt.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((tt => "" !== tt))
    }
    const rt = 3;

    function it(tt, jt) {
      return ot(tt).filter((tt => tt.length >= rt && !/\d/.test(tt))).map((tt => `${tt} ${jt}`))
    }

    function Rt(tt) {
      return tt.split(/[\s:_]+/).filter((tt => "" !== tt)).map(Wt).join("[`:_\\s]+")
    }

    function zt(tt) {
      return ot(tt.split(".").pop())
    }

    function lt(tt) {
      return tt.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Bt(tt) {
      let jt = null;
      return () => {
        const bt = jt ??= tt();
        return bt.catch((() => {
          jt === bt && (jt = null)
        })), bt
      }
    }
  },
  5653: (tt, jt, bt) => {
    function dt(tt) {
      return {
        notAfter: tt
      }
    }
    bt.d(jt, {
      d: () => Qt,
      f: () => Ct,
      i: () => Dt,
      j: () => dt,
      n: () => qt,
      o: () => Kt,
      r: () => Wt,
      t: () => Jt,
      x: () => Vt
    });
    const qt = dt("\\w$."),
      Kt = dt("\\w.,");

    function Wt(tt) {
      return jt => Qt(jt, tt)
    }

    function Dt(tt) {
      return jt => !tt.test(jt.input.slice(0, jt.index))
    }

    function Qt(tt, jt) {
      return tt.index > 0 && new RegExp(`[${jt}]`).test(tt.input[tt.index - 1])
    }

    function Ct(tt, jt, bt) {
      return function(tt) {
        return void 0 !== tt && "function" !== typeof tt
      }(bt) ? function(tt, jt, bt) {
        const dt = jt.flags.replace(/[gy]/g, ""),
          qt = new RegExp(`[^${bt}](?:${jt.source})`, `${dt}g`),
          Kt = [],
          Wt = bt => {
            const dt = bt.index + bt[0].length;
            return ("" === bt[0] ? pt(tt, jt, dt) : dt) - 1
          },
          Dt = new RegExp(`(?:${jt.source})`, `${dt}y`).exec(tt);
        if (Dt) {
          if (Kt.push(Dt), !jt.global) return Kt;
          qt.lastIndex = Wt(Dt)
        }
        for (let Qt = qt.exec(tt); Qt; Qt = qt.exec(tt)) {
          const bt = pt(tt, jt, Qt.index) - Qt.index;
          if (Qt[0] = Qt[0].slice(bt), Qt.index += bt, Kt.push(Qt), !jt.global) break;
          qt.lastIndex = Wt(Qt)
        }
        return Kt
      }(tt, jt, bt.notAfter) : function(tt, jt, bt) {
        const dt = new RegExp(jt.source, `${jt.flags.replace(/[gy]/g,"")}g`),
          qt = [];
        for (let Kt = dt.exec(tt); Kt; Kt = dt.exec(tt))
          if (!bt || bt(Kt)) {
            if (qt.push(Kt), !jt.global) break;
            "" === Kt[0] && (dt.lastIndex = pt(tt, jt, dt.lastIndex))
          } else dt.lastIndex = pt(tt, jt, Kt.index);
        return qt
      }(tt, jt, bt)
    }

    function Jt(tt, jt, bt, dt) {
      let qt = "",
        Kt = 0;
      for (const Wt of Ct(tt, jt, bt)) qt += tt.slice(Kt, Wt.index) + dt(Wt), Kt = Wt.index + Wt[0].length;
      return qt + tt.slice(Kt)
    }

    function Vt(tt, jt, bt) {
      const dt = [];
      let qt = 0;
      for (const Kt of Ct(tt, jt, bt)) dt.push(tt.slice(qt, Kt.index)), qt = Kt.index + Kt[0].length;
      return [...dt, tt.slice(qt)]
    }

    function pt(tt, jt, bt) {
      var dt;
      return bt + (jt.unicode && (null !== (dt = tt.codePointAt(bt)) && void 0 !== dt ? dt : 0) > 65535 ? 2 : 1)
    }
  },
  7426: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);