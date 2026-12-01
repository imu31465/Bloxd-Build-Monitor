export const id = 97;
export const ids = [97];
export const modules = {
  5901: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      g: () => cx,
      h: () => Nx,
      k: () => jx,
      l: () => Jx,
      o: () => Kx,
      s: () => hx,
      t: () => Ix,
      u: () => Xx,
      w: () => ix
    });
    const rx = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;

    function Kx(xx) {
      try {
        return decodeURIComponent(xx.slice(1))
      } catch {
        return xx.slice(1)
      }
    }

    function hx(xx) {
      return xx.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
    }
    const cx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${rx.source}`, "g");

    function Jx(xx, Hx) {
      return 2 === xx.length ? Hx.replace(/^ (.*) $/, "$1") : Hx
    }

    function tx(xx) {
      return "" === xx.trim()
    }

    function Sx(xx) {
      const Hx = [];
      for (const Ox of xx.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Hx.length > 0 && Hx[Hx.length - 1].endsWith("\\") ? Hx[Hx.length - 1] += `|${Ox}` : Hx.push(Ox);
      return Hx.map((xx => xx.trim().replaceAll("\\|", "|")))
    }
    const Dx = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;

    function ox(xx) {
      const Hx = [],
        Ox = [{
          indent: -1,
          items: Hx
        }];
      let rx = null;
      for (const Kx of xx) {
        const xx = Kx.match(Dx);
        if (!xx) {
          rx && (rx.text += ` ${Kx.trim()}`);
          continue
        }
        const Hx = xx[1].replace(/\t/g, "  ").length;
        for (; Hx <= Ox[Ox.length - 1].indent;) Ox.pop();
        rx = {
          text: xx[3].trim(),
          children: []
        }, Ox[Ox.length - 1].items.push(rx), Ox.push({
          indent: Hx,
          items: rx.children
        })
      }
      return Hx
    }

    function ix(xx) {
      const Hx = xx.replace(/\r\n/g, "\n").split("\n"),
        Ox = [];
      let rx = 0;
      for (; rx < Hx.length;) {
        const xx = Hx[rx];
        if (tx(xx)) {
          rx++;
          continue
        }
        const Kx = xx.match(/^\s*```\s*(\w*)\s*$/);
        if (Kx) {
          const xx = [];
          for (rx++; rx < Hx.length && !/^\s*```\s*$/.test(Hx[rx]);) xx.push(Hx[rx]), rx++;
          rx++, Ox.push({
            kind: "code",
            lang: Kx[1] || "text",
            code: xx.join("\n").replace(/\s+$/, "")
          });
          continue
        }
        const cx = xx.match(/^(#{1,6})\s+(.+?)\s*#*$/);
        if (cx) {
          const xx = cx[2].trim();
          Ox.push({
            kind: "heading",
            level: cx[1].length,
            text: xx,
            anchor: hx(xx)
          }), rx++;
          continue
        }
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(xx)) {
          Ox.push({
            kind: "rule"
          }), rx++;
          continue
        }
        if (xx.trim().startsWith("|") && rx + 1 < Hx.length && /^\s*\|[\s:|-]+\|\s*$/.test(Hx[rx + 1])) {
          const Kx = Sx(xx),
            hx = [];
          for (rx += 2; rx < Hx.length && Hx[rx].trim().startsWith("|");) hx.push(Sx(Hx[rx])), rx++;
          Ox.push({
            kind: "table",
            header: Kx,
            rows: hx
          });
          continue
        }
        if (xx.startsWith(">")) {
          const xx = [];
          for (; rx < Hx.length && Hx[rx].startsWith(">");) xx.push(Hx[rx].replace(/^>\s?/, "")), rx++;
          Ox.push({
            kind: "quote",
            blocks: ix(xx.join("\n"))
          });
          continue
        }
        if (Dx.test(xx)) {
          const Kx = [],
            hx = /^\s*\d+\./.test(xx);
          for (; rx < Hx.length && !tx(Hx[rx]) && (Dx.test(Hx[rx]) || /^\s+\S/.test(Hx[rx]));) Kx.push(Hx[rx]), rx++;
          Ox.push({
            kind: "list",
            ordered: hx,
            items: ox(Kx)
          });
          continue
        }
        const Jx = [];
        for (; rx < Hx.length && !tx(Hx[rx]) && !/^\s*```/.test(Hx[rx]) && !/^#{1,6}\s/.test(Hx[rx]) && !Hx[rx].startsWith(">") && !Dx.test(Hx[rx]) && (!Hx[rx].trim().startsWith("|") || 0 !== Jx.length);) Jx.push(Hx[rx].trim()), rx++;
        0 === Jx.length && (Jx.push(Hx[rx].trim()), rx++), Ox.push({
          kind: "paragraph",
          text: Jx.join(" ")
        })
      }
      return Ox
    }

    function Xx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Ox = ix(xx);
      let rx = "";
      const Kx = [],
        hx = [],
        cx = new Map;
      for (const Sx of Ox) {
        if ("heading" === Sx.kind) {
          var Jx;
          const xx = (null !== (Jx = cx.get(Sx.anchor)) && void 0 !== Jx ? Jx : 0) + 1;
          cx.set(Sx.anchor, xx), xx > 1 && (Sx.anchor = `${Sx.anchor}-${xx}`)
        }
        if ("heading" === Sx.kind && 1 === Sx.level && !rx) {
          rx = Sx.text;
          continue
        }
        if ("heading" === Sx.kind && Sx.level <= Hx) {
          hx.push({
            heading: Sx,
            blocks: []
          });
          continue
        }
        const xx = hx.at(-1);
        xx ? xx.blocks.push(Sx) : Kx.push(Sx)
      }
      const tx = xx => {
        for (;
          "rule" === (null === (Hx = xx.at(-1)) || void 0 === Hx ? void 0 : Hx.kind);) {
          var Hx;
          xx.pop()
        }
      };
      tx(Kx);
      for (const Sx of hx) tx(Sx.blocks);
      return {
        title: rx,
        intro: Kx,
        sections: hx
      }
    }

    function Ix(xx) {
      return [{
        heading: null,
        blocks: xx.intro
      }, ...xx.sections.map((xx => ({
        heading: xx.heading,
        blocks: xx.blocks
      })))]
    }

    function jx(xx) {
      return xx.flatMap((xx => "code" === xx.kind ? [xx] : "quote" === xx.kind ? jx(xx.blocks) : []))
    }

    function Nx(xx) {
      switch (xx.kind) {
        case "heading":
        case "paragraph":
          return xx.text;
        case "code":
          return xx.code;
        case "table":
          return [xx.header, ...xx.rows].map((xx => xx.join(" "))).join(" ");
        case "list": {
          const Hx = xx => xx.map((xx => `${xx.text} ${Hx(xx.children)}`)).join(" ");
          return Hx(xx.items)
        }
        case "quote":
          return xx.blocks.map(Nx).join(" ");
        case "rule":
          return ""
      }
    }
  },
  7804: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox,
      e: () => cx,
      i: () => Jx
    });
    Ox(7799);
    var rx = Ox(64),
      Kx = Ox(5901),
      hx = Ox(1484);
    const cx = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;

    function Jx(xx, Hx) {
      return xx === Hx ? xx : `${xx} (${Hx})`
    }

    function tx(xx) {
      const Hx = [];
      let Ox = 0;
      for (const rx of xx.matchAll(cx)) {
        rx.index > Ox && Hx.push(xx.slice(Ox, rx.index));
        const [, Kx, cx, tx, Sx, Dx, ox] = rx;
        void 0 !== Kx ? Hx.push(Jx(Kx, cx)) : void 0 !== tx || void 0 !== Sx ? Hx.push((0, hx.jsx)("strong", {
          children: null !== tx && void 0 !== tx ? tx : Sx
        }, rx.index)) : void 0 !== Dx ? Hx.push((0, hx.jsx)("em", {
          children: Dx
        }, rx.index)) : Hx.push((0, hx.jsx)("code", {
          children: ox
        }, rx.index)), Ox = rx.index + rx[0].length
      }
      return Ox < xx.length && Hx.push(xx.slice(Ox)), Hx
    }

    function Sx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      const rx = xx.map(((xx, Hx) => (0, hx.jsxs)("li", {
        children: [tx(xx.text), xx.children.length > 0 && Sx(xx.children, !1)]
      }, Hx)));
      return Hx ? (0, hx.jsx)("ol", {
        start: Ox,
        children: rx
      }) : (0, hx.jsx)("ul", {
        children: rx
      })
    }

    function Dx(xx, Hx) {
      switch (xx.kind) {
        case "heading":
          return xx.level <= 2 ? (0, hx.jsx)("h3", {
            children: tx(xx.text)
          }, Hx) : (0, hx.jsx)("h4", {
            children: tx(xx.text)
          }, Hx);
        case "paragraph":
          return (0, hx.jsx)("p", {
            children: tx(xx.text)
          }, Hx);
        case "list":
          return (0, hx.jsx)(rx.Fragment, {
            children: Sx(xx.items, xx.ordered)
          }, Hx);
        case "quote":
          return (0, hx.jsx)("blockquote", {
            children: xx.blocks.map(((xx, Hx) => Dx(xx, Hx)))
          }, Hx);
        case "code":
          return (0, hx.jsx)("pre", {
            children: (0, hx.jsx)("code", {
              children: xx.code
            })
          }, Hx);
        case "table":
          return (0, hx.jsxs)("table", {
            children: [(0, hx.jsx)("thead", {
              children: (0, hx.jsx)("tr", {
                children: xx.header.map(((xx, Hx) => (0, hx.jsx)("th", {
                  children: tx(xx)
                }, Hx)))
              })
            }), (0, hx.jsx)("tbody", {
              children: xx.rows.map(((xx, Hx) => (0, hx.jsx)("tr", {
                children: xx.map(((xx, Hx) => (0, hx.jsx)("td", {
                  children: tx(xx)
                }, Hx)))
              }, Hx)))
            })]
          }, Hx);
        case "rule":
          return (0, hx.jsx)("hr", {}, Hx)
      }
    }

    function ox(xx) {
      let {
        markdown: Hx
      } = xx, Ox = 0;
      return (0, hx.jsx)("div", {
        className: "StudioAiAnswerText",
        children: (0, Kx.w)(Hx).map(((xx, Hx) => {
          if ("list" !== xx.kind || !xx.ordered) return Ox = 0, Dx(xx, Hx);
          const Kx = Ox + 1;
          return Ox += xx.items.length, (0, hx.jsx)(rx.Fragment, {
            children: Sx(xx.items, !0, Kx)
          }, Hx)
        }))
      })
    }
  },
  7790: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => fx,
      f: () => Tx,
      e: () => Px,
      h: () => Ix
    });
    var rx = Ox(1379),
      Kx = Ox(7754),
      hx = Ox(6041);
    const cx = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;

    function Jx(xx) {
      return (0, hx.g)(xx, cx, (Hx => !/^my/i.test(Hx[0]) || !/follow $/i.test(xx.slice(0, Hx.index)))).length > 0
    }
    const tx = /\byou(?:r|'re|'ll)?\b/i,
      Sx = /^(?:[-*]\s+|\d+\.\s+)?(actually,|wait[,.!]|hmm\b|let me (think|re-?read|re-?check|reconsider)\b|let's (assume|think|re-?read|reconsider|go with)\b|i will\b|i'll (suggest|go with|pick)\b|i need to\b|i should\b|i don't have\b|since i (can|cannot|can't|don't)\b|okay,? so\b)/i,
      Dx = 2;

    function ox(xx) {
      return function(xx) {
        const Hx = [];
        let Ox = !1;
        for (const rx of xx.split("\n")) {
          if (/^\s*(```|~~~)/.test(rx)) {
            Ox = !Ox;
            continue
          }
          if (Ox || /^\s*>/.test(rx)) continue;
          const xx = rx.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
          Hx.push(...(0, Kx.m)(xx))
        }
        return Hx
      }(xx).filter((xx => Jx(xx) || Sx.test(xx) && !tx.test(xx)))
    }
    const ix = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      Xx = [{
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

    function Ix(xx) {
      const Hx = Xx.findIndex((Hx => Hx.name === xx));
      return -1 === Hx ? Xx.length : Hx
    }
    const jx = 2500,
      Nx = 12e4;
    class Ax extends Error {
      constructor(xx) {
        super(`Studio AI chat ${xx}`), this.reason = xx
      }
    }

    function fx(xx, Hx) {
      const Ox = new AbortController,
        rx = () => {
          Ox.abort()
        },
        Kx = setTimeout(rx, xx);
      return null !== Hx && void 0 !== Hx && Hx.aborted && rx(), null === Hx || void 0 === Hx || Hx.addEventListener("abort", rx, {
        once: !0
      }), {
        signal: Ox.signal,
        clear: () => {
          clearTimeout(Kx), null === Hx || void 0 === Hx || Hx.removeEventListener("abort", rx)
        }
      }
    }

    function Tx(xx, Hx, Ox) {
      return new Promise(((Kx, hx) => {
        const cx = new AbortController,
          Jx = () => {
            cx.abort(), hx((0, rx.g)(Ox))
          };
        if (null !== Ox && void 0 !== Ox && Ox.aborted) return void Jx();
        null === Ox || void 0 === Ox || Ox.addEventListener("abort", Jx, {
          once: !0
        });
        const tx = Xx.map((() => !1));
        let Sx = null;
        const Dx = Xx.map((() => !1)),
          ox = Xx.map((() => !1));
        Xx.forEach(((rx, ix) => {
          const Ix = fx(Nx, cx.signal);
          zx(rx, [{
            role: "user",
            content: xx
          }], Ix.signal).then((xx => {
            cx.signal.aborted || ("busy" === xx || "failed" === xx ? (Dx[ix] = "busy" === xx, ox[ix] = !0) : null !== xx && (null === Sx || ix < Sx.rank) && (Sx = {
              rank: ix,
              answer: {
                text: xx.text,
                model: rx.name
              }
            }, Hx(Sx.answer)))
          }), (xx => {
            cx.signal.aborted || (ox[ix] = !0, console.warn(`Studio AI: ${rx.name} couldn't be reached`, xx))
          })).finally((() => {
            Ix.clear(), tx[ix] = !0, cx.signal.aborted || (() => {
              var xx, Hx;
              const rx = null !== (xx = null === (Hx = Sx) || void 0 === Hx ? void 0 : Hx.rank) && void 0 !== xx ? xx : Xx.length;
              tx.slice(0, rx).includes(!1) || (null === Ox || void 0 === Ox || Ox.removeEventListener("abort", Jx), cx.abort(), null !== Sx ? Kx({
                ...Sx.answer,
                isFinal: !ox.slice(0, Sx.rank).includes(!0)
              }) : hx(new Ax(Dx.includes(!0) ? "busy" : "failed")))
            })()
          })).catch((xx => {
            console.error("Studio AI: showing an answer failed", xx)
          }))
        }))
      }))
    }

    function ax(xx) {
      var Hx, Ox;
      return "length" === (null === xx || void 0 === xx || null === (Hx = xx.choices) || void 0 === Hx || null === (Ox = Hx[0]) || void 0 === Ox ? void 0 : Ox.finish_reason)
    }
    async function Px(xx, Hx, Ox) {
      const rx = Xx.find((Hx => Hx.name === xx));
      if (void 0 === rx) return "failed";
      const Kx = fx(Nx, Ox);
      try {
        const xx = await zx(rx, Hx, Kx.signal);
        return null !== xx && "object" === typeof xx ? xx.isCutOff ? (console.warn(`Studio AI: ${rx.name}'s answer was cut off at the token limit`), null) : {
          text: xx.text
        } : xx
      } finally {
        Kx.clear()
      }
    }
    async function zx(xx, Hx, Ox) {
      const rx = await fetch(ix, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: xx.name,
          messages: Hx,
          max_tokens: jx,
          temperature: xx.temperature,
          reasoning_effort: xx.reasoningEffort
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: Ox
      });
      if (429 === rx.status) return "busy";
      if (!rx.ok) return console.warn(`Studio AI: ${xx.name} answered ${rx.status}`), "failed";
      const Kx = await rx.json().catch((() => null)),
        hx = function(xx) {
          var Hx, Ox, rx;
          const Kx = null === xx || void 0 === xx || null === (Hx = xx.choices) || void 0 === Hx || null === (Ox = Hx[0]) || void 0 === Ox || null === (rx = Ox.message) || void 0 === rx ? void 0 : rx.content;
          if ("string" !== typeof Kx) return null;
          const hx = Kx.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
          return "" === hx ? null : hx
        }(Kx);
      return null !== hx && function(xx) {
        const Hx = ox(xx);
        return Hx.length >= Dx || Hx.some((xx => Jx(xx)))
      }(hx) ? (console.warn(`Studio AI: ${xx.name} thought out loud instead of answering`), "failed") : null === hx ? null : {
        text: hx,
        isCutOff: ax(Kx)
      }
    }
  },
  7754: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => zx,
      E: () => Nx,
      G: () => Tx,
      I: () => Px,
      L: () => fx,
      O: () => ox,
      S: () => Sx,
      V: () => Xx,
      b: () => Ix,
      d: () => Jx,
      h: () => cx,
      i: () => jx,
      l: () => ix,
      m: () => Dx,
      q: () => hx,
      t: () => Kx,
      x: () => ax
    });
    var rx = Ox(6041);
    const Kx = 2e3,
      hx = 2e4;

    function cx(xx) {
      return xx.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    }

    function Jx(xx) {
      return xx.replace(/\$/g, "\\$")
    }
    const tx = /[.!?](?=\s|\*|_|$)|\n|$/g;

    function Sx(xx, Hx) {
      tx.lastIndex = Hx;
      const Ox = tx.exec(xx);
      return Ox.index + Ox[0].length
    }

    function Dx(xx) {
      return (0, rx.v)(xx, /\s+/g, (0, rx.q)(".!?")).flatMap((xx => xx.split("\n")))
    }

    function ox(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx;
      const rx = [...xx.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((xx => xx.index)),
        Kx = rx.filter((xx => xx < Hx)),
        hx = rx.find((xx => xx >= Ox));
      return [0 === Kx.length ? 0 : Kx.at(-1) + 1, void 0 === hx ? xx.length : hx + 1]
    }

    function ix(xx, Hx) {
      const Ox = xx.charCodeAt(Hx - 1);
      return xx.slice(0, Hx > 0 && Hx < xx.length && Ox >= 55296 && Ox <= 56319 ? Hx - 1 : Hx)
    }

    function Xx(xx, Hx) {
      return `${Hx}${xx.replace(/\\/g,"\\\\").split(Hx).join(`\\${Hx}`)}${Hx}`
    }

    function Ix(xx) {
      return xx.charAt(0).toUpperCase() + xx.slice(1)
    }

    function jx(xx) {
      return Math.round(xx).toLocaleString("en-US")
    }

    function Nx(xx) {
      return xx.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((xx => "" !== xx))
    }
    const Ax = 3;

    function fx(xx, Hx) {
      return Nx(xx).filter((xx => xx.length >= Ax && !/\d/.test(xx))).map((xx => `${xx} ${Hx}`))
    }

    function Tx(xx) {
      return xx.split(/[\s:_]+/).filter((xx => "" !== xx)).map(cx).join("[`:_\\s]+")
    }

    function ax(xx) {
      return Nx(xx.split(".").pop())
    }

    function Px(xx) {
      return xx.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function zx(xx) {
      let Hx = null;
      return () => {
        const Ox = Hx ??= xx();
        return Ox.catch((() => {
          Hx === Ox && (Hx = null)
        })), Ox
      }
    }
  },
  6041: (xx, Hx, Ox) => {
    function rx(xx) {
      return {
        notAfter: xx
      }
    }
    Ox.d(Hx, {
      e: () => tx,
      g: () => Sx,
      h: () => Jx,
      l: () => rx,
      m: () => Kx,
      n: () => hx,
      q: () => cx,
      u: () => Dx,
      v: () => ox
    });
    const Kx = rx("\\w$."),
      hx = rx("\\w.,");

    function cx(xx) {
      return Hx => tx(Hx, xx)
    }

    function Jx(xx) {
      return Hx => !xx.test(Hx.input.slice(0, Hx.index))
    }

    function tx(xx, Hx) {
      return xx.index > 0 && new RegExp(`[${Hx}]`).test(xx.input[xx.index - 1])
    }

    function Sx(xx, Hx, Ox) {
      return function(xx) {
        return void 0 !== xx && "function" !== typeof xx
      }(Ox) ? function(xx, Hx, Ox) {
        const rx = Hx.flags.replace(/[gy]/g, ""),
          Kx = new RegExp(`[^${Ox}](?:${Hx.source})`, `${rx}g`),
          hx = [],
          cx = Ox => {
            const rx = Ox.index + Ox[0].length;
            return ("" === Ox[0] ? ix(xx, Hx, rx) : rx) - 1
          },
          Jx = new RegExp(`(?:${Hx.source})`, `${rx}y`).exec(xx);
        if (Jx) {
          if (hx.push(Jx), !Hx.global) return hx;
          Kx.lastIndex = cx(Jx)
        }
        for (let tx = Kx.exec(xx); tx; tx = Kx.exec(xx)) {
          const Ox = ix(xx, Hx, tx.index) - tx.index;
          if (tx[0] = tx[0].slice(Ox), tx.index += Ox, hx.push(tx), !Hx.global) break;
          Kx.lastIndex = cx(tx)
        }
        return hx
      }(xx, Hx, Ox.notAfter) : function(xx, Hx, Ox) {
        const rx = new RegExp(Hx.source, `${Hx.flags.replace(/[gy]/g,"")}g`),
          Kx = [];
        for (let hx = rx.exec(xx); hx; hx = rx.exec(xx))
          if (!Ox || Ox(hx)) {
            if (Kx.push(hx), !Hx.global) break;
            "" === hx[0] && (rx.lastIndex = ix(xx, Hx, rx.lastIndex))
          } else rx.lastIndex = ix(xx, Hx, hx.index);
        return Kx
      }(xx, Hx, Ox)
    }

    function Dx(xx, Hx, Ox, rx) {
      let Kx = "",
        hx = 0;
      for (const cx of Sx(xx, Hx, Ox)) Kx += xx.slice(hx, cx.index) + rx(cx), hx = cx.index + cx[0].length;
      return Kx + xx.slice(hx)
    }

    function ox(xx, Hx, Ox) {
      const rx = [];
      let Kx = 0;
      for (const hx of Sx(xx, Hx, Ox)) rx.push(xx.slice(Kx, hx.index)), Kx = hx.index + hx[0].length;
      return [...rx, xx.slice(Kx)]
    }

    function ix(xx, Hx, Ox) {
      var rx;
      return Ox + (Hx.unicode && (null !== (rx = xx.codePointAt(Ox)) && void 0 !== rx ? rx : 0) > 65535 ? 2 : 1)
    }
  },
  7799: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);