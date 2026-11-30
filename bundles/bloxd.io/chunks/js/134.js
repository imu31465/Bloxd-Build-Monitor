export const id = 134;
export const ids = [134, 155];
export const modules = {
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
    }
  },
  6175: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      i: () => Ks,
      l: () => Ts,
      m: () => As,
      o: () => Hs,
      r: () => ws,
      u: () => Ds,
      v: () => vs,
      x: () => Us,
      y: () => as
    });
    const Ts = 5;

    function ws(ss) {
      return ss === Ts
    }

    function Ds(ss) {
      return [...ss.features]
    }
    const Ks = 262144,
      ls = 256,
      Fs = 256;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss || Array.isArray(ss)) return "The pack has no files.";
      const Qs = [];
      for (const [fs, Ts] of Object.entries(ss)) {
        if ("string" !== typeof Ts) return `${fs} isn't text.`;
        Qs.push({
          path: fs,
          source: Ts
        })
      }
      return Qs.sort(((ss, Qs) => Hs(ss.path, Qs.path))),
        function(ss) {
          if (0 === ss.length) return "The pack has no .wgsl files.";
          if (ss.length > ls) return `The pack has more than ${ls} .wgsl files.`;
          const Qs = new Set;
          for (const {
              path: fs
            }
            of ss) {
            const ss = Bs(fs);
            if (null !== ss) return ss;
            if (Qs.has(fs)) return `The pack has two files at ${fs}.`;
            Qs.add(fs)
          }
          return as(ss) > Ks ? `The pack's .wgsl files are over ${Ks/1024} KB in total.` : null
        }(Qs) ?? Qs
    }

    function Us(ss) {
      const Qs = {};
      for (const fs of ss) Qs[fs.path] = fs.source;
      return Qs
    }

    function Hs(ss, Qs) {
      return ss < Qs ? -1 : ss > Qs ? 1 : 0
    }

    function as(ss) {
      const Qs = new TextEncoder;
      let fs = 0;
      for (const {
          source: Ts
        }
        of ss) fs += Qs.encode(Ts).byteLength;
      return fs
    }

    function Bs(ss) {
      if (!ss.toLowerCase().endsWith(".wgsl")) return `${ss} isn't a .wgsl file.`;
      if (ss.length > Fs) return `A file path is over ${Fs} characters.`;
      if (ss.includes("\\") || /[\u0000-\u001f]/.test(ss)) return `${ss} isn't a valid file path.`;
      return ss.split("/").some((ss => "" === ss || "." === ss || ".." === ss)) ? `${ss} isn't a valid file path.` : null
    }
    const Os = /^(.*)\[rot\[([1-4])$/;

    function As(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Ts = new Map;
      Qs.forEach(((ss, Qs) => {
        let {
          numAnimStates: fs,
          animStartIdx: ws
        } = ss;
        for (let Ds = 1; Ds < fs; Ds++) Ts.set(ws + Ds - 1, Qs)
      }));
      const ws = Object.entries(ss),
        Ds = new Map;
      for (const [As, Ms] of ws) {
        const ss = Os.exec(As);
        "1" === ss?.[2] && Ds.set(ss[1], Ms + 1)
      }
      const Ks = ss => {
          const Qs = Os.exec(ss);
          return Qs && Ds.has(Qs[1]) ? {
            root: Qs[1],
            rotation: Number(Qs[2]) - 1
          } : null
        },
        ls = new Set(ws.map((ss => {
          let [Qs] = ss;
          return Ks(Qs)?.root ?? Qs
        }))),
        Fs = (ss, fs) => {
          const Ts = ss.replace(/_?0$/, "");
          return (Qs[fs]?.numAnimStates ?? 0) > 1 && !ls.has(Ts) ? Ts : ss
        },
        vs = new Map;
      for (const [Os, As] of ws) vs.set(As, Fs(Ks(Os)?.root ?? Os, As));
      const Us = ws.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return Math.max(ss, fs + 1)
        }), 0),
        Hs = Array.from({
          length: Us
        }, ((ss, Qs) => ({
          id: Qs + 1,
          rotation: 0
        }))),
        as = new Map,
        Bs = new Map;
      for (const [Os, As] of ws) {
        const ss = Ks(Os),
          Qs = Ts.get(As);
        if (void 0 !== Qs) {
          const fs = vs.get(Qs);
          Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "frame"
          }), ss && !Bs.has(ss.root) && Bs.set(ss.root, {
            name: ss.root,
            texture: fs,
            kind: "frame"
          });
          continue
        }
        const fs = vs.get(As),
          ws = ss?.root ?? Os;
        if (fs !== ws && Bs.set(ws, {
            name: ws,
            texture: fs,
            kind: "frame"
          }), ss) {
          const Qs = Ds.get(ss.root);
          Hs[As] = {
            id: Qs,
            rotation: ss.rotation
          }, as.set(fs, Qs), Bs.set(Os, {
            name: Os,
            texture: fs,
            kind: "rotation"
          })
        } else as.set(fs, As + 1)
      }
      for (const Os of as.keys()) Bs.delete(Os);
      for (const [Os, As] of fs) {
        const ss = as.get(As);
        void 0 === ss || as.has(Os) || (as.set(Os, ss), Bs.delete(Os))
      }
      return {
        named: [...as].sort(((ss, Qs) => {
          let [fs] = ss, [Ts] = Qs;
          return fs < Ts ? -1 : fs > Ts ? 1 : 0
        })).map((ss => {
          let [Qs, fs] = ss;
          return {
            name: Qs,
            id: fs
          }
        })),
        aliases: [...Bs.values()],
        layers: Hs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);