export const id = 140;
export const ids = [140];
export const modules = {
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10454: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      e: () => dk,
      h: () => Qk,
      i: () => Kk,
      l: () => uk
    });
    Ck(10460);
    var Xk = Ck(62),
      Sk = Ck(2085),
      Tk = Ck(1510),
      wk = Ck(1917),
      ik = Ck(2079),
      Gk = Ck(1414),
      Vk = Ck(10462),
      Yk = Ck(1402);
    const dk = (0, Xk.createContext)(!1);

    function uk() {
      return (0, Xk.useContext)(dk)
    }

    function Kk() {
      const {
        userContext: kk
      } = (0, Gk.b)(), [ek] = (0, Sk.f)();
      return ek.get(Vk.r) === Vk.o && kk.playerHasRank("developer")
    }

    function Qk(kk) {
      let {
        to: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return (0, Yk.jsxs)(ik.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: ek,
        children: [(0, Yk.jsx)(wk.c, {
          name: "eye"
        }), Ck("creatorMonetise:viewAsCreator")]
      })
    }

    function Jk(kk) {
      let {
        name: ek,
        exitTo: Ck,
        tabTo: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Tk.D)(), [Gk, Vk] = Sk("creatorMonetise:viewingAs", {
        name: "\x01"
      }).split("\x01");
      return (0, Yk.jsxs)("div", {
        className: "CreatorViewBar",
        children: [(0, Yk.jsxs)("span", {
          className: "CreatorViewBarText",
          children: [(0, Yk.jsx)(wk.c, {
            name: "eye"
          }), null === ek && Sk("creatorMonetise:viewingAsCreator"), null !== ek && (0, Yk.jsxs)("span", {
            children: [Gk, void 0 === Xk ? ek : (0, Yk.jsx)(ik.LinkPreserveSearch, {
              className: "StudioMonetiseLink",
              to: Xk,
              children: ek
            }), Vk]
          })]
        }), (0, Yk.jsx)(ik.LinkPreserveSearch, {
          className: "StudioMonetiseLink",
          to: Ck,
          children: Sk("creatorMonetise:viewingAsExit")
        })]
      })
    }
  },
  10462: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => ik,
      k: () => Vk,
      o: () => wk,
      r: () => Tk
    });
    var Xk = Ck(1340),
      Sk = Ck(2102);
    const Tk = "viewAs",
      wk = "creator";

    function ik(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ck = (0, Sk.s)((0, Xk.b)(kk), "monetise");
      return ek ? `${Ck}&${Tk}=${wk}` : Ck
    }

    function Gk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ck = `${Sk.x.monetise}/${encodeURIComponent(kk)}`;
      return ek ? `${Ck}?${Tk}=${wk}` : Ck
    }
    const Vk = "/docs/how-to-monetise-your-game"
  },
  10411: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(745),
      wk = Ck(1510),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        ccu: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return (0, ik.jsxs)("div", {
        className: Sk()("StudioLiveCcu", {
          StudioLiveCcuUnknown: null === ek
        }),
        children: [(0, ik.jsx)("span", {
          className: "StudioLiveCcuDot"
        }), Ck("studio:liveCcu", {
          players: null === ek ? "-" : (0, Tk.K)(ek)
        })]
      })
    }
  },
  10286: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Tk,
      i: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk, ek, Ck, Sk) {
      let {
        keepOnReload: Tk,
        keepOnFailedReload: wk = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [ik, Gk] = (0, Xk.useState)({
        status: "loading"
      });
      (0, Xk.useEffect)((() => {
        if (!Ck) return;
        let ek = !1;
        return Gk((kk => "loaded" === kk.status && !0 === (null === Tk || void 0 === Tk ? void 0 : Tk(kk.data)) ? kk : {
          status: "loading"
        })), kk().then((kk => {
          ek || Gk({
            status: "loaded",
            data: kk
          })
        })).catch((kk => {
          console.error(Sk, kk), ek || Gk((kk => wk && "loaded" === kk.status ? kk : {
            status: "error"
          }))
        })), () => {
          ek = !0
        }
      }), [Ck, ...ek]);
      return [ik, (0, Xk.useCallback)((kk => {
        Gk((ek => "loaded" === ek.status ? {
          status: "loaded",
          data: kk(ek.data)
        } : ek))
      }), [])]
    }

    function Tk(kk, ek, Ck, Xk) {
      return Sk(kk, ek, Ck, Xk)[0]
    }

    function wk() {
      for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
      return ek.some((kk => "error" === kk.status)) ? "error" : ek.some((kk => "loading" === kk.status)) ? "loading" : "ready"
    }
  },
  8686: (kk, ek, Ck) => {
    function Xk(kk) {
      return {
        notAfter: kk
      }
    }
    Ck.d(ek, {
      b: () => Gk,
      c: () => Vk,
      d: () => ik,
      f: () => Xk,
      g: () => Sk,
      k: () => Tk,
      l: () => wk,
      m: () => Yk,
      q: () => dk
    });
    const Sk = Xk("\\w$."),
      Tk = Xk("\\w.,");

    function wk(kk) {
      return ek => Gk(ek, kk)
    }

    function ik(kk) {
      return ek => !kk.test(ek.input.slice(0, ek.index))
    }

    function Gk(kk, ek) {
      return kk.index > 0 && new RegExp(`[${ek}]`).test(kk.input[kk.index - 1])
    }

    function Vk(kk, ek, Ck) {
      return function(kk) {
        return void 0 !== kk && "function" !== typeof kk
      }(Ck) ? function(kk, ek, Ck) {
        const Xk = ek.flags.replace(/[gy]/g, ""),
          Sk = new RegExp(`[^${Ck}](?:${ek.source})`, `${Xk}g`),
          Tk = [],
          wk = Ck => {
            const Xk = Ck.index + Ck[0].length;
            return ("" === Ck[0] ? uk(kk, ek, Xk) : Xk) - 1
          },
          ik = new RegExp(`(?:${ek.source})`, `${Xk}y`).exec(kk);
        if (ik) {
          if (Tk.push(ik), !ek.global) return Tk;
          Sk.lastIndex = wk(ik)
        }
        for (let Gk = Sk.exec(kk); Gk; Gk = Sk.exec(kk)) {
          const Ck = uk(kk, ek, Gk.index) - Gk.index;
          if (Gk[0] = Gk[0].slice(Ck), Gk.index += Ck, Tk.push(Gk), !ek.global) break;
          Sk.lastIndex = wk(Gk)
        }
        return Tk
      }(kk, ek, Ck.notAfter) : function(kk, ek, Ck) {
        const Xk = new RegExp(ek.source, `${ek.flags.replace(/[gy]/g,"")}g`),
          Sk = [];
        for (let Tk = Xk.exec(kk); Tk; Tk = Xk.exec(kk))
          if (!Ck || Ck(Tk)) {
            if (Sk.push(Tk), !ek.global) break;
            "" === Tk[0] && (Xk.lastIndex = uk(kk, ek, Xk.lastIndex))
          } else Xk.lastIndex = uk(kk, ek, Tk.index);
        return Sk
      }(kk, ek, Ck)
    }

    function Yk(kk, ek, Ck, Xk) {
      let Sk = "",
        Tk = 0;
      for (const wk of Vk(kk, ek, Ck)) Sk += kk.slice(Tk, wk.index) + Xk(wk), Tk = wk.index + wk[0].length;
      return Sk + kk.slice(Tk)
    }

    function dk(kk, ek, Ck) {
      const Xk = [];
      let Sk = 0;
      for (const Tk of Vk(kk, ek, Ck)) Xk.push(kk.slice(Sk, Tk.index)), Sk = Tk.index + Tk[0].length;
      return [...Xk, kk.slice(Sk)]
    }

    function uk(kk, ek, Ck) {
      var Xk;
      return Ck + (ek.unicode && (null !== (Xk = kk.codePointAt(Ck)) && void 0 !== Xk ? Xk : 0) > 65535 ? 2 : 1)
    }
  },
  10352: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => ik,
      g: () => Tk,
      j: () => Sk
    });
    var Xk = Ck(10300);

    function Sk(kk) {
      return kk.split(" / ").pop()
    }

    function Tk(kk, ek) {
      return /^-?\d+$/.test(ek) ? `${kk} ${ek}` : ek
    }

    function wk(kk, ek) {
      for (const [Ck, Sk] of Object.entries(kk))
        if (Ck !== Xk.c)
          for (const [kk, Xk] of Object.entries(Sk)) ek(Ck, kk, Xk)
    }

    function ik(kk, ek) {
      wk(kk, ((kk, Ck, Xk) => {
        for (const [Sk, Tk] of Object.entries(Xk)) ek(kk, Ck, Sk, Tk)
      }))
    }
  },
  10358: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      i: () => Vk,
      j: () => Gk,
      n: () => ik,
      o: () => dk
    });
    var Xk = Ck(10304),
      Sk = Ck(10352);
    const Tk = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      wk = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function ik(kk) {
      return (0, Xk.B)(kk).some((kk => Tk.test(kk)))
    }

    function Gk(kk, ek, Ck) {
      const Xk = new Map(kk.map((kk => [kk.name, kk]))),
        Tk = Xk.get((0, Sk.j)(ek)),
        wk = Xk.get((0, Sk.j)(Ck)),
        Gk = new Map,
        Vk = kk.filter((kk => {
          const ek = Gk.get(kk.type),
            Ck = null !== ek && void 0 !== ek ? ek : ik(kk.type);
          return Gk.set(kk.type, Ck), Ck
        })).sort(((kk, ek) => {
          var Ck, Xk;
          return (null !== (Ck = ek.players) && void 0 !== Ck ? Ck : -1) - (null !== (Xk = kk.players) && void 0 !== Xk ? Xk : -1) || kk.timeMs - ek.timeMs || kk.name.localeCompare(ek.name)
        }));
      if (void 0 === Tk || void 0 === wk || Tk.timeMs > wk.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const Yk = kk => {
          var ek;
          return (null !== (ek = kk.categories) && void 0 !== ek ? ek : [{
            ...kk,
            name: null
          }]).some((kk => {
            let {
              name: ek,
              timeMs: Ck
            } = kk;
            const [Xk, Sk] = (kk => {
              var ek, Ck;
              const Xk = null === (ek = Tk.categories) || void 0 === ek ? void 0 : ek.find((ek => {
                  let {
                    name: Ck
                  } = ek;
                  return Ck === kk
                })),
                Sk = null === (Ck = wk.categories) || void 0 === Ck ? void 0 : Ck.find((ek => {
                  let {
                    name: Ck
                  } = ek;
                  return Ck === kk
                }));
              return void 0 !== Xk && void 0 !== Sk && Xk.timeMs <= Sk.timeMs ? [Xk.timeMs, Sk.timeMs] : [Tk.timeMs, wk.timeMs]
            })(ek);
            return Ck >= Xk && Ck <= Sk
          }))
        },
        dk = Vk.filter((kk => !Yk(kk)));
      return {
        window: {
          from: Tk,
          to: wk
        },
        atStep: Vk.filter(Yk),
        elsewhere: dk
      }
    }

    function Vk(kk) {
      var ek, Ck;
      const [Xk] = kk.atStep, [Sk] = kk.elsewhere;
      return void 0 === Xk ? null : void 0 === Sk || (null !== (ek = Xk.players) && void 0 !== ek ? ek : -1) >= (null !== (Ck = Sk.players) && void 0 !== Ck ? Ck : -1) ? Xk : null
    }

    function Yk(kk) {
      const ek = kk => {
          const ek = kk.name.length > kk.type.length ? (0, Xk.B)(kk.name.slice(kk.type.length)).slice(0, 1) : [];
          return (ek.length > 0 ? ek : (0, Xk.B)(kk.type)).filter((kk => !Tk.test(kk) && !wk.test(kk) && !/^\d+$/.test(kk))).map(dk)
        },
        Ck = new Set(kk.atStep.flatMap(ek));
      return new Set(kk.elsewhere.flatMap(ek).filter((kk => !Ck.has(kk))))
    }

    function dk(kk) {
      return kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk
    }
  },
  10300: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      d: () => Tk,
      g: () => wk,
      j: () => Sk,
      k: () => ik,
      m: () => Yk,
      n: () => Gk
    });
    const Xk = "All Game Categories",
      Sk = 120,
      Tk = 200,
      wk = 500;

    function ik(kk) {
      return JSON.stringify([kk.game_category_id, kk.event_type, kk.event_value])
    }

    function Gk(kk, ek) {
      const Ck = new Map,
        Xk = new Map;
      kk.forEach((kk => {
        Ck.set(kk, 0), Xk.set(kk, [])
      })), ek.forEach((kk => {
        var ek, Sk;
        Ck.set(kk.toKey, (null !== (ek = Ck.get(kk.toKey)) && void 0 !== ek ? ek : 0) + 1), null === (Sk = Xk.get(kk.fromKey)) || void 0 === Sk || Sk.push(kk.toKey)
      }));
      const Sk = kk.filter((kk => 0 === Ck.get(kk))),
        Tk = [];
      for (let ik = 0; ik < Sk.length; ik++) {
        var wk;
        const kk = Sk[ik];
        Tk.push(kk), null === (wk = Xk.get(kk)) || void 0 === wk || wk.forEach((kk => {
          const ek = Ck.get(kk) - 1;
          Ck.set(kk, ek), 0 === ek && Sk.push(kk)
        }))
      }
      return Tk.length === Ck.size ? Tk : null
    }

    function Vk(kk) {
      let ek = 3735928559,
        Ck = 1103547991;
      for (let Xk = 0; Xk < kk.length; Xk++) {
        const Sk = kk.charCodeAt(Xk);
        ek = Math.imul(ek ^ Sk, 2654435761), Ck = Math.imul(Ck ^ Sk, 1597334677)
      }
      return ek = Math.imul(ek ^ ek >>> 16, 2246822507) ^ Math.imul(Ck ^ Ck >>> 13, 3266489909), Ck = Math.imul(Ck ^ Ck >>> 16, 2246822507) ^ Math.imul(ek ^ ek >>> 13, 3266489909), (4294967296 * (2097151 & Ck) + (ek >>> 0)).toString(36)
    }

    function Yk(kk, ek) {
      const Ck = new Map;
      kk.forEach((kk => {
        Ck.set(kk, [])
      })), ek.forEach((kk => {
        var ek;
        null === (ek = Ck.get(kk.toKey)) || void 0 === ek || ek.push(kk.fromKey)
      }));
      const Xk = new Map;
      for (const wk of null !== (Sk = Gk(kk, ek)) && void 0 !== Sk ? Sk : []) {
        var Sk, Tk;
        const kk = (null !== (Tk = Ck.get(wk)) && void 0 !== Tk ? Tk : []).map((kk => Xk.get(kk))).sort();
        Xk.set(wk, Vk(JSON.stringify([wk, kk])))
      }
      return Xk
    }
  },
  10460: () => {},
  8701: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);