export const id = 97;
export const ids = [97];
export const modules = {
  5867: (ss, Qs, fs) => {
    fs.d(Qs, {
      D: () => as,
      e: () => Ts,
      i: () => Ks,
      m: () => Ms,
      p: () => As,
      r: () => ls,
      v: () => ws,
      w: () => Ds,
      x: () => Os,
      z: () => Bs
    });
    const Ts = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function ws(ss) {
      try {
        return decodeURIComponent(ss.slice(1))
      } catch {
        return ss.slice(1)
      }
    }

    function Ds(ss) {
      return ss.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const Ks = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Ts.source}`, "g");

    function ls(ss, Qs) {
      return 2 === ss.length ? Qs.replace(/^ (.*) $/, "$1") : Qs
    }

    function Fs(ss) {
      return "" === ss.trim()
    }

    function vs(ss) {
      const Qs = [];
      for (const fs of ss.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Qs.length > 0 && Qs[Qs.length - 1].endsWith("\\") ? Qs[Qs.length - 1] += `|${fs}` : Qs.push(fs);
      return Qs.map((ss => ss.trim().replaceAll("\\|", "|")))
    }
    const Us = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function Hs(ss) {
      const Qs = [],
        fs = [{
          indent: -1,
          items: Qs
        }];
      let Ts = null;
      for (const ws of ss) {
        const ss = ws.match(Us);
        if (!ss) {
          Ts && (Ts.text += ` ${ws.trim()}`);
          continue
        }
        const Qs = ss[1].replace(/\t/g, "  ").length;
        for (; Qs <= fs[fs.length - 1].indent;) fs.pop();
        Ts = {
          text: ss[3].trim(),
          children: []
        }, fs[fs.length - 1].items.push(Ts), fs.push({
          indent: Qs,
          items: Ts.children
        })
      }
      return Qs
    }

    function as(ss) {
      const Qs = ss.replace(/\r\n/g, "\n").split("\n"),
        fs = [];
      let Ts = 0;
      for (; Ts < Qs.length;) {
        const ss = Qs[Ts];
        if (Fs(ss)) {
          Ts++;
          continue
        }
        const ws = ss.match(/^\s*```\s*(\w*)\s*$/);
        if (ws) {
          const ss = [];
          for (Ts++; Ts < Qs.length && !/^\s*```\s*$/.test(Qs[Ts]);) ss.push(Qs[Ts]), Ts++;
          Ts++, fs.push({
            kind: "code",
            lang: ws[1] || "text",
            code: ss.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const Ks = ss.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (Ks) {
          const ss = Ks[2].trim();
          fs.push({
            kind: "heading",
            level: Ks[1].length,
            text: ss,
            anchor: Ds(ss)
          }), Ts++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(ss)) {
          fs.push({
            kind: "rule"
          }), Ts++;
          continue
        }
        if (ss.trim().startsWith("|") && Ts + 1 < Qs.length && /^\s*\|[\s:|-]+\|\s*$/.test(Qs[Ts + 1])) {
          const ws = vs(ss),
            Ds = [];
          for (Ts += 2; Ts < Qs.length && Qs[Ts].trim().startsWith("|");) Ds.push(vs(Qs[Ts])), Ts++;
          fs.push({
            kind: "table",
            header: ws,
            rows: Ds
          });
          continue
        }
        if (ss.startsWith(">")) {
          const ss = [];
          for (; Ts < Qs.length && Qs[Ts].startsWith(">");) ss.push(Qs[Ts].replace(/^>\s?/, "")), Ts++;
          fs.push({
            kind: "quote",
            blocks: as(ss.join("\n"))
          });
          continue
        }
        if (Us.test(ss)) {
          const ws = [],
            Ds = /^\s*\d+\./.test(ss);
          for (; Ts < Qs.length && !Fs(Qs[Ts]) && (Us.test(Qs[Ts]) || /^\s+\S/.test(Qs[Ts]));) ws.push(Qs[Ts]), Ts++;
          fs.push({
            kind: "list",
            ordered: Ds,
            items: Hs(ws)
          });
          continue
        }
        const ls = [];
        for (; Ts < Qs.length && !Fs(Qs[Ts]) && !/^\s*```/.test(Qs[Ts]) && !/^#{1,6}\s/.test(Qs[Ts]) && !Qs[Ts].startsWith(">") && !Us.test(Qs[Ts]) && (!Qs[Ts].trim().startsWith("|") || 0 !== ls.length);) ls.push(Qs[Ts].trim()), Ts++;
        0 === ls.length && (ls.push(Qs[Ts].trim()), Ts++), fs.push({
          kind: "paragraph",
          text: ls.join(" ")
        })
      }
      return fs
    }

    function Bs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const fs = as(ss);
      let Ts = "";
      const ws = [],
        Ds = [],
        Ks = new Map;
      for (const vs of fs) {
        if ("heading" === vs.kind) {
          var ls;
          const ss = (null !== (ls = Ks.get(vs.anchor)) && void 0 !== ls ? ls : 0) + 1;
          Ks.set(vs.anchor, ss), ss > 1 && (vs.anchor = `${vs.anchor}-${ss}`)
        }
        if ("heading" === vs.kind && 1 === vs.level && !Ts) {
          Ts = vs.text;
          continue
        }
        if ("heading" === vs.kind && vs.level <= Qs) {
          Ds.push({
            heading: vs,
            blocks: []
          });
          continue
        }
        const ss = Ds.at(-1);
        ss ? ss.blocks.push(vs) : ws.push(vs)
      }
      const Fs = ss => {
        for (;
          "rule" === (null === (Qs = ss.at(-1)) || void 0 === Qs ? void 0 : Qs.kind);) {
          var Qs;
          ss.pop()
        }
      };
      Fs(ws);
      for (const vs of Ds) Fs(vs.blocks);
      return {
        title: Ts,
        intro: ws,
        sections: Ds
      }
    }

    function Os(ss) {
      return [{
        heading: null,
        blocks: ss.intro
      }, ...ss.sections.map((ss => ({
        heading: ss.heading,
        blocks: ss.blocks
      })))]
    }

    function As(ss) {
      return ss.flatMap((ss => "code" === ss.kind ? [ss] : "quote" === ss.kind ? As(ss.blocks) : []))
    }

    function Ms(ss) {
      switch (ss.kind) {
        case "heading":
        case "paragraph":
          return ss.text;
        case "code":
          return ss.code;
        case "table":
          return [ss.header, ...ss.rows].map((ss => ss.join(" "))).join(" ");
        case "list": {
          const Qs = ss => ss.map((ss => `${ss.text} ${Qs(ss.children)}`)).join(" ");
          return Qs(ss.items)
        }
        case "quote":
          return ss.blocks.map(Ms).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7640: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Hs,
      d: () => Ks,
      e: () => ls
    });
    fs(7637);
    var Ts = fs(53),
      ws = fs(5867),
      Ds = fs(1357);
    const Ks = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function ls(ss, Qs) {
      return ss === Qs ? ss : `${ss} (${Qs})`
    }

    function Fs(ss) {
      const Qs = [];
      let fs = 0;
      for (const Ts of ss.matchAll(Ks)) {
        Ts.index > fs && Qs.push(ss.slice(fs, Ts.index));
        const [, ws, Ks, Fs, vs, Us, Hs] = Ts;
        void 0 !== ws ? Qs.push(ls(ws, Ks)) : void 0 !== Fs || void 0 !== vs ? Qs.push((0, Ds.jsx)("strong", {
          children: null !== Fs && void 0 !== Fs ? Fs : vs
        }, Ts.index)) : void 0 !== Us ? Qs.push((0, Ds.jsx)("em", {
          children: Us
        }, Ts.index)) : Qs.push((0, Ds.jsx)("code", {
          children: Hs
        }, Ts.index)), fs = Ts.index + Ts[0].length
      }
      return fs < ss.length && Qs.push(ss.slice(fs)), Qs
    }

    function vs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const Ts = ss.map(((ss, Qs) => (0, Ds.jsxs)("li", {
        children: [Fs(ss.text), ss.children.length > 0 && vs(ss.children, !1)]
      }, Qs)));
      return Qs ? (0, Ds.jsx)("ol", {
        start: fs,
        children: Ts
      }) : (0, Ds.jsx)("ul", {
        children: Ts
      })
    }

    function Us(ss, Qs) {
      switch (ss.kind) {
        case "heading":
          return ss.level <= 2 ? (0, Ds.jsx)("h3", {
            children: Fs(ss.text)
          }, Qs) : (0, Ds.jsx)("h4", {
            children: Fs(ss.text)
          }, Qs);
        case "paragraph":
          return (0, Ds.jsx)("p", {
            children: Fs(ss.text)
          }, Qs);
        case "list":
          return (0, Ds.jsx)(Ts.Fragment, {
            children: vs(ss.items, ss.ordered)
          }, Qs);
        case "quote":
          return (0, Ds.jsx)("blockquote", {
            children: ss.blocks.map(((ss, Qs) => Us(ss, Qs)))
          }, Qs);
        case "code":
          return (0, Ds.jsx)("pre", {
            children: (0, Ds.jsx)("code", {
              children: ss.code
            })
          }, Qs);
        case "table":
          return (0, Ds.jsxs)("table", {
            children: [(0, Ds.jsx)("thead", {
              children: (0, Ds.jsx)("tr", {
                children: ss.header.map(((ss, Qs) => (0, Ds.jsx)("th", {
                  children: Fs(ss)
                }, Qs)))
              })
            }), (0, Ds.jsx)("tbody", {
              children: ss.rows.map(((ss, Qs) => (0, Ds.jsx)("tr", {
                children: ss.map(((ss, Qs) => (0, Ds.jsx)("td", {
                  children: Fs(ss)
                }, Qs)))
              }, Qs)))
            })]
          }, Qs);
        case "rule":
          return (0, Ds.jsx)("hr", {}, Qs)
      }
    }

    function Hs(ss) {
      let {
        markdown: Qs
      } = ss, fs = 0;
      return (0, Ds.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, ws.D)(Qs).map(((ss, Qs) => {
          if ("list" !== ss.kind || !ss.ordered) return fs = 0, Us(ss, Qs);
          const ws = fs + 1;
          return fs += ss.items.length, (0, Ds.jsx)(Ts.Fragment, {
            children: vs(ss.items, !0, ws)
          }, Qs)
        }))
      })
    }
  },
  7631: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => es,
      f: () => ns,
      e: () => cs,
      h: () => Os
    });
    var Ts = fs(1284),
      ws = fs(7591),
      Ds = fs(6004);
    const Ks = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function ls(ss) {
      return (0, Ds.f)(ss, Ks, (Qs => !/^my/i.test(Qs[0]) || !/follow $/i.test(ss.slice(0, Qs.index)))).length > 0
    }
    const Fs = /\byou(?:r|'re|'ll)?\b/i,
      vs = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      Us = 2;

    function Hs(ss) {
      return function(ss) {
        const Qs = [];
        let fs = !1;
        for (const Ts of ss.split("\n")) {
          if (/^\s*(```|~~~)/.test(Ts)) {
            fs = !fs;
            continue
          }
          if (fs || /^\s*>/.test(Ts)) continue;
          const ss = Ts.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          Qs.push(...(0, ws.r)(ss))
        }
        return Qs
      }(ss).filter((ss => ls(ss) || vs.test(ss) && !Fs.test(ss)))
    }
    const as = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      Bs = [{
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

    function Os(ss) {
      const Qs = Bs.findIndex((Qs => Qs.name === ss));
      return -1 === Qs ? Bs.length : Qs
    }
    const As = 2500,
      Ms = 12e4;
    class ys extends Error {
      constructor(ss) {
        super(`Studio AI chat ${ss}`), this.reason = ss
      }
    }

    function es(ss, Qs) {
      const fs = new AbortController,
        Ts = () => {
          fs.abort()
        },
        ws = setTimeout(Ts, ss);
      return null !== Qs && void 0 !== Qs && Qs.aborted && Ts(), null === Qs || void 0 === Qs || Qs.addEventListener("abort", Ts, {
        once: !0
      }), {
        signal: fs.signal,
        clear: () => {
          clearTimeout(ws), null === Qs || void 0 === Qs || Qs.removeEventListener("abort", Ts)
        }
      }
    }

    function ns(ss, Qs, fs) {
      return new Promise(((ws, Ds) => {
        const Ks = new AbortController,
          ls = () => {
            Ks.abort(), Ds((0, Ts.d)(fs))
          };
        if (null !== fs && void 0 !== fs && fs.aborted) return void ls();
        null === fs || void 0 === fs || fs.addEventListener("abort", ls, {
          once: !0
        });
        const Fs = Bs.map((() => !1));
        let vs = null;
        const Us = Bs.map((() => !1)),
          Hs = Bs.map((() => !1));
        Bs.forEach(((Ts, as) => {
          const Os = es(Ms, Ks.signal);
          Gs(Ts, [{
            role: "user",
            content: ss
          }], Os.signal).then((ss => {
            Ks.signal.aborted || ("busy" === ss || "failed" === ss ? (Us[as] = "busy" === ss, Hs[as] = !0) : null !== ss && (null === vs || as < vs.rank) && (vs = {
              rank: as,
              answer: {
                text: ss.text,
                model: Ts.name
              }
            }, Qs(vs.answer)))
          }), (ss => {
            Ks.signal.aborted || (Hs[as] = !0, console.warn(`Studio AI: ${Ts.name} couldn't be reached`, ss))
          })).finally((() => {
            Os.clear(), Fs[as] = !0, Ks.signal.aborted || (() => {
              var ss, Qs;
              const Ts = null !== (ss = null === (Qs = vs) || void 0 === Qs ? void 0 : Qs.rank) && void 0 !== ss ? ss : Bs.length;
              Fs.slice(0, Ts).includes(!1) || (null === fs || void 0 === fs || fs.removeEventListener("abort", ls), Ks.abort(), null !== vs ? ws({
                ...vs.answer,
                isFinal: !Hs.slice(0, vs.rank).includes(!0)
              }) : Ds(new ys(Us.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((ss => {
            console.error("Studio AI: showing an answer failed", ss)
          }))
        }))
      }))
    }

    function Ns(ss) {
      var Qs, fs;
      return "length" === (null === ss || void 0 === ss || null === (Qs = ss.choices) || void 0 === Qs || null === (fs = Qs[0]) || void 0 === fs ? void 0 : fs.finish_reason)
    }
    async function cs(ss, Qs, fs) {
      const Ts = Bs.find((Qs => Qs.name === ss));
      if (void 0 === Ts) return "failed";
      const ws = es(Ms, fs);
      try {
        const ss = await Gs(Ts, Qs, ws.signal);
        return null !== ss && "object" === typeof ss ? ss.isCutOff ? (console.warn(`Studio AI: ${Ts.name}'s answer was cut off at the token limit`), null) : {
          text: ss.text
        } : ss
      } finally {
        ws.clear()
      }
    }
    async function Gs(ss, Qs, fs) {
      const Ts = await fetch(as, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: ss.name,
          messages: Qs,
          max_tokens: As,
          temperature: ss.temperature,
          reasoning_effort: ss.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: fs
      });
      if (429 === Ts.status) return "busy";
      if (!Ts.ok) return console.warn(`Studio AI: ${ss.name} answered ${Ts.status}`), "failed";
      const ws = await Ts.json().catch((() => null)),
        Ds = function(ss) {
          var Qs, fs, Ts;
          const ws = null === ss || void 0 === ss || null === (Qs = ss.choices) || void 0 === Qs || null === (fs = Qs[0]) || void 0 === fs || null === (Ts = fs.message) || void 0 === Ts ? void 0 : Ts.content;
          if ("string" !== typeof ws) return null;
          const Ds = ws.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === Ds ? null : Ds
        }(ws);
      return null !== Ds && function(ss) {
        const Qs = Hs(ss);
        return Qs.length >= Us || Qs.some((ss => ls(ss)))
      }(Ds) ? (console.warn(`Studio AI: ${ss.name} thought out loud instead of answering`), "failed") : null === Ds ? null : {
        text: Ds,
        isCutOff: Ns(ws)
      }
    }
  },
  7591: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => Gs,
      E: () => Ms,
      I: () => ns,
      K: () => cs,
      O: () => es,
      Q: () => Hs,
      U: () => vs,
      W: () => Bs,
      c: () => Os,
      e: () => ls,
      i: () => Ks,
      m: () => As,
      p: () => as,
      r: () => Us,
      t: () => Ds,
      v: () => ws,
      x: () => Ns
    });
    var Ts = fs(6004);
    const ws = 2e3,
      Ds = 2e4;

    function Ks(ss) {
      return ss.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function ls(ss) {
      return ss.replace(/\$/g, "\\$")
    }
    const Fs = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function vs(ss, Qs) {
      Fs.lastIndex = Qs;
      const fs = Fs.exec(ss);
      return fs.index + fs[0].length
    }

    function Us(ss) {
      return (0, Ts.v)(ss, /\s+/g, (0, Ts.s)(".!?")).flatMap((ss => ss.split("\n")))
    }

    function Hs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs;
      const Ts = [...ss.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ss => ss.index)),
        ws = Ts.filter((ss => ss < Qs)),
        Ds = Ts.find((ss => ss >= fs));
      return [0 === ws.length ? 0 : ws.at(-1) + 1, void 0 === Ds ? ss.length : Ds + 1]
    }

    function as(ss, Qs) {
      const fs = ss.charCodeAt(Qs - 1);
      return ss.slice(0, Qs > 0 && Qs < ss.length && fs >= 55296 && fs <= 56319 ? Qs - 1 : Qs)
    }

    function Bs(ss, Qs) {
      return `${Qs}${ss.replace(/\\/g,"\\\\").split(Qs).join(`\\${Qs}`)}${Qs}`
    }

    function Os(ss) {
      return ss.charAt(0).toUpperCase() + ss.slice(1)
    }

    function As(ss) {
      return Math.round(ss).toLocaleString("en-US")
    }

    function Ms(ss) {
      return ss.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ss => "" !== ss))
    }
    const ys = 3;

    function es(ss, Qs) {
      return Ms(ss).filter((ss => ss.length >= ys && !/\d/.test(ss))).map((ss => `${ss} ${Qs}`))
    }

    function ns(ss) {
      return ss.split(/[\s:_]+/).filter((ss => "" !== ss)).map(Ks).join("[`:_\\s]+")
    }

    function Ns(ss) {
      return Ms(ss.split(".").pop())
    }

    function cs(ss) {
      return ss.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function Gs(ss) {
      let Qs = null;
      return () => {
        const fs = Qs ??= ss();
        return fs.catch((() => {
          Qs === fs && (Qs = null)
        })), fs
      }
    }
  },
  6004: (ss, Qs, fs) => {
    function Ts(ss) {
      return {
        notAfter: ss
      }
    }
    fs.d(Qs, {
      e: () => Fs,
      f: () => vs,
      h: () => ls,
      l: () => Ts,
      n: () => ws,
      q: () => Ds,
      s: () => Ks,
      t: () => Us,
      v: () => Hs
    });
    const ws = Ts("\\w$."),
      Ds = Ts("\\w.,");

    function Ks(ss) {
      return Qs => Fs(Qs, ss)
    }

    function ls(ss) {
      return Qs => !ss.test(Qs.input.slice(0, Qs.index))
    }

    function Fs(ss, Qs) {
      return ss.index > 0 && new RegExp(`[${Qs}]`).test(ss.input[ss.index - 1])
    }

    function vs(ss, Qs, fs) {
      return function(ss) {
        return void 0 !== ss && "function" !== typeof ss
      }(fs) ? function(ss, Qs, fs) {
        const Ts = Qs.flags.replace(/[gy]/g, ""),
          ws = new RegExp(`[^${fs}](?:${Qs.source})`, `${Ts}g`),
          Ds = [],
          Ks = fs => {
            const Ts = fs.index + fs[0].length;
            return ("" === fs[0] ? as(ss, Qs, Ts) : Ts) - 1
          },
          ls = new RegExp(`(?:${Qs.source})`, `${Ts}y`).exec(ss);
        if (ls) {
          if (Ds.push(ls), !Qs.global) return Ds;
          ws.lastIndex = Ks(ls)
        }
        for (let Fs = ws.exec(ss); Fs; Fs = ws.exec(ss)) {
          const fs = as(ss, Qs, Fs.index) - Fs.index;
          if (Fs[0] = Fs[0].slice(fs), Fs.index += fs, Ds.push(Fs), !Qs.global) break;
          ws.lastIndex = Ks(Fs)
        }
        return Ds
      }(ss, Qs, fs.notAfter) : function(ss, Qs, fs) {
        const Ts = new RegExp(Qs.source, `${Qs.flags.replace(/[gy]/g,"")}g`),
          ws = [];
        for (let Ds = Ts.exec(ss); Ds; Ds = Ts.exec(ss))
          if (!fs || fs(Ds)) {
            if (ws.push(Ds), !Qs.global) break;
            "" === Ds[0] && (Ts.lastIndex = as(ss, Qs, Ts.lastIndex))
          } else Ts.lastIndex = as(ss, Qs, Ds.index);
        return ws
      }(ss, Qs, fs)
    }

    function Us(ss, Qs, fs, Ts) {
      let ws = "",
        Ds = 0;
      for (const Ks of vs(ss, Qs, fs)) ws += ss.slice(Ds, Ks.index) + Ts(Ks), Ds = Ks.index + Ks[0].length;
      return ws + ss.slice(Ds)
    }

    function Hs(ss, Qs, fs) {
      const Ts = [];
      let ws = 0;
      for (const Ds of vs(ss, Qs, fs)) Ts.push(ss.slice(ws, Ds.index)), ws = Ds.index + Ds[0].length;
      return [...Ts, ss.slice(ws)]
    }

    function as(ss, Qs, fs) {
      var Ts;
      return fs + (Qs.unicode && (null !== (Ts = ss.codePointAt(fs)) && void 0 !== Ts ? Ts : 0) > 65535 ? 2 : 1)
    }
  },
  7637: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);