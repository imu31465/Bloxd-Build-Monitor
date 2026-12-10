export const id = 241;
export const ids = [240, 241];
export const modules = {
  37245: (ff, tf, If) => {
    If.d(tf, {
      c: () => af
    });
    var bf = If(4856),
      ef = If(1379),
      Lf = If(4901),
      nf = If(1768),
      Ef = If(1474);

    function af(ff) {
      let {
        text: tf,
        shareLabel: If
      } = ff;
      const {
        t: af
      } = (0, ef.B)(), [df, sf] = (0, Lf.g)(), Df = void 0 !== If && (0, Lf.c)();
      return (0, Ef.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ef.jsx)("div", {
          className: "CopyTextRowText",
          children: tf
        }), (0, Ef.jsx)(nf.i, {
          className: "CopyTextRowButton",
          onClick: () => {
            Df ? (0, Lf.e)(tf, {
              useShareSheet: !0,
              onOutcome: ff => {
                "copied" === ff && sf()
              }
            }) : ((0, bf.f)(tf).catch((ff => {
              console.error("Failed to copy text:", ff)
            })), sf())
          },
          disabled: df,
          children: df ? af("general:copied") : Df ? If : af("general:copy")
        })]
      })
    }
  },
  37580: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      DevPhoneTestOverlay: () => Cf
    });
    var bf = If(77),
      ef = If(37107),
      Lf = If(828),
      nf = If(398),
      Ef = If(37245),
      af = If(5433),
      df = If(1480),
      sf = If(5453),
      Df = If(5461),
      zf = If(1474);
    const uf = "DevPhoneTest";

    function Xf() {
      const [ff, tf] = (0, bf.useState)((() => {
        if ((0, Df.g)(window.location.hostname, (0, sf.o)())) return window.location.href;
        const ff = (0, sf.s)();
        return null !== ff ? (0, Df.o)(window.location.href, ff) : void 0
      }));
      return (0, bf.useEffect)((() => {
        if (void 0 !== ff) return;
        let If = !0;
        return async function() {
          if ((0, Lf.m)(nf.d.localDomain)) return nf.d.localDomain;
          try {
            const ff = await fetch(Lf.c, {
                cache: "no-store"
              }),
              {
                addresses: tf
              } = await ff.json();
            return Array.isArray(tf) && "string" === typeof tf[0] ? tf[0] : null
          } catch (ff) {
            return console.warn("The dev server gave no LAN address for the phone link", ff), null
          }
        }().then((ff => {
          If && tf((0, Df.k)(window.location.href, ff, (0, sf.o)()))
        })), () => {
          If = !1
        }
      }), [ff]), ff
    }

    function of(ff) {
      let {
        text: tf
      } = ff;
      const {
        data: If,
        size: Lf
      } = (0, bf.useMemo)((() => (0, ef.encode)(tf, {
        ecc: "M",
        border: 4
      })), [tf]), nf = If.flatMap(((ff, tf) => ff.map(((ff, If) => ff ? `M${If} ${tf}h1v1h-1z` : "")))).join("");
      return (0, zf.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Lf} ${Lf}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": tf,
        children: [(0, zf.jsx)("rect", {
          width: Lf,
          height: Lf,
          fill: "white"
        }), (0, zf.jsx)("path", {
          d: nf,
          fill: "black"
        })]
      })
    }

    function Cf(ff) {
      let {
        onDismiss: tf
      } = ff;
      const If = Xf(),
        ef = (0, bf.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, af.e)("skipped"), (0, bf.useEffect)((() => ((0, df.q)(uf, {
        overridesPause: !0
      }), () => {
        (0, df.o)(uf)
      })), []);
      return (0, zf.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, zf.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, zf.jsx)("span", {
            onClick: () => {
              const ff = performance.now();
              ef.current = {
                run: (0, Df.f)(ef.current.run, ef.current.at, ff),
                at: ff
              }, ef.current.run >= Df.c && ((0, sf.c)(), tf())
            },
            children: "p"
          }), "hone"]
        }), null === If && (0, zf.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== If && void 0 !== If && (0, zf.jsxs)(zf.Fragment, {
          children: [(0, zf.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, zf.jsx)(of, {
            text: If
          }), (0, zf.jsx)(Ef.c, {
            text: If,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37107: (ff, tf, If) => {
    If.d(tf, {
      encode: () => Pf
    });
    var bf = (ff => (ff[ff.Border = -1] = "Border", ff[ff.Data = 0] = "Data", ff[ff.Function = 1] = "Function", ff[ff.Position = 2] = "Position", ff[ff.Timing = 3] = "Timing", ff[ff.Alignment = 4] = "Alignment", ff))(bf || {});
    const ef = [1, 0],
      Lf = [2, 3],
      nf = [3, 2],
      Ef = {
        L: [0, 1],
        M: ef,
        Q: Lf,
        H: nf
      },
      af = /^\d*$/,
      df = /^[A-Z0-9 $%*+./:-]*$/,
      sf = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      Df = 1,
      zf = 40,
      uf = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Xf = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class of {
      constructor(ff, tf, If, bf) {
        if (this.version = ff, this.ecc = tf, ff < Df || ff > zf) throw new RangeError("Version value out of range");
        if (bf < -1 || bf > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ff + 17;
        const ef = Array.from({
          length: this.size
        }).fill(!1);
        for (let nf = 0; nf < this.size; nf++) this.modules.push(ef.slice()), this.types.push(ef.map((() => 0)));
        this.drawFunctionPatterns();
        const Lf = this.addEccAndInterleave(If);
        if (this.drawCodewords(Lf), -1 === bf) {
          let ff = 1e9;
          for (let tf = 0; tf < 8; tf++) {
            this.applyMask(tf), this.drawFormatBits(tf);
            const If = this.getPenaltyScore();
            If < ff && (bf = tf, ff = If), this.applyMask(tf)
          }
        }
        this.mask = bf, this.applyMask(bf), this.drawFormatBits(bf)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ff, tf) {
        return ff >= 0 && ff < this.size && tf >= 0 && tf < this.size && this.modules[tf][ff]
      }
      drawFunctionPatterns() {
        for (let If = 0; If < this.size; If++) this.setFunctionModule(6, If, If % 2 === 0, bf.Timing), this.setFunctionModule(If, 6, If % 2 === 0, bf.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ff = this.getAlignmentPatternPositions(),
          tf = ff.length;
        for (let If = 0; If < tf; If++)
          for (let bf = 0; bf < tf; bf++) 0 === If && 0 === bf || 0 === If && bf === tf - 1 || If === tf - 1 && 0 === bf || this.drawAlignmentPattern(ff[If], ff[bf]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ff) {
        const tf = this.ecc[1] << 3 | ff;
        let If = tf;
        for (let ef = 0; ef < 10; ef++) If = If << 1 ^ 1335 * (If >>> 9);
        const bf = 21522 ^ (tf << 10 | If);
        for (let ef = 0; ef <= 5; ef++) this.setFunctionModule(8, ef, wf(bf, ef));
        this.setFunctionModule(8, 7, wf(bf, 6)), this.setFunctionModule(8, 8, wf(bf, 7)), this.setFunctionModule(7, 8, wf(bf, 8));
        for (let ef = 9; ef < 15; ef++) this.setFunctionModule(14 - ef, 8, wf(bf, ef));
        for (let ef = 0; ef < 8; ef++) this.setFunctionModule(this.size - 1 - ef, 8, wf(bf, ef));
        for (let ef = 8; ef < 15; ef++) this.setFunctionModule(8, this.size - 15 + ef, wf(bf, ef));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ff = this.version;
        for (let If = 0; If < 12; If++) ff = ff << 1 ^ 7973 * (ff >>> 11);
        const tf = this.version << 12 | ff;
        for (let If = 0; If < 18; If++) {
          const ff = wf(tf, If),
            bf = this.size - 11 + If % 3,
            ef = Math.floor(If / 3);
          this.setFunctionModule(bf, ef, ff), this.setFunctionModule(ef, bf, ff)
        }
      }
      drawFinderPattern(ff, tf) {
        for (let If = -4; If <= 4; If++)
          for (let ef = -4; ef <= 4; ef++) {
            const Lf = Math.max(Math.abs(ef), Math.abs(If)),
              nf = ff + ef,
              Ef = tf + If;
            nf >= 0 && nf < this.size && Ef >= 0 && Ef < this.size && this.setFunctionModule(nf, Ef, 2 !== Lf && 4 !== Lf, bf.Position)
          }
      }
      drawAlignmentPattern(ff, tf) {
        for (let If = -2; If <= 2; If++)
          for (let ef = -2; ef <= 2; ef++) this.setFunctionModule(ff + ef, tf + If, 1 !== Math.max(Math.abs(ef), Math.abs(If)), bf.Alignment)
      }
      setFunctionModule(ff, tf, If) {
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bf.Function;
        this.modules[tf][ff] = If, this.types[tf][ff] = ef
      }
      addEccAndInterleave(ff) {
        const tf = this.version,
          If = this.ecc;
        if (ff.length !== Vf(tf, If)) throw new RangeError("Invalid argument");
        const bf = Xf[If[0]][tf],
          ef = uf[If[0]][tf],
          Lf = Math.floor(Sf(tf) / 8),
          nf = bf - Lf % bf,
          Ef = Math.floor(Lf / bf),
          af = [],
          df = function(ff) {
            if (ff < 1 || ff > 255) throw new RangeError("Degree out of range");
            const tf = [];
            for (let bf = 0; bf < ff - 1; bf++) tf.push(0);
            tf.push(1);
            let If = 1;
            for (let bf = 0; bf < ff; bf++) {
              for (let ff = 0; ff < tf.length; ff++) tf[ff] = Rf(tf[ff], If), ff + 1 < tf.length && (tf[ff] ^= tf[ff + 1]);
              If = Rf(If, 2)
            }
            return tf
          }(ef);
        for (let Df = 0, zf = 0; Df < bf; Df++) {
          const tf = ff.slice(zf, zf + Ef - ef + (Df < nf ? 0 : 1));
          zf += tf.length;
          const If = jf(tf, df);
          Df < nf && tf.push(0), af.push(tf.concat(If))
        }
        const sf = [];
        for (let Df = 0; Df < af[0].length; Df++) af.forEach(((ff, tf) => {
          (Df !== Ef - ef || tf >= nf) && sf.push(ff[Df])
        }));
        return sf
      }
      drawCodewords(ff) {
        if (ff.length !== Math.floor(Sf(this.version) / 8)) throw new RangeError("Invalid argument");
        let tf = 0;
        for (let If = this.size - 1; If >= 1; If -= 2) {
          6 === If && (If = 5);
          for (let bf = 0; bf < this.size; bf++)
            for (let ef = 0; ef < 2; ef++) {
              const Lf = If - ef,
                nf = 0 === (If + 1 & 2) ? this.size - 1 - bf : bf;
              !this.types[nf][Lf] && tf < 8 * ff.length && (this.modules[nf][Lf] = wf(ff[tf >>> 3], 7 - (7 & tf)), tf++)
            }
        }
      }
      applyMask(ff) {
        if (ff < 0 || ff > 7) throw new RangeError("Mask value out of range");
        for (let tf = 0; tf < this.size; tf++)
          for (let If = 0; If < this.size; If++) {
            let bf;
            switch (ff) {
              case 0:
                bf = (If + tf) % 2 === 0;
                break;
              case 1:
                bf = tf % 2 === 0;
                break;
              case 2:
                bf = If % 3 === 0;
                break;
              case 3:
                bf = (If + tf) % 3 === 0;
                break;
              case 4:
                bf = (Math.floor(If / 3) + Math.floor(tf / 2)) % 2 === 0;
                break;
              case 5:
                bf = If * tf % 2 + If * tf % 3 === 0;
                break;
              case 6:
                bf = (If * tf % 2 + If * tf % 3) % 2 === 0;
                break;
              case 7:
                bf = ((If + tf) % 2 + If * tf % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[tf][If] && bf && (this.modules[tf][If] = !this.modules[tf][If])
          }
      }
      getPenaltyScore() {
        let ff = 0;
        for (let bf = 0; bf < this.size; bf++) {
          let tf = !1,
            If = 0;
          const ef = [0, 0, 0, 0, 0, 0, 0];
          for (let Lf = 0; Lf < this.size; Lf++) this.modules[bf][Lf] === tf ? (If++, 5 === If ? ff += 3 : If > 5 && ff++) : (this.finderPenaltyAddHistory(If, ef), tf || (ff += 40 * this.finderPenaltyCountPatterns(ef)), tf = this.modules[bf][Lf], If = 1);
          ff += 40 * this.finderPenaltyTerminateAndCount(tf, If, ef)
        }
        for (let bf = 0; bf < this.size; bf++) {
          let tf = !1,
            If = 0;
          const ef = [0, 0, 0, 0, 0, 0, 0];
          for (let Lf = 0; Lf < this.size; Lf++) this.modules[Lf][bf] === tf ? (If++, 5 === If ? ff += 3 : If > 5 && ff++) : (this.finderPenaltyAddHistory(If, ef), tf || (ff += 40 * this.finderPenaltyCountPatterns(ef)), tf = this.modules[Lf][bf], If = 1);
          ff += 40 * this.finderPenaltyTerminateAndCount(tf, If, ef)
        }
        for (let bf = 0; bf < this.size - 1; bf++)
          for (let tf = 0; tf < this.size - 1; tf++) {
            const If = this.modules[bf][tf];
            If === this.modules[bf][tf + 1] && If === this.modules[bf + 1][tf] && If === this.modules[bf + 1][tf + 1] && (ff += 3)
          }
        let tf = 0;
        for (const bf of this.modules) tf = bf.reduce(((ff, tf) => ff + (tf ? 1 : 0)), tf);
        const If = this.size * this.size;
        return ff += 10 * (Math.ceil(Math.abs(20 * tf - 10 * If) / If) - 1), ff
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ff = Math.floor(this.version / 7) + 2,
            tf = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ff - 2)),
            If = [6];
          for (let bf = this.size - 7; If.length < ff; bf -= tf) If.splice(1, 0, bf);
          return If
        }
      }
      finderPenaltyCountPatterns(ff) {
        const tf = ff[1],
          If = tf > 0 && ff[2] === tf && ff[3] === 3 * tf && ff[4] === tf && ff[5] === tf;
        return (If && ff[0] >= 4 * tf && ff[6] >= tf ? 1 : 0) + (If && ff[6] >= 4 * tf && ff[0] >= tf ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ff, tf, If) {
        return ff && (this.finderPenaltyAddHistory(tf, If), tf = 0), tf += this.size, this.finderPenaltyAddHistory(tf, If), this.finderPenaltyCountPatterns(If)
      }
      finderPenaltyAddHistory(ff, tf) {
        0 === tf[0] && (ff += this.size), tf.pop(), tf.unshift(ff)
      }
    }

    function Cf(ff, tf, If) {
      if (tf < 0 || tf > 31 || ff >>> tf !== 0) throw new RangeError("Value out of range");
      for (let bf = tf - 1; bf >= 0; bf--) If.push(ff >>> bf & 1)
    }

    function wf(ff, tf) {
      return 0 !== (ff >>> tf & 1)
    }
    class Uf {
      constructor(ff, tf, If) {
        if (this.mode = ff, this.numChars = tf, this.bitData = If, tf < 0) throw new RangeError("Invalid argument");
        this.bitData = If.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Jf = [1, 10, 12, 14],
      rf = [2, 9, 11, 13],
      Tf = [4, 8, 16, 16];

    function Of(ff, tf) {
      return ff[Math.floor((tf + 7) / 17) + 1]
    }

    function kf(ff) {
      const tf = [];
      for (const If of ff) Cf(If, 8, tf);
      return new Uf(Tf, ff.length, tf)
    }

    function Kf(ff) {
      if (!Bf(ff)) throw new RangeError("String contains non-numeric characters");
      const tf = [];
      for (let If = 0; If < ff.length;) {
        const bf = Math.min(ff.length - If, 3);
        Cf(Number.parseInt(ff.substring(If, If + bf), 10), 3 * bf + 1, tf), If += bf
      }
      return new Uf(Jf, ff.length, tf)
    }

    function lf(ff) {
      if (!Qf(ff)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const tf = [];
      let If;
      for (If = 0; If + 2 <= ff.length; If += 2) {
        let bf = 45 * sf.indexOf(ff.charAt(If));
        bf += sf.indexOf(ff.charAt(If + 1)), Cf(bf, 11, tf)
      }
      return If < ff.length && Cf(sf.indexOf(ff.charAt(If)), 6, tf), new Uf(rf, ff.length, tf)
    }

    function Bf(ff) {
      return af.test(ff)
    }

    function Qf(ff) {
      return df.test(ff)
    }

    function Yf(ff, tf) {
      let If = 0;
      for (const bf of ff) {
        const ff = Of(bf.mode, tf);
        if (bf.numChars >= 1 << ff) return Number.POSITIVE_INFINITY;
        If += 4 + ff + bf.bitData.length
      }
      return If
    }

    function Af(ff) {
      ff = encodeURI(ff);
      const tf = [];
      for (let If = 0; If < ff.length; If++) "%" !== ff.charAt(If) ? tf.push(ff.charCodeAt(If)) : (tf.push(Number.parseInt(ff.substring(If + 1, If + 3), 16)), If += 2);
      return tf
    }

    function Sf(ff) {
      if (ff < Df || ff > zf) throw new RangeError("Version number out of range");
      let tf = (16 * ff + 128) * ff + 64;
      if (ff >= 2) {
        const If = Math.floor(ff / 7) + 2;
        tf -= (25 * If - 10) * If - 55, ff >= 7 && (tf -= 36)
      }
      return tf
    }

    function Vf(ff, tf) {
      return Math.floor(Sf(ff) / 8) - uf[tf[0]][ff] * Xf[tf[0]][ff]
    }

    function jf(ff, tf) {
      const If = tf.map((ff => 0));
      for (const bf of ff) {
        const ff = bf ^ If.shift();
        If.push(0), tf.forEach(((tf, bf) => If[bf] ^= Rf(tf, ff)))
      }
      return If
    }

    function Rf(ff, tf) {
      if (ff >>> 8 !== 0 || tf >>> 8 !== 0) throw new RangeError("Byte out of range");
      let If = 0;
      for (let bf = 7; bf >= 0; bf--) If = If << 1 ^ 285 * (If >>> 7), If ^= (tf >>> bf & 1) * ff;
      return If
    }

    function Pf(ff, tf) {
      const {
        ecc: If = "L",
        boostEcc: af = !1,
        minVersion: df = 1,
        maxVersion: sf = 40,
        maskPattern: uf = -1,
        border: Xf = 1
      } = tf || {}, wf = "string" === typeof ff ? "" === (Uf = ff) ? [] : Bf(Uf) ? [Kf(Uf)] : Qf(Uf) ? [lf(Uf)] : [kf(Af(Uf))] : Array.isArray(ff) ? [kf(ff)] : void 0;
      var Uf;
      if (!wf) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ff);
      const Jf = function(ff, tf) {
          let If, bf, Ef = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            af = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            df = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            sf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(Df <= Ef && Ef <= af && af <= zf) || df < -1 || df > 7) throw new RangeError("Invalid value");
          for (If = Ef;; If++) {
            const ef = 8 * Vf(If, tf),
              Lf = Yf(ff, If);
            if (Lf <= ef) {
              bf = Lf;
              break
            }
            if (If >= af) throw new RangeError("Data too long")
          }
          for (const Df of [ef, Lf, nf]) sf && bf <= 8 * Vf(If, Df) && (tf = Df);
          const uf = [];
          for (const ef of ff) {
            Cf(ef.mode[0], 4, uf), Cf(ef.numChars, Of(ef.mode, If), uf);
            for (const ff of ef.getData()) uf.push(ff)
          }
          const Xf = 8 * Vf(If, tf);
          Cf(0, Math.min(4, Xf - uf.length), uf), Cf(0, (8 - uf.length % 8) % 8, uf);
          for (let ef = 236; uf.length < Xf; ef ^= 253) Cf(ef, 8, uf);
          const wf = Array.from({
            length: Math.ceil(uf.length / 8)
          }, (() => 0));
          return uf.forEach(((ff, tf) => wf[tf >>> 3] |= ff << 7 - (7 & tf))), new of(If, tf, wf, df)
        }(wf, Ef[If], df, sf, uf, af),
        rf = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!tf) return ff;
          const {
            size: If
          } = ff, ef = If + 2 * tf;
          ff.size = ef, ff.data.forEach((ff => {
            for (let If = 0; If < tf; If++) ff.unshift(!1), ff.push(!1)
          }));
          for (let bf = 0; bf < tf; bf++) ff.data.unshift(Array.from({
            length: ef
          }, (ff => !1))), ff.data.push(Array.from({
            length: ef
          }, (ff => !1)));
          const Lf = bf.Border;
          ff.types.forEach((ff => {
            for (let If = 0; If < tf; If++) ff.unshift(Lf), ff.push(Lf)
          }));
          for (let bf = 0; bf < tf; bf++) ff.types.unshift(Array.from({
            length: ef
          }, (ff => Lf))), ff.types.push(Array.from({
            length: ef
          }, (ff => Lf)));
          return ff
        }({
          version: Jf.version,
          maskPattern: Jf.mask,
          size: Jf.size,
          data: Jf.modules,
          types: Jf.types
        }, Xf);
      return tf?.invert && (rf.data = rf.data.map((ff => ff.map((ff => !ff))))), tf?.onEncoded?.(rf), rf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);