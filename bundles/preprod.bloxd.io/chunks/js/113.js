export const id = 113;
export const ids = [113, 296, 315];
export const modules = {
  8485: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk,
      k: () => uk,
      l: () => wk,
      n: () => Kk,
      q: () => Qk
    });
    var Xk = Ck(1808),
      Sk = Ck(8490);
    const Tk = "skyblock_hub";

    function wk() {
      var kk;
      const ek = (0, Xk.c)();
      return ek.gameNameWithVariation !== Tk || null === ek.websocketUrl ? null : `${ek.websocketUrl} ${null!==(kk=ek.lobbyName)&&void 0!==kk?kk:""}`
    }
    const ik = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gk = "other",
      Vk = new Map;
    let Yk = null,
      dk = new Map;

    function uk() {
      Vk.clear(), Yk = null
    }

    function Kk(kk, ek, Ck, Xk) {
      var Tk, uk;
      const Kk = wk();
      if (null === Kk) return;
      Kk !== Yk && (Vk.clear(), Yk = Kk);
      const Qk = (0, Sk.m)(kk, {}),
        Jk = "string" === typeof Qk.opts ? Qk.opts : null,
        Pk = "string" === typeof Qk.top ? Qk.top : null,
        xk = JSON.stringify(null !== (Tk = Qk.around) && void 0 !== Tk ? Tk : null),
        ck = function(kk) {
          var ek;
          const Ck = null === (ek = (0, Sk.m)(kk, null)) || void 0 === ek ? void 0 : ek.leaderboard;
          return "string" === typeof Ck ? Ck : ""
        }(Jk),
        Ak = null !== (uk = ik.get(ck)) && void 0 !== uk ? uk : Gk;
      let yk = dk.get(Ak);
      void 0 === yk && (yk = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, dk.set(Ak, yk)), yk.rasters++, yk.pixels += ek * Ck, yk.ms += Xk;
      const Uk = Vk.get(ck);
      void 0 === Uk ? yk.first++ : Uk.text === kk ? yk.same++ : Uk.top !== Pk ? yk.top++ : Uk.around !== xk ? yk.around++ : yk.opts++, Vk.set(ck, {
        text: kk,
        top: Pk,
        around: xk
      })
    }

    function Qk() {
      const kk = dk;
      return dk = new Map, kk
    }
  },
  42431: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      f: () => wk
    });
    var Xk = Ck(6939);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Ck.e(309).then((() => Ck(42269))).then((kk => {
        let {
          ITEM_SPRITES: ek,
          ITEM_SPRITES_WITHOUT_FILE: Ck,
          ITEM_FILES_WITHOUT_SPRITE: Tk
        } = kk;
        Sk = function(kk, ek, Ck) {
          const Sk = new Set,
            Tk = (0, Xk.A)(ek);
          let wk = 0;
          for (const [Xk, ik] of kk.entries()) Xk === Tk[wk] ? wk++ : Sk.add(ik);
          if ("" !== Ck)
            for (const ik of Ck.split(Xk.x)) Sk.add(ik);
          return Sk
        }(ek.split(Xk.x), Ck, Tk)
      }), (kk => {
        throw Tk = null, kk
      })), Tk
    }

    function ik(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Sk) || void 0 === Ck ? void 0 : Ck.has(kk)) && void 0 !== ek && ek
    }
  },
  8490: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Jk,
      g: () => Qk,
      j: () => uk,
      m: () => Yk,
      q: () => dk
    });
    var Xk = Ck(4162),
      Sk = Ck(156);
    const Tk = 1024,
      wk = 1536,
      ik = 2 * Xk.i + 1,
      Gk = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Vk = 1.5;

    function Yk(kk, ek, Ck) {
      if ("string" !== typeof kk) return ek;
      try {
        const Ck = JSON.parse(kk);
        return Ck && "object" === typeof Ck ? Ck : ek
      } catch (Xk) {
        return void 0 !== Ck && console.error(`Couldn't parse ${Ck}`, Xk), ek
      }
    }

    function dk(kk) {
      return Yk(kk, null, "a leaderboard's rows")
    }

    function uk(kk, ek) {
      var Ck, Xk;
      return null !== ek && void 0 !== ek ? ek : {
        status: null !== (Ck = kk.status) && void 0 !== Ck ? Ck : "loading",
        entries: null !== (Xk = kk.entries) && void 0 !== Xk ? Xk : []
      }
    }

    function Kk(kk, ek) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : ek
    }

    function Qk(kk, ek) {
      const Ck = Kk(kk.size, 1);
      let Xk = Kk(kk.width, Kk(2.5 * Ck, 2.5)),
        Sk = Kk(kk.height, Kk(3.75 * Ck, 3.75));
      Number.isFinite(Tk * Sk / Xk) && Number.isFinite(wk * Xk / Sk) || (Xk = 2.5, Sk = 3.75);
      const ik = Sk / Xk,
        Gk = Math.max(1, Math.min(Tk, ek / ik));
      return {
        width: Xk,
        height: Sk,
        layoutWidth: Math.max(Tk, wk / ik),
        layoutHeight: Math.max(wk, Tk * ik),
        pixelWidth: Math.round(Gk),
        pixelHeight: Math.round(Math.max(1, Math.min(ek, Gk * ik)))
      }
    }

    function Jk(kk, ek, Ck, wk, Yk, dk) {
      kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = Sk.x.defaultNameTagBackground, kk.fillRect(0, 0, ek, Ck), kk.scale(ek / wk.layoutWidth, Ck / wk.layoutHeight), kk.translate((wk.layoutWidth - Tk) / 2, 0),
        function(kk, ek, Ck, Tk) {
          var wk, Yk, dk, uk;
          const {
            top: Kk,
            around: Qk,
            showPlayerText: Jk,
            localPlayerDbId: ck
          } = Ck, {
            whiteUiText: Ak,
            grayUiText: yk,
            yellowUiText: Uk
          } = Sk.x;
          kk.textBaseline = "middle";
          const Rk = function(ek, Ck, Xk, Sk, Tk, wk) {
              let ik = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              kk.font = `bold ${Sk}px 'Jetbrains Mono', monospace`, kk.fillStyle = Tk, kk.textAlign = ik;
              let Gk = ek.replace(/[\r\n\t]/g, " ");
              if (kk.measureText(Gk).width > wk) {
                for (; Gk.length > 0 && kk.measureText(`${Gk}\u2026`).width > wk;) Gk = Gk.slice(0, -1);
                Gk += "\u2026"
              }
              kk.fillText(Gk, Ck, Xk)
            },
            lk = ek => {
              kk.fillStyle = Ak, kk.globalAlpha = .15, kk.fillRect(24, ek, 976, 2), kk.globalAlpha = 1
            },
            pk = null === ck ? null : (0, Sk.ec)(ck),
            nk = kk => null !== pk && kk.playerHash === pk,
            fk = Pk(Kk.entries, Xk.k),
            Zk = "ready" === Kk.status && fk.length > 0,
            ak = null === Qk ? [] : Pk(Qk.entries, ik),
            qk = fk.some(nk),
            bk = null === Qk ? null : function(kk) {
              const ek = kk;
              if (!ek || !Number.isFinite(ek.rank) || !Number.isFinite(ek.tied) || !Number.isFinite(ek.total)) return null;
              return ek
            }(Qk.standing),
            rk = ak.find(nk),
            Mk = fk.find(nk),
            jk = null === bk || void 0 === rk ? null : {
              value: rk.value,
              rank: bk.rank
            },
            Lk = xk(fk, void 0 === Mk || Mk.value === (null === jk || void 0 === jk ? void 0 : jk.value) ? jk : null),
            zk = xk(ak, jk),
            hk = (kk, ek) => {
              const Ck = kk.findIndex(nk);
              return Ck >= 0 ? ek[Ck] : null
            },
            Dk = null !== (wk = null !== (Yk = null === bk || void 0 === bk ? void 0 : bk.rank) && void 0 !== Yk ? Yk : hk(ak, zk)) && void 0 !== wk ? wk : hk(fk, Lk);
          kk.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ek = [...Zk ? Lk : [], ...qk ? [] : zk],
            sk = Math.min(280, Math.max(0, ...Ek.map((ek => kk.measureText(Gk.format(ek)).width)))),
            Ik = sk <= 80,
            tk = Ik ? 80 : 32 + sk,
            Wk = Ik ? 148 : tk + 28,
            Hk = 660 - Wk;
          Rk(`TOP ${Xk.k}  /  ALL TIME`, 24, 52, 28, yk, 976), Rk(Jk ? String(null !== (dk = ek.title) && void 0 !== dk ? dk : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, Ak, 976), Rk("RANK", 32, 174, 28, yk, Wk - 40), Rk("PLAYER", Wk, 174, 28, yk, Hk), Rk(Jk ? String(null !== (uk = ek.scoreLabel) && void 0 !== uk ? uk : "Score").slice(0, 24) : "Score", 992, 174, 28, yk, 304, "right"), lk(202);
          const vk = (Tk - 232) / (Xk.k + Vk + ik),
            mk = 208 + Xk.k * vk,
            Ok = mk + Vk * vk,
            gk = (ek, Ck, Xk, Sk) => {
              const Tk = nk(ek);
              kk.fillStyle = Tk ? Uk : Ak, kk.globalAlpha = Tk ? .15 : Sk ? .035 : 0, kk.fillRect(24, Xk - vk / 2 + 1, 976, vk - 2), kk.globalAlpha = 1;
              const wk = Tk ? Uk : Ak;
              Rk(Gk.format(Ck), tk, Xk, 34, wk, Ik ? 80 : sk, Ik ? "center" : "right"), Rk(Jk ? String(ek.name).slice(0, 64) : "Player", Wk, Xk, 34, wk, Hk);
              const ik = Gk.format(ek.value);
              Rk(kk.measureText(ik).width > 304 ? ek.value.toExponential(6) : ik, 992, Xk, 34, wk, 304, "right")
            };
          if (Zk)
            for (const [Xk, Sk] of fk.entries()) gk(Sk, Lk[Xk], 208 + (Xk + .5) * vk, Xk % 2 === 0);
          else {
            const kk = "error" === Kk.status,
              ek = kk ? "Couldn't load leaderboard" : "ready" === Kk.status ? "No scores yet" : "Loading leaderboard\u2026",
              Ck = kk ? "Trying again shortly" : "ready" === Kk.status ? "Be the first on the board!" : "Fetching the top players",
              Xk = (208 + mk) / 2;
            Rk(ek, 512, Xk - 28, 40, kk ? Sk.x.redUiText : Ak, 960, "center"), Rk(Ck, 512, Xk + 27, 30, yk, 960, "center")
          }
          const Nk = mk + Vk * vk / 2;
          if (null === Dk) lk(Nk);
          else {
            const ek = null === bk ? 0 : bk.tied - 1,
              Ck = `YOUR RANK #${Gk.format(Dk)}${null===bk?"":` of ${Gk.format(bk.total)}`}`;
            kk.font = "bold 36px 'Jetbrains Mono', monospace";
            const Xk = Math.max(20, Math.min(36, Math.floor(34560 / kk.measureText(Ck).width)));
            Rk(Ck, 512, Nk - (ek > 0 ? 15 : 0), Xk, Uk, 960, "center"), ek > 0 && Rk(`Tied with ${Gk.format(ek)} other${1===ek?"":"s"}`, 512, Nk + 24, 24, yk, 960, "center")
          }
          if (null === Qk) return;
          const Bk = Ok + ik * vk / 2;
          if (qk) Rk(`You're in the top ${Xk.k}!`, 512, Bk, 40, Uk, 960, "center");
          else if (0 === ak.length) Rk("You're not on this board yet", 512, Bk, 34, yk, 960, "center");
          else
            for (const [Xk, Sk] of ak.entries()) gk(Sk, zk[Xk], Ok + (Xk + .5) * vk, Xk % 2 === 0)
        }(kk, Yk, dk, wk.layoutHeight)
    }

    function Pk(kk, ek) {
      return Array.isArray(kk) ? kk.slice(0, ek).filter((kk => kk && Number.isFinite(kk.rank) && Number.isFinite(kk.value))) : []
    }

    function xk(kk, ek) {
      const Ck = [];
      let Xk = !1;
      return kk.forEach(((Sk, Tk) => {
        if (null !== ek && Sk.value === ek.value) return void Ck.push(ek.rank);
        const wk = Tk > 0 && Sk.value === kk[Tk - 1].value;
        wk || (Xk = 0 === Tk && 1 !== Sk.rank), Ck.push(wk && !Xk ? Ck[Tk - 1] : Sk.rank)
      })), Ck
    }
  },
  42341: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Rk,
      g: () => Zk,
      i: () => ak,
      j: () => qk
    });
    var Xk = Ck(42350),
      Sk = Ck(11530),
      Tk = Ck(11624),
      wk = Ck(42353),
      ik = Ck(42361),
      Gk = Ck(42363),
      Vk = Ck(11980),
      Yk = Ck(12103),
      dk = Ck(42370),
      uk = Ck(12327),
      Kk = Ck(11383),
      Qk = Ck(12565),
      Jk = Ck(42372),
      Pk = Ck(42379),
      xk = Ck(12585),
      ck = Ck(42388),
      Ak = Ck(42393),
      yk = Ck(156);
    const Uk = {
        redTeam: Tk.h,
        blueTeam: Pk.g,
        greenTeam: Ak.g,
        yellowTeam: xk.c,
        cyanTeam: Gk.c,
        whiteTeam: Kk.faPlus,
        pinkTeam: Yk.i,
        grayTeam: dk.f,
        blackTeam: Jk.e,
        orangeTeam: ck.e,
        lilacTeam: wk.d,
        purpleTeam: uk.e,
        magentaTeam: ik.f,
        brownTeam: Xk.g,
        limeTeam: Sk.faBolt,
        lightGrayTeam: Vk.f,
        lightBlueTeam: Qk.e
      },
      Rk = Object.fromEntries(Object.values(Uk).map((kk => [lk(kk), kk])));

    function lk(kk) {
      return `team-${kk.iconName}`
    }
    const pk = new Map;
    for (const [bk, rk] of Object.entries(Uk)) {
      const kk = lk(rk),
        ek = yk.x[bk];
      ek && pk.set(ek.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let nk = !1;
    const fk = new Set;

    function Zk(kk) {
      if (kk !== nk) {
        nk = kk;
        for (const kk of fk) kk()
      }
    }

    function ak(kk) {
      var ek;
      return "string" === typeof kk && nk && null !== (ek = pk.get(kk.toLowerCase())) && void 0 !== ek ? ek : null
    }

    function qk(kk) {
      return fk.add(kk), () => {
        fk.delete(kk)
      }
    }
  },
  42327: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => Vk,
      h: () => uk,
      i: () => dk,
      l: () => Kk
    });
    var Xk = Ck(12679),
      Sk = Ck(10553),
      Tk = Ck(42333),
      wk = Ck(1926);

    function ik(kk) {
      const [ek, Ck, , , Xk] = kk.icon;
      return {
        width: ek,
        height: Ck,
        path: "string" === typeof Xk ? Xk : Xk.join(" ")
      }
    }
    const Gk = new Map([
      ["trophy", ik(Xk.e)]
    ]);

    function Vk(kk) {
      var ek;
      return null !== (ek = Gk.get(kk)) && void 0 !== ek ? ek : null
    }
    const Yk = new Set(Sk.e.filter((kk => kk !== Tk.i)));

    function dk(kk, ek) {
      return Yk.has(kk) && !ek(kk)
    }

    function uk() {
      return void 0 !== (0, wk.e)("brands") && void 0 !== (0, wk.e)("solid")
    }

    function Kk(kk) {
      const ek = (0, wk.c)(kk, (0, wk.h)(kk));
      return ek ? ik(ek) : null
    }
  },
  42402: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      e: () => Gk,
      f: () => ik,
      i: () => Vk
    });
    var Xk = Ck(2770);
    let Sk = null,
      Tk = 0;
    const wk = new Set;

    function ik() {
      return Sk
    }

    function Gk() {
      return Tk
    }

    function Vk(kk) {
      Sk = kk, Tk++, (0, Xk.c)();
      for (const ek of wk) ek()
    }

    function Yk(kk) {
      wk.add(kk)
    }
  },
  42428: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => ik
    });
    var Xk = Ck(42431);
    let Sk = null,
      Tk = null;

    function wk() {
      return Sk ??= Ck.e(87).then((() => Ck(45330))).catch((kk => {
        throw Sk = null, kk
      })), Sk
    }

    function ik() {
      return Tk ??= Promise.all([wk(), (0, Xk.f)()]).then((kk => {
        let [ek] = kk;
        return ek
      }), (kk => {
        throw Tk = null, kk
      })), Tk
    }
  },
  42399: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Ce,
      c: () => Ge,
      f: () => Nk,
      j: () => Fk,
      n: () => oe,
      q: () => ke,
      r: () => ee,
      u: () => de,
      w: () => Bk,
      z: () => Ok
    });
    var Xk = Ck(8647),
      Sk = Ck(10558),
      Tk = Ck(40128),
      wk = Ck(6931),
      ik = Ck(6922),
      Gk = Ck(1926),
      Vk = Ck(42319),
      Yk = Ck(116),
      dk = Ck(1566),
      uk = Ck(42341),
      Kk = Ck(42402),
      Qk = Ck(156),
      Jk = Ck(42405);
    const Pk = "Jetbrains Mono",
      xk = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      ck = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Ak(kk) {
      return kk.split(",").map((kk => {
        const [ek, Ck = ek] = kk.slice(2).split("-");
        return [parseInt(ek, 16), parseInt(Ck, 16)]
      }))
    }
    const yk = {
        latin: Ak(xk),
        rest: Ak(ck)
      },
      Uk = new RegExp(`[${yk.rest.map((kk=>{let[ek,Ck]=kk;return`\\u{${ek.toString(16)}}-\\u{${Ck.toString(16)}}`})).join("")}]`, "u");

    function Rk(kk) {
      return ek => {
        console.warn(`[bloxd-wasm-client] the text font's ${kk} file did not load`, ek)
      }
    }
    const lk = ["latin", "rest"];
    const pk = new Set,
      nk = new Set;
    let fk = !1;
    var Zk = Ck(42428),
      ak = Ck(13002),
      qk = Ck(12400),
      bk = Ck(12572),
      rk = Ck(12707),
      Mk = Ck(12836),
      jk = Ck(12853),
      Lk = Ck(12870),
      zk = Ck(42327);
    const hk = {
        youtube: ak.e,
        "person-military-pointing": qk.h,
        sparkle: bk.f,
        user: rk.e,
        wifi: Mk.faWifi,
        wrench: jk.f,
        zap: Lk.i,
        ...uk.e
      },
      Dk = new Map(Object.entries(hk).map((kk => {
        let [ek, Ck] = kk;
        return [ek, (0, zk.c)(Ck)]
      })));
    let Ek = !1;
    const sk = new Set;
    const Ik = 397,
      tk = 1,
      Wk = {
        translate: kk => [kk],
        keyBindingText: kk => kk,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Hk = null,
      vk = 0,
      mk = "none";

    function Ok() {
      return vk
    }
    const gk = new Set;

    function Nk(kk) {
      return gk.add(kk), () => {
        gk.delete(kk)
      }
    }

    function Bk() {
      vk++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (pk.clear(), nk.clear(), fk = !1, mk = "all") : "none" === mk && (mk = "notBoards");
      for (const kk of gk) kk()
    }(0, uk.j)((() => {
      Bk(!1)
    })), (0, Gk.o)((() => {
      (function() {
        const kk = Ek;
        return Ek = !1, kk
      })() && Bk(!1)
    }));
    const Fk = new class {
      constructor(kk) {
        this.loaded = kk, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Pk, `url(${(0,Jk.e)()}) format("woff2")`, {
            unicodeRange: xk
          }).load().then((kk => {
            document.fonts.add(kk), this.land("latin")
          }), Rk("Latin"));
          const kk = new FontFace(Pk, `url(${(0,Jk.i)()}) format("woff2")`, {
            unicodeRange: ck,
            display: "swap"
          });
          document.fonts.add(kk), kk.loaded.then((() => {
            this.land("rest")
          }), Rk("rest")), this.rest = kk, this.restWanted && kk.load()
        }
        return this.latin
      }
      land(kk) {
        this.landed.add(kk), this.loaded(kk)
      }
      drawsWithout(kk, ek) {
        return !this.landed.has(kk) && ("latin" === kk || Uk.test(ek) || ek.includes("\\u"))
      }
      loadRest() {
        var kk;
        this.restWanted || (this.restWanted = !0, null === (kk = this.rest) || void 0 === kk || kk.load())
      }
      async untilLoadedFor(kk) {
        await this.load(), this.loadFor(kk), await document.fonts.load(`16px '${Pk}'`, kk).catch((ek => {
          console.warn("[bloxd-wasm-client] the text font did not load for", kk, ek)
        }))
      }
      loadFor(kk) {
        !this.restWanted && Uk.test(kk) && this.loadRest()
      }
    }((kk => {
      Bk(function(kk) {
        return pk.has(kk)
      }(kk))
    }));

    function ke(kk) {
      Object.assign(Wk, kk), Wk.loadsFontRest && Fk.loadRest(), Bk(!1)
    }

    function ee(kk) {
      if (kk === Hk) return;
      const ek = Hk;
      Hk = kk,
        function(kk) {
          if (fk) return !0;
          const ek = kk.flatMap((kk => null === kk ? [] : [(0, Qk.ec)(kk)]));
          for (const Ck of nk)
            for (const kk of ek)
              if (Ck.includes(kk)) return !0;
          return !1
        }([ek, kk]) && Bk()
    }

    function Ce(kk) {
      if ("none" === mk || null === kk) return;
      kk(Ik, "all" === mk ? 0 : tk, new Uint8Array(0)) && (mk = "none")
    }
    const Xe = new Map,
      Se = new Map;

    function oe() {
      Se.clear();
      for (const [kk, {
          image: ek
        }] of Xe) null !== ek && Se.set(kk, ek);
      Xe.clear(), Bk(!1)
    }

    function Te(kk, ek, Ck) {
      var Xk;
      const Sk = Ck ? `${kk}#${Ck.join(",")}` : kk,
        Tk = Xe.get(Sk);
      if (Tk) return Tk.image;
      const wk = {
        image: null !== (Xk = Se.get(Sk)) && void 0 !== Xk ? Xk : null
      };
      return Xe.set(Sk, wk), ek().then((async kk => {
        if (null === kk) return null;
        const ek = new Image;
        ek.crossOrigin = "anonymous", ek.src = kk, await ek.decode();
        const Xk = await createImageBitmap(ek);
        if (!Ck) return Xk;
        try {
          return function(kk, ek) {
            let [Ck, Xk, Sk] = ek;
            const Tk = (0, Vk.e)(kk.width, kk.height),
              {
                canvas: wk
              } = Tk;
            return Tk.drawImage(kk, 0, 0), Tk.globalCompositeOperation = "multiply", Tk.fillStyle = `rgb(${Ck}, ${Xk}, ${Sk})`, Tk.fillRect(0, 0, wk.width, wk.height), Tk.globalCompositeOperation = "destination-in", Tk.drawImage(kk, 0, 0), wk
          }(Xk, Ck)
        } finally {
          Xk.close()
        }
      })).then((kk => {
        Xe.get(Sk) === wk && Se.delete(Sk), kk !== wk.image && (wk.image = kk, Bk(!1))
      }), (ek => {
        console.warn(`[bloxd-wasm-client] text icon ${kk} did not load`, ek), Xe.get(Sk) === wk && (Xe.delete(Sk), Se.delete(Sk), null !== wk.image && Bk(!1))
      })), wk.image
    }(0, Kk.d)(oe);
    const we = new Set(Xk.e),
      ie = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Ge() {
      (0, Zk.i)().catch((() => {}))
    }

    function Ve(kk) {
      return we.has(kk) ? Te(`icon:${kk}`, (async () => {
        var ek, Ck;
        return null !== (ek = null === (Ck = (0, Kk.f)()) || void 0 === Ck ? void 0 : Ck.textureUrl(kk)) && void 0 !== ek ? ek : (await (0, Zk.e)()).ingameIconUrl(kk)
      })) : null
    }
    let Ye = "unasked";
    const de = {
      get canSeeRealPlayerNames() {
        return Yk.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Yk.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Hk
      },
      shownPlayerName: kk => (0, dk.e)(kk, Wk.hiddenNames),
      translate: (kk, ek) => {
        const Ck = "object" === typeof ek && null !== ek ? ek : void 0;
        return Wk.translate(kk, (0, dk.i)(Ck, Wk.hiddenNames))
      },
      keyBindingText: kk => Wk.keyBindingText(kk),
      socialBadge: kk => Wk.socialBadge(kk, Wk.hiddenNames),
      iconImage: function(kk) {
        if (we.has(kk)) return Ve(kk);
        if ("unasked" === Ye && (Ye = "loading", (0, ik.i)().then((() => {
            Ye = "in", Bk(!1)
          }), (kk => {
            Ye = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", kk)
          }))), "in" !== Ye) return null;
        const ek = (0, wk.d)(kk),
          Ck = void 0 === ek ? void 0 : (0, Tk.itemTypeNameOf)(ek);
        if ("Gun" === Ck) return null;
        const Xk = (0, ik.e)(kk),
          Gk = void 0 !== Ck && ie.has(Ck);
        if (Gk && void 0 === Xk) return null;
        const Vk = void 0 !== ek && "GrayscaleArmour" === (0, Tk.itemTypeOf)(ek) || Object.hasOwn(Sk.b, kk),
          Yk = null !== Xk && void 0 !== Xk ? Xk : kk;
        return Te(Gk ? `block:${Yk}` : `item:${Yk}`, (async () => {
          var kk, ek;
          const Ck = (0, Kk.f)(),
            Xk = await (0, Zk.i)();
          return null !== (kk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.textureUrl(Yk)) && void 0 !== ek ? ek : Xk.itemSpriteUrl(Yk)) && void 0 !== kk ? kk : Gk ? null : Xk.notFoundUrl()
        }), Vk ? (0, Sk.d)(kk) : void 0)
      },
      effectImage: Ve,
      rankIcon: function(kk) {
        const ek = Dk.get(kk);
        if (ek) return ek;
        const Ck = (0, zk.l)(kk);
        return Ck ? (Dk.set(kk, Ck), Ck) : ((0, zk.h)() ? sk.has(kk) || (sk.add(kk), console.warn(`[bloxd-wasm-client] unknown rank icon "${kk}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Ek = !0, null)
      },
      isItemName: kk => void 0 !== (0, wk.d)(kk),
      glyphsShown: kk => {
        Fk.loadFor(kk)
      },
      boardDrawn: (kk, ek) => {
        ! function(kk, ek, Ck) {
          for (const Xk of lk) Ck.drawsWithout(Xk, kk) && pk.add(Xk);
          !ek || fk || nk.has(kk) || (nk.add(kk), nk.size > 64 && (nk.clear(), fk = !0))
        }(kk, ek, Fk)
      }
    }
  },
  42405: (kk, ek, Ck) => {
    function Xk() {
      return Ck(42412)
    }

    function Sk() {
      return Ck(42420)
    }

    function Tk(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    Ck.d(ek, {
      d: () => Tk,
      e: () => Xk,
      i: () => Sk
    })
  },
  42309: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  42312: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Oe,
      i: () => Le,
      j: () => De
    });
    var Xk = Ck(42396),
      Sk = Ck(8485),
      Tk = Ck(2417),
      wk = Ck(42319);
    const ik = 32;

    function Gk(kk) {
      return Array.from(kk).length
    }

    function Vk(kk) {
      const ek = [""];
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Xk = "";
      const Sk = () => {
        ek.push(""), Ck = 0, Xk = ""
      };
      for (const Tk of kk.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Tk)) Sk();
        else if (/^\s+$/.test(Tk)) Xk += Tk;
      else if (Tk.length > 0) {
        const kk = Array.from(Tk);
        Ck > 0 && Ck + Xk.length + kk.length > ik && Sk(), ek[ek.length - 1] += Xk, Ck += Xk.length, Xk = "";
        for (const Xk of kk) Ck >= ik && Sk(), ek[ek.length - 1] += Xk, Ck++
      }
      return ek[ek.length - 1] += Xk, ek
    }
    var Yk = Ck(413),
      dk = Ck(447),
      uk = Ck(2972),
      Kk = Ck(2968),
      Qk = Ck(42327);
    const Jk = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Pk = 41;

    function xk(kk) {
      return (0, uk.o)(kk.size, kk.face)
    }

    function ck(kk) {
      return "object" === typeof kk && null !== kk
    }

    function Ak(kk, ek) {
      const Ck = "number" === typeof kk ? kk : "string" === typeof kk ? Number(kk.replace("px", "")) : NaN;
      return Number.isFinite(Ck) && Ck > 0 ? Ck : ek
    }

    function yk(kk) {
      return ck(kk) ? kk : void 0
    }

    function Uk(kk) {
      const ek = "number" === typeof kk ? Yk.s[kk] : kk;
      return "string" === typeof ek && Object.hasOwn(Yk.k, ek) ? Yk.k[ek] : void 0
    }

    function Rk(kk, ek) {
      return "string" === typeof kk ? kk : ck(kk) ? "string" === typeof kk.translationKey ? ek.translate(kk.translationKey, kk.params).map((kk => "string" === typeof kk ? kk : kk.icon)).join("") : "string" === typeof kk.entityName ? ek.shownPlayerName(kk.entityName) : "" : void 0 === kk || null === kk ? "" : String(kk)
    }

    function lk(kk, ek, Ck, Xk) {
      if (!Array.isArray(kk)) return [];
      const Sk = [];
      for (const Yk of kk) {
        var Tk, wk, ik, Gk, Vk;
        if (ck(Yk) && "chatTag" in Yk) {
          Sk.push({
            kind: "rank",
            rank: Yk
          });
          continue
        }
        if (ck(Yk) && "icon" in Yk && !("mainRGB" in Yk)) {
          const kk = yk(Yk.style);
          Sk.push({
            kind: "icon",
            icon: String(Yk.icon),
            size: Ak(null === kk || void 0 === kk ? void 0 : kk.fontSize, Jk.DEFAULT_FONT_SIZE),
            colour: (0, dk.zc)(kk),
            opacity: (0, uk.j)(null === kk || void 0 === kk ? void 0 : kk.opacity)
          });
          continue
        }
        if (ck(Yk) && (0, dk.Ub)(Yk)) {
          const kk = Yk;
          Sk.push({
            kind: "bar",
            bar: kk,
            ...(0, uk.x)(kk, ek)
          });
          continue
        }
        let kk, Kk;
        ck(Yk) && (0, dk.Qb)(Yk) ? (kk = Ck.keyBindingText(String(Yk.action)), Kk = yk(Yk.style)) : ck(Yk) && "str" in Yk ? (kk = Yk.str, Kk = yk(Yk.style)) : (kk = Yk, Kk = ck(Yk) && "entityName" in Yk ? {
          color: (0, dk.zc)(yk(Yk.style))
        } : void 0);
        const Qk = Ak(null === (Tk = Kk) || void 0 === Tk ? void 0 : Tk.fontSize, ek),
          Pk = null !== (wk = (0, dk.zc)(Kk)) && void 0 !== wk ? wk : Xk,
          xk = {
            fontWeight: null === (ik = Kk) || void 0 === ik ? void 0 : ik.fontWeight,
            fontStyle: null === (Gk = Kk) || void 0 === Gk ? void 0 : Gk.fontStyle
          },
          Uk = (0, uk.j)(null === (Vk = Kk) || void 0 === Vk ? void 0 : Vk.opacity);
        if (ck(kk) && "string" === typeof kk.translationKey) {
          const ek = Ck.translate(kk.translationKey, kk.params);
          if (ek.some((kk => "string" !== typeof kk))) {
            for (const kk of ek) Sk.push("string" === typeof kk ? {
              kind: "text",
              text: kk,
              size: Qk,
              colour: Pk,
              face: xk,
              opacity: Uk
            } : {
              kind: "icon",
              icon: kk.icon,
              size: Qk,
              opacity: Uk
            });
            continue
          }
        }
        Sk.push({
          kind: "text",
          text: Rk(kk, Ck),
          size: Qk,
          colour: Pk,
          face: xk,
          opacity: Uk
        })
      }
      return Sk
    }

    function pk(kk) {
      return void 0 !== kk && "rank" !== kk.kind
    }

    function nk(kk, ek) {
      const Ck = pk(kk),
        Xk = pk(ek);
      return void 0 === kk && !Xk || !Ck && void 0 === ek ? 0 : Ck !== Xk ? .5 * Jk.HORIZONTAL_PADDING : 0
    }

    function fk(kk) {
      return "bar" === kk.kind ? kk.height : "rank" === kk.kind ? Jk.DEFAULT_FONT_SIZE : kk.size
    }

    function Zk(kk, ek, Ck) {
      return "icon" === kk.kind ? kk.size : "bar" === kk.kind ? kk.width : "rank" === kk.kind ? kk.rank.icon === Yk.l ? Kk.c + Jk.HORIZONTAL_PADDING : function(kk, ek) {
        const Ck = ek.rankIcon(kk.rank.icon);
        return Ck ? Pk * (Ck.width / Ck.height) : Pk
      }(kk, Ck) + Jk.HORIZONTAL_PADDING : (Ck.glyphsShown(kk.text), ek.font = xk(kk), ek.measureText(kk.text).width)
    }

    function ak(kk, ek, Ck) {
      if (0 === kk.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Xk = 0;
      for (const wk of kk) Xk = Math.max(Xk, fk(wk));
      const Sk = [];
      let Tk = nk(void 0, kk[0]);
      for (let wk = 0; wk < kk.length; wk++) {
        const Xk = Tk;
        Tk += Zk(kk[wk], ek, Ck), Tk += nk(kk[wk], kk[wk + 1]), Sk.push({
          x: Xk,
          width: Tk - Xk
        })
      }
      return {
        width: Tk,
        height: Xk + Jk.VERTICAL_PADDING,
        sizes: Sk
      }
    }

    function qk(kk, ek, Ck, Xk, Sk, Tk, wk) {
      ek += nk(void 0, kk[0]);
      for (let ik = 0; ik < kk.length; ik++) {
        const Gk = bk(kk[ik], ek, Ck, Xk, Sk, Tk, wk);
        ek += 0 === Gk ? 0 : Gk + nk(kk[ik], kk[ik + 1])
      }
    }

    function bk(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
      var Gk;
      if ("icon" === kk.kind) {
        var Vk;
        const Xk = Ck + Jk.VERTICAL_PADDING / 2,
          ik = null !== (Vk = kk.opacity) && void 0 !== Vk ? Vk : 1,
          Gk = (0, Qk.g)(kk.icon);
        var dk;
        if (Gk) return Lk(Gk, ek, Xk, kk.size, null !== (dk = kk.colour) && void 0 !== dk ? dk : "white", ik, Sk), kk.size;
        if ((0, Qk.i)(kk.icon, Tk.isItemName)) {
          const Ck = Tk.rankIcon(kk.icon);
          var ck;
          if (Ck) Lk(Ck, ek, Xk, kk.size, null !== (ck = kk.colour) && void 0 !== ck ? ck : "white", ik, Sk);
          return kk.size
        }
        const Yk = Tk.iconImage(kk.icon);
        return Yk && wk.push({
          image: Yk,
          x: ek,
          y: Xk,
          size: kk.size,
          opacity: ik
        }), kk.size
      }
      if ("bar" === kk.kind) return (0, uk.q)(Sk, kk.bar, {
        x: ek,
        y: Ck + (Xk - kk.height) / 2,
        width: kk.width,
        height: kk.height
      }), kk.width;
      if ("rank" === kk.kind) {
        const wk = null !== ik && void 0 !== ik ? ik : Zk(kk, Sk, Tk);
        return function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          var ik, Gk;
          const {
            rank: Vk
          } = kk;
          if (Vk.icon === Yk.l) return void(0, Kk.e)(Tk, ek, Ck, Xk, Sk, ((kk, ek, Ck, Xk, Sk, wk) => {
            zk(Tk, kk, ek, Ck, Xk, Sk, wk)
          }));
          Tk.fillStyle = Vk.mainRGB, Tk.fillRect(ek, Ck, Xk, Sk);
          const dk = wk.rankIcon(Vk.icon);
          if (!dk) return;
          const uk = Pk / dk.height,
            Qk = ek + (Xk - dk.width * uk) / 2,
            Jk = Ck + (Sk - Pk) / 2;
          zk(Tk, new Path2D(dk.path), Qk, Jk, uk, (null === (ik = Vk.nameTag) || void 0 === ik ? void 0 : ik.iconRGB) || "white", (null === (Gk = Vk.nameTag) || void 0 === Gk ? void 0 : Gk.iconShadowRGB) || "black")
        }(kk, ek, Ck, wk, Xk, Sk, Tk), wk
      }
      if (0 === kk.text.length) return 0;
      const Ak = xk(kk);
      Sk.font = Ak;
      const yk = null !== ik && void 0 !== ik ? ik : Sk.measureText(kk.text).width;
      return (0, uk.C)(Sk, null !== (Gk = kk.opacity) && void 0 !== Gk ? Gk : 1, (() => {
        var Tk;
        ! function(kk, ek, Ck, Xk, Sk, Tk) {
          const wk = Jk.TEXT_SHADOW_WIDTH;
          Tk.font = Xk, Tk.fillStyle = "black";
          for (const ik of [-1, 1])
            for (const Xk of [-1, 1]) Tk.fillText(kk, ek + wk * ik, Ck + wk * Xk);
          Tk.fillStyle = Sk, Tk.fillText(kk, ek, Ck)
        }(kk.text, ek, rk(Ck, Xk), Ak, null !== (Tk = kk.colour) && void 0 !== Tk ? Tk : "white", Sk)
      })), yk
    }

    function rk(kk, ek) {
      return kk + ek - Jk.VERTICAL_PADDING + 5
    }

    function Mk(kk, ek, Ck, Xk) {
      const Sk = rk(ek, Ck);
      let Tk = ek + Ck;
      for (const wk of kk) "text" === wk.kind && wk.text.length > 0 && (Xk.font = xk(wk), Tk = Math.max(Tk, Sk + Math.ceil(Xk.measureText(wk.text).actualBoundingBoxDescent) + Jk.TEXT_SHADOW_WIDTH + 1));
      return Tk
    }

    function jk(kk, ek) {
      for (const {
          image: Ck,
          x: Xk,
          y: Sk,
          size: Tk,
          opacity: wk
        }
        of kk) ek.imageSmoothingEnabled = !1, (0, uk.C)(ek, wk, (() => {
        ek.drawImage(Ck, Xk, Sk, Tk, Tk)
      }))
    }

    function Lk(kk, ek, Ck, Xk, Sk, Tk, wk) {
      const ik = Xk / Math.max(kk.width, kk.height);
      (0, uk.C)(wk, Tk, (() => {
        zk(wk, new Path2D(kk.path), ek + (Xk - kk.width * ik) / 2, Ck + (Xk - kk.height * ik) / 2, ik, Sk, "black")
      }))
    }

    function zk(kk, ek, Ck, Xk, Sk, Tk, wk) {
      const ik = Jk.TEXT_SHADOW_WIDTH;
      for (const Gk of [-1, 1])
        for (const Tk of [-1, 1]) hk(kk, ek, Ck + ik * Gk, Xk + ik * Tk, Sk, wk);
      hk(kk, ek, Ck, Xk, Sk, Tk)
    }

    function hk(kk, ek, Ck, Xk, Sk, Tk) {
      kk.save(), kk.translate(Ck, Xk), kk.scale(Sk, Sk), kk.fillStyle = Tk, kk.fill(ek), kk.restore()
    }

    function Dk(kk, ek, Ck) {
      const Xk = "object" === typeof kk && null !== kk ? kk : {},
        Sk = function(kk, ek, Ck) {
          if (!Array.isArray(kk) || 0 === kk.length) return [];
          const Xk = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Tk of lk(kk, Jk.DEFAULT_FONT_SIZE, Ck)) {
            if ("text" !== Tk.kind) {
              Xk[Xk.length - 1].items.push({
                content: Tk,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Tk.text.length) continue;
            const kk = Xk[Xk.length - 1].items.reduce(((kk, ek) => kk + ("text" === ek.content.kind ? Gk(ek.content.text) : ek.chars)), 0);
            Vk(Tk.text, kk).forEach(((kk, ek) => {
              ek > 0 && Xk.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), kk.length > 0 && Xk[Xk.length - 1].items.push({
                content: {
                  ...Tk,
                  text: kk
                },
                chars: kk.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Sk = Jk.VERTICAL_PADDING / 2;
          for (const Tk of Xk) {
            if (0 === Tk.items.length) continue;
            const {
              width: kk,
              height: Xk,
              sizes: wk
            } = ak(Tk.items.map((kk => kk.content)), ek, Ck);
            Tk.items.forEach(((kk, ek) => {
              kk.size = wk[ek]
            })), Tk.width = kk, Tk.height = Xk, Tk.y = Sk, Sk += Xk + Jk.LINE_SPACING
          }
          return Xk
        }(Xk.content, ek, Ck);
      let Tk = 0,
        wk = Jk.VERTICAL_PADDING,
        ik = 0;
      for (const Gk of Sk) {
        Tk = Math.max(Tk, Gk.width + 2 * Jk.HORIZONTAL_PADDING), wk += Gk.height + Jk.LINE_SPACING;
        for (const kk of Gk.items) ik += kk.chars
      }
      const Yk = "string" === typeof Xk.backgroundColor ? Xk.backgroundColor : "#22283b";
      return {
        width: Tk,
        height: wk,
        chars: ik,
        draw: (kk, ek) => {
          const Xk = [];
          if (kk.fillStyle = Yk, kk.fillRect(0, 0, Tk, wk), null === ek)
            for (const Tk of Sk) Tk.items.length > 0 && qk(Tk.items.map((kk => kk.content)), 0, Tk.y, Tk.height, kk, Ck, Xk);
          else {
            let Tk = 0;
            for (const wk of Sk)
              for (const Sk of wk.items) {
                if (Tk >= ek) break;
                bk("text" === Sk.content.kind ? {
                  ...Sk.content,
                  text: Sk.content.text.substring(0, ek - Tk)
                } : Sk.content, Sk.size.x, wk.y, wk.height, kk, Ck, Xk, Sk.size.width), Tk += Sk.chars
              }
          }
          jk(Xk, kk)
        }
      }
    }
    const Ek = [{
      healthFraction: .25,
      colour: "#ff0000"
    }, {
      healthFraction: .5,
      colour: "#ffaa00"
    }, {
      healthFraction: 1,
      colour: "#00ff00"
    }];

    function sk(kk, ek) {
      const Ck = null === kk || void 0 === kk ? void 0 : kk.foregroundColour;
      if ("string" === typeof Ck) return Ck;
      const Xk = [...Array.isArray(Ck) && Ck.length > 0 ? Ck : Ek].sort(((kk, ek) => kk.healthFraction - ek.healthFraction)),
        Sk = Xk.find((kk => ek <= kk.healthFraction));
      return (null !== Sk && void 0 !== Sk ? Sk : Xk[Xk.length - 1]).colour
    }

    function Ik(kk, ek) {
      const Ck = ["#000000", "#ffffff"].map((Ck => (ek.fillStyle = Ck, ek.fillStyle = kk, ek.fillStyle)));
      return Ck[0] === Ck[1] && /^#[0-9a-f]{6}$/.test(Ck[0]) ? parseInt(`${Ck[0].slice(1)}ff`, 16) : null
    }

    function tk(kk) {
      return "number" === typeof kk ? Math.max(0, Math.min(1, kk)) : null
    }
    const Wk = '],"health":';
    var Hk = Ck(8647),
      vk = Ck(1573),
      mk = Ck(2975);
    const Ok = "#22283b",
      gk = "#1a1e2d",
      Nk = 10,
      Bk = 3,
      Fk = 3;
    var ke = Ck(2827),
      ee = Ck(42341);
    const Ce = 64,
      Xe = 69;

    function Se(kk) {
      return "object" !== typeof kk || null === kk || Array.isArray(kk) ? void 0 : kk
    }
    const oe = new Set(Hk.e);

    function Te(kk, ek) {
      return "string" === typeof kk ? Ak(kk, ek) : ek
    }

    function we(kk) {
      return Te(kk.width, Bk)
    }

    function ie(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = kk.applyTo) && void 0 !== Ck ? Ck : "both";
      return "both" === Xk || Xk === ek
    }

    function Ge(kk) {
      const ek = we(kk);
      return "glow" === kk.style ? ek * Fk : Math.ceil(ek / 2) + 1
    }

    function Ve(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = null !== (Xk = Se(kk.info)) && void 0 !== Xk ? Xk : {},
        wk = "string" === typeof kk.name ? kk.name : "",
        ik = Tk.subtitle;
      if (Array.isArray(Tk.content) && 0 === Tk.content.length && !(Array.isArray(ik) && ik.length > 0)) return null;
      const Gk = "number" === typeof kk.hideNameSeed ? kk.hideNameSeed : null,
        Vk = "" === wk || !0 === kk.mesh ? wk : (0, vk.e)(wk, !Ck.canSeeRealPlayerNames, Gk);
      if (!Vk && !Tk.content) return null;
      const dk = "string" === typeof kk.colour ? kk.colour : "default",
        Kk = Object.hasOwn(Yk.r, dk) ? Yk.r[dk] : void 0,
        Qk = Tk.content ? lk(Tk.content, Jk.DEFAULT_FONT_SIZE, Ck, Kk) : [{
          kind: "text",
          text: Vk,
          size: Jk.DEFAULT_FONT_SIZE,
          colour: Kk
        }],
        Pk = [],
        xk = "boolean" === typeof kk.player ? kk.player : Array.isArray(kk.ranks),
        ck = xk ? (0, ee.i)(Tk.backgroundColor) : null;
      ck && Pk.push({
        kind: "rank",
        rank: ck
      });
      for (const Yk of Array.isArray(kk.ranks) ? kk.ranks : []) {
        const kk = Uk(Yk);
        null !== kk && void 0 !== kk && kk.nameTag && kk.visible && Pk.push({
          kind: "rank",
          rank: kk
        })
      }
      Pk.push(...Qk);
      const Ak = xk && "" !== wk ? Ck.socialBadge(wk) : null;
      null !== Ak && Pk.push({
        kind: "rank",
        rank: ke.h[Ak]
      }), "number" === typeof kk.ki && Pk.push({
        kind: "text",
        text: ` ${kk.ki}m`,
        size: Jk.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const yk = ik ? lk(ik, Jk.DEFAULT_SUBTITLE_FONT_SIZE, Ck) : null,
        Rk = Se(Tk.healthbar),
        pk = Se(Tk.border),
        nk = Array.isArray(kk.effects) ? kk.effects.filter((kk => "string" === typeof kk && oe.has(kk))) : [],
        fk = ak(Pk, ek, Ck),
        Zk = ak(null !== yk && void 0 !== yk ? yk : [], ek, Ck),
        bk = {
          width: Jk.EFFECT_ICON_SIZE * nk.length,
          height: nk.length > 0 ? Jk.EFFECT_ICON_SIZE : 0
        },
        rk = pk && ie(pk, "nametag") ? Ge(pk) : 0,
        Lk = Te(null === Rk || void 0 === Rk ? void 0 : Rk.height, Nk),
        zk = pk && ie(pk, "healthbar") ? Ge(pk) : 0,
        hk = "never" === (null !== (Sk = null === Rk || void 0 === Rk ? void 0 : Rk.display) && void 0 !== Sk ? Sk : "onDamage") ? 0 : Lk + zk,
        Dk = Math.max(bk.height, rk),
        Ek = Math.max(Jk.VERTICAL_PADDING, hk, rk);
      let tk = Math.max(fk.width, Zk.width, bk.width);
      if (pk) {
        const kk = Ge(pk) + Jk.HORIZONTAL_PADDING / 2;
        tk = Math.max(tk, Math.max(fk.width, Zk.width) + Jk.HORIZONTAL_PADDING + 2 * kk)
      }
      const Wk = fk.height + Zk.height + Dk + Ek,
        Hk = fk.width + Jk.HORIZONTAL_PADDING,
        Bk = Zk.width + Jk.HORIZONTAL_PADDING,
        Ve = Math.max(Hk, Bk),
        Ye = (tk - Ve) / 2,
        de = Math.max(bk.height, rk),
        ue = {
          y: Wk - Lk - zk,
          height: Lk
        },
        Ke = kk => ({
          filled: Math.round(Ve * kk),
          fill: sk(Rk, kk),
          back: null === Rk || void 0 === Rk ? void 0 : Rk.backgroundColour
        });
      let Qe = !1;
      const Je = kk => (Qe &&= null !== kk, kk),
        Pe = {
          ...Ck,
          iconImage: kk => Je(Ck.iconImage(kk)),
          effectImage: kk => Je(Ck.effectImage(kk))
        };
      let xe = null;
      return {
        width: tk,
        height: Wk,
        draw: (kk, ek) => {
          Qe = !0;
          const Ck = [],
            Xk = {
              x: Ye,
              y: de,
              width: Ve,
              height: fk.height
            };
          if ((0, uk.t)(kk, Tk.backgroundColor, Xk, Ok), qk(Pk, (tk - Hk) / 2 + Jk.HORIZONTAL_PADDING / 2, de, fk.height, kk, Pe, Ck), yk) {
            const ek = de + fk.height,
              Xk = {
                x: Ye,
                y: ek,
                width: Ve,
                height: Zk.height
              };
            (0, uk.t)(kk, Tk.subtitleBackgroundColor, Xk, gk), qk(yk, (tk - Bk) / 2 + Jk.HORIZONTAL_PADDING / 2, ek, Zk.height, kk, Pe, Ck)
          }
          let Sk = null;
          if (null !== ek) {
            const {
              filled: Ck,
              fill: Xk,
              back: Tk
            } = Ke(ek);
            Tk && (kk.fillStyle = Tk, kk.fillRect(Ye, ue.y, Ve, ue.height)), kk.fillStyle = Xk, kk.fillRect(Ye, ue.y, Ck, ue.height), Sk = {
              x: Ye,
              y: ue.y,
              width: Ve,
              height: ue.height
            }
          }
          if (pk) {
            const ek = [];
            ie(pk, "nametag") && ek.push({
              x: Ye,
              y: de,
              width: Ve,
              height: fk.height + (yk ? Zk.height : 0)
            }), Sk && ie(pk, "healthbar") && ek.push(Sk), ek.length > 0 && function(kk, ek, Ck) {
              const Xk = we(ek),
                Sk = Xk / 2,
                Tk = kk => kk.width > 0 && kk.height > 0,
                wk = Ck.map((kk => ({
                  x: kk.x + Sk,
                  y: kk.y + Sk,
                  width: kk.width - Xk,
                  height: kk.height - Xk
                }))).filter(Tk);
              if (0 === wk.length) return;
              const ik = ek => {
                const Ck = ek.filter(Tk);
                if (0 !== Ck.length) {
                  kk.beginPath();
                  for (const ek of Ck) kk.rect(ek.x, ek.y, ek.width, ek.height);
                  kk.stroke()
                }
              };
              if (kk.save(), (0, uk.z)(kk, "strokeStyle", (0, uk.k)(kk, ek.colour, (0, uk.g)(wk), "black"), "black"), kk.lineWidth = Xk, kk.lineJoin = "round", "glow" === ek.style) {
                var Gk;
                (0, uk.z)(kk, "shadowColor", null !== (Gk = (0, mk.g)(ek.colour)) && void 0 !== Gk ? Gk : "black", "black"), kk.shadowBlur = Xk * Fk, ik(wk), ik(wk)
              } else if ("double" === ek.style) {
                ik(wk);
                const kk = Xk + 2;
                ik(wk.map((ek => ({
                  x: ek.x + kk,
                  y: ek.y + kk,
                  width: ek.width - 2 * kk,
                  height: ek.height - 2 * kk
                }))))
              } else ik(wk);
              kk.restore()
            }(kk, pk, ek)
          }
          jk(Ck, kk);
          for (let Tk = 0; Tk < nk.length; Tk++) {
            const ek = Pe.effectImage(nk[Tk]);
            ek && (kk.imageSmoothingEnabled = !1, kk.drawImage(ek, 5 + Xe * Tk, 5, Ce, Ce))
          }
        },
        bar: (kk, ek) => {
          const {
            y: Ck
          } = ue, Xk = Math.round(Ye);
          if (!Qe || pk || "never" === (null === Rk || void 0 === Rk ? void 0 : Rk.display) || Math.abs(Xk - Ye) > 1e-6 || !Number.isInteger(Ck) || !Number.isInteger(Wk)) return null;
          if (Lk <= 0 || Xk > 0 || Xk + Ve < Math.ceil(tk)) return null;
          if (xe ??= Math.max(Mk(Pk, de, fk.height, ek), Mk(null !== yk && void 0 !== yk ? yk : [], de + fk.height, Zk.height, ek)), !(xe <= Ck)) return null;
          const Sk = {
            top: Ck,
            rows: Lk
          };
          if (null === kk) return {
            ...Sk,
            split: 0,
            fill: 0,
            back: 0
          };
          const Tk = Ke(kk),
            wk = Ik(Tk.fill, ek),
            ik = Tk.back ? Ik(Tk.back, ek) : 0;
          return null === wk || null === ik ? null : {
            ...Sk,
            split: Math.max(0, Xk + Tk.filled),
            fill: wk,
            back: ik
          }
        }
      }
    }
    var Ye = Ck(745);

    function de(kk) {
      const ek = /(\d*\.?\d+)px/.exec(kk);
      return ek ? Number(ek[1]) : null
    }

    function ue(kk) {
      return kk.split(/[\s,]+/).pop()
    }
    let Ke = !1;
    const Qe = {
        debug: !1,
        align: "center",
        vAlign: "middle",
        fontSize: 14,
        fontWeight: "",
        fontStyle: "",
        fontVariant: "",
        font: "Arial",
        lineHeight: null,
        justify: !1,
        drawText: function(kk, ek, Ck, Xk, Sk, Tk) {
          if (Sk <= 0 || Tk <= 0 || this.fontSize <= 0) return {
            height: 0
          };
          const {
            contextPx: wk,
            scale: ik
          } = this.setFont(kk);
          if (1 !== ik) {
            kk.save();
            try {
              return kk.scale(ik, ik), {
                height: this.drawLines(kk, ek, Ck / ik, Xk / ik, Sk / ik, Tk / ik, wk).height * ik
              }
            } finally {
              kk.restore()
            }
          }
          return this.drawLines(kk, ek, Ck, Xk, Sk, Tk, wk)
        },
        setFont: function(kk) {
          const {
            fontStyle: ek,
            fontVariant: Xk,
            fontWeight: Sk,
            fontSize: Tk,
            font: wk
          } = this, ik = [ek, Xk, Sk, `${Tk}px`, wk].filter(Boolean).join(" "), Gk = [
            [Sk, `${Tk}px`, ue(wk)].filter(Boolean).join(" "), `${Tk}px sans-serif`
          ], Vk = kk.font, Yk = function(kk, ek, Ck) {
            for (const Xk of ek) {
              kk.font = Xk;
              const ek = de(kk.font),
                Sk = ue(Xk);
              if (null !== ek && Math.abs(ek - Ck) <= .5 && kk.font.toLowerCase().includes(Sk.toLowerCase())) return Xk
            }
            return null
          }(kk, [ik, ...Gk], Tk);
          Yk !== ik && function(kk, ek, Xk) {
            Ke || (Ke = !0, Promise.resolve().then((() => Ck(1644))).then((Ck => {
              let {
                jy: Sk
              } = Ck;
              Sk(new Error("A canvas didn't take canvasTxt's font"), {
                font: kk,
                od: ek,
                drawnWith: null !== Xk && void 0 !== Xk ? Xk : "the kept font, scaled"
              })
            })).catch((() => {})))
          }(ik, Vk, Yk);
          const dk = de(kk.font);
          return null === Yk && null !== dk && dk > 0 ? {
            contextPx: dk,
            scale: Tk / dk
          } : {
            contextPx: Tk,
            scale: 1
          }
        },
        shrinkToFit: function(kk, ek, Ck, Xk) {
          const {
            scale: Sk
          } = this.setFont(kk), Tk = ek => ek.split("\n").reduce(((ek, Ck) => Math.max(ek, kk.measureText(Ck).width * Sk)), 0);
          if (Tk((0, Ye.L)(ek)) <= Ck) return 1;
          const {
            text: wk,
            rows: ik,
            rowHeight: Gk
          } = this.wrapLines(kk, ek, Ck / Sk), Vk = wk.split("\n"), Yk = kk => (kk + 1) * Gk * Sk, dk = kk => "" !== kk.trim(), uk = ik.findIndex(dk), Kk = [...ik].reverse().findIndex(dk), Qk = Yk(ik.length - 2 * uk) > Xk + .8 * this.fontSize, Jk = Yk(ik.length - 2 * Kk - 2) > Xk - .2 * this.fontSize;
          if (ik.length === Vk.length || !Qk && !Jk) return 1;
          const Pk = Vk.map((kk => kk.trim()));
          return 1 === new Set(Pk.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Ck / Tk(wk), Xk / Yk(Vk.length)))
        },
        drawLines: function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          const ik = Ck + Sk,
            Gk = Xk + Tk;
          let Vk, Yk = Xk + Tk / 2 + wk / 2;
          "right" === this.align ? (Vk = ik, kk.textAlign = "right") : "left" === this.align ? (Vk = Ck, kk.textAlign = "left") : (Vk = Ck + Sk / 2, kk.textAlign = "center");
          const {
            rows: dk,
            rowHeight: uk
          } = this.wrapLines(kk, ek, Sk), Kk = uk * (dk.length - 1), Qk = Kk / 2;
          let Jk = Xk;
          "top" === this.vAlign ? Yk = Xk + wk : "bottom" === this.vAlign ? (Yk = Gk - Kk, Jk = Gk) : (Jk = Xk + Tk / 2, Yk -= Qk), dk.forEach((ek => {
            ek = ek.trim(), kk.fillText(ek, Vk, Yk), Yk += uk
          })), this.debug && (kk.lineWidth = 3, kk.strokeStyle = "#00909e", kk.strokeRect(Ck, Xk, Sk, Tk), kk.lineWidth = 2, kk.strokeStyle = "#f6d743", kk.beginPath(), kk.moveTo(Vk, Xk), kk.lineTo(Vk, Gk), kk.stroke(), kk.strokeStyle = "#ff6363", kk.beginPath(), kk.moveTo(Ck, Jk), kk.lineTo(ik, Jk), kk.stroke());
          return {
            height: Kk + uk
          }
        },
        wrapLines: function(kk, ek, Ck) {
          for (const wk of ek) {
            kk.measureText(wk).width >= Ck && (ek = ek.replace(wk, ""))
          }
          ek = (0, Ye.L)(ek);
          const Xk = [],
            Sk = ek.split("\n"),
            Tk = this.justify ? kk.measureText("\u200a").width : 0;
          return Sk.forEach((ek => {
            let Sk = kk.measureText(ek).width;
            if (Sk <= Ck) Xk.push(ek);
            else {
              let wk = ek;
              const ik = Ck;
              let Gk, Vk, Yk;
              for (Sk = kk.measureText(wk).width; Sk > ik;) {
                for (Gk = 0, Vk = 0, Yk = ""; Vk < ik;) Gk++, Yk = wk.substr(0, Gk), Vk = kk.measureText(Yk).width;
                Gk--, Yk = Yk.substr(0, Gk);
                const ek = Gk;
                if (" " !== wk.substr(Gk, 1)) {
                  for (;
                    " " !== wk.substr(Gk, 1) && 0 !== Gk;) Gk--;
                  0 === Gk && (Gk = ek), Yk = wk.substr(0, Gk)
                }
                Yk = this.justify ? this.justifyLine(kk, Yk, Tk, "\u200a", Ck) : Yk, wk = wk.substr(Gk), Sk = kk.measureText(wk).width, Xk.push(Yk)
              }
              Sk > 0 && Xk.push(wk)
            }
          })), {
            text: ek,
            rows: Xk,
            rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(kk, ek)
          }
        },
        getTextHeight: function(kk, ek) {
          const Ck = kk.textBaseline;
          kk.textBaseline = "bottom";
          const {
            actualBoundingBoxAscent: Xk
          } = kk.measureText(ek);
          return kk.textBaseline = Ck, Xk
        },
        justifyLine: function(kk, ek, Ck, Xk, Sk) {
          const Tk = ek.trim(),
            wk = kk.measureText(Tk).width,
            ik = Tk.split(/\s+/).length - 1,
            Gk = Math.floor((Sk - wk) / Ck);
          if (ik <= 0 || Gk <= 0) return Tk;
          const Vk = Math.floor(Gk / ik);
          let Yk = Gk - ik * Vk,
            dk = [];
          for (let uk = 0; uk < Vk; uk++) dk.push(Xk);
          dk = dk.join("");
          return Tk.replace(/\s+/g, (kk => {
            const ek = Yk > 0 ? dk + Xk : dk;
            return Yk--, kk + ek
          }))
        }
      },
      Je = 256,
      Pe = 1024,
      xe = {
        width: 1,
        height: 7 / 8
      };
    var ce = Ck(8490);
    const Ae = {
      leaderboard: ""
    };
    var ye = Ck(42399),
      Ue = Ck(42309);
    const Re = 2048,
      le = 256,
      pe = 10,
      ne = 4,
      fe = 65536,
      Ze = new TextDecoder;
    let ae = ye.u,
      qe = -1;
    const be = new Map,
      re = new Map;
    let Me = 0;
    const je = new TextEncoder;

    function Le(kk, ek) {
      const Ck = je.encode(JSON.stringify(ek)),
        Xk = new Uint8Array(Ck.length + 1);
      return Xk[0] = kk, Xk.set(Ck, 1), Xk
    }
    const ze = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        ki: null,
        hideNameSeed: null
      },
      he = [Le(Ue.c.Nametag, ze), Le(Ue.c.Nametag, {
        ...ze,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Le(Ue.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Xk.e.map(((kk, ek) => Le(Ue.c.Board, {
        shared: {
          text: "Ag",
          textSize: ek
        },
        w: 0,
        h: 0
      })))];

    function De(kk) {
      ye.j.load().then((() => {
        if (kk()) return;
        const ek = "undefined" === typeof document ? (0, wk.e)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        ek && function(kk) {
          const ek = he.map((ek => Oe(ek, kk)));
          Be(he[0], ge())
        }(ek.canvas)
      }))
    }
    let Ee = ye.z;

    function se() {
      be.clear(), re.clear()
    }

    function Ie(kk, ek) {
      const Ck = kk.get(ek);
      return void 0 !== Ck && (kk.delete(ek), kk.set(ek, Ck)), Ck
    }

    function te(kk, ek, Ck) {
      kk.set(ek, Ck), kk.size > le && kk.delete(kk.keys().next().value)
    }

    function We(kk, ek) {
      const {
        rest: Ck,
        health: Xk
      } = function(kk) {
        const ek = kk.lastIndexOf(Wk) + Wk.length,
          Ck = kk.indexOf(",", ek),
          Xk = kk.slice(ek, Ck),
          Sk = "null" === Xk ? null : Number(Xk);
        return ek < Wk.length || Ck < 0 || Number.isNaN(Sk) ? {
          rest: kk,
          health: tk(JSON.parse(kk).health)
        } : {
          rest: kk.slice(0, ek) + kk.slice(Ck),
          health: tk(Sk)
        }
      }(kk);
      let Sk = Ie(be, Ck);
      return void 0 === Sk && (Sk = Ve(JSON.parse(kk), ek, ae), te(be, Ck, Sk)), {
        layout: Sk,
        health: Xk
      }
    }

    function He(kk, ek, Ck) {
      if (kk === Ue.c.Nametag) {
        const {
          layout: kk,
          health: Xk
        } = We(ek, Ck);
        return kk && {
          width: kk.width,
          height: kk.height,
          draw: ek => {
            kk.draw(ek, Xk)
          }
        }
      }
      if (kk === Ue.c.MultilineText) {
        var Sk;
        const kk = JSON.parse(ek),
          Xk = JSON.stringify(null !== (Sk = kk.box) && void 0 !== Sk ? Sk : null),
          Tk = "number" === typeof kk.shown ? kk.shown : null;
        let wk = Ie(re, Xk);
        void 0 === wk && (wk = Dk(kk.box, Ck, ae), te(re, Xk, wk));
        const ik = null === Tk ? null : Math.min(Math.max(0, Math.floor(Tk)), wk.chars),
          Gk = wk;
        return {
          width: Gk.width,
          height: Gk.height,
          draw: kk => {
            Gk.draw(kk, ik)
          }
        }
      }
      if (kk === Ue.c.Board) return function(kk, ek) {
        var Ck;
        if (!ek.canSeePlayerWrittenText) return null;
        const {
          shared: Sk,
          w: Tk = 0,
          h: wk = 0
        } = kk, ik = !Tk;
        let Gk;
        if (ik) {
          var Vk, Yk;
          Gk = null !== (Vk = null === Sk || void 0 === Sk || null === (Yk = Sk.text) || void 0 === Yk ? void 0 : Yk.toString()) && void 0 !== Vk ? Vk : ""
        } else {
          if ("string" !== typeof(null === Sk || void 0 === Sk ? void 0 : Sk.text)) return null;
          Gk = Sk.text
        }
        if ("" === Gk.trim()) return null;
        const dk = null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.textSize) && void 0 !== Ck ? Ck : 0,
          uk = Xk.e[dk].ingameFontSize;
        let Kk = xe,
          Qk = Je;
        ik || (Gk = (0, Xk.p)(Gk, dk, Tk, wk), Kk = (0, Xk.u)(Tk, wk), Qk = Math.min(Je, Pe / Math.max(Kk.width, Kk.height)));
        const Jk = Math.round(Qk * Kk.width),
          Pk = Math.round(Qk * Kk.height),
          xk = Qk / Je;
        return {
          width: Jk,
          height: Pk,
          draw: kk => {
            Qe.fontSize = uk * xk, Qe.fontWeight = "bold", Qe.font = "'Jetbrains Mono', monospace";
            const ek = ik ? 1 : Qe.shrinkToFit(kk, Gk, Jk, Pk),
              Ck = xk * ek;
            Qe.fontSize = uk * Ck, Qe.drawText(kk, Gk, 0, (-10 - 7 * dk) * Ck, Jk, Pk)
          }
        }
      }(JSON.parse(ek), ae);
      if (kk === Ue.c.Leaderboard) return function(kk, ek, Ck) {
        var Xk;
        const Sk = (0, ce.m)(kk.opts, Ae),
          Tk = (0, ce.g)(Sk, Ck),
          wk = {
            top: (0, ce.j)(Sk, (0, ce.q)(kk.top)),
            around: null !== (Xk = kk.around) && void 0 !== Xk ? Xk : null,
            showPlayerText: ek.canSeePlayerWrittenText,
            localPlayerDbId: ek.localPlayerDbId
          };
        return {
          width: Tk.pixelWidth,
          height: Tk.pixelHeight,
          draw: kk => {
            const {
              a: ek,
              d: Ck
            } = kk.getTransform();
            (0, ce.d)(kk, Math.round(Tk.pixelWidth * ek), Math.round(Tk.pixelHeight * Ck), Tk, Sk, wk)
          }
        }
      }(JSON.parse(ek), ae, Re);
      throw new Error(`unknown text plane kind ${kk}`)
    }

    function ve(kk, ek) {
      Me < pe && (Me++, console.warn(`[bloxd-wasm-client] ${kk}`, ek))
    }
    const me = 2 ** Math.floor(Math.log2(Re));

    function Oe(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (kk.length < 2) return [0, 0];
        const Gk = (0, wk.c)(ek);
        if (!Gk) return [0, 0];
        const Vk = Ee();
        Vk !== qe && (qe = Vk, se());
        const [Yk] = kk, dk = Ze.decode(kk.subarray(1));
        Yk !== Ue.c.Board && Yk !== Ue.c.Leaderboard || (ae.boardDrawn(dk, Yk === Ue.c.Leaderboard), ae.canSeePlayerWrittenText && ae.glyphsShown(dk));
        const uk = Yk === Ue.c.Leaderboard && (0, Tk.n)("boards") ? performance.now() : null;
        let Kk;
        Gk.save();
        try {
          Kk = He(Yk, dk, Gk)
        } finally {
          Gk.restore()
        }
        if (null === Kk || !(Kk.width > 0 && Kk.height > 0)) return [0, 0];
        const Qk = Math.min(1, Re / Kk.width, Re / Kk.height),
          Jk = kk => Xk ? function(kk) {
            const ek = 2 ** Math.ceil(Math.log2(kk));
            return Math.min(me, ek - kk > kk - ek / 2 ? ek / 2 : ek)
          }(kk) : Math.min(Re, Math.ceil(kk * Qk)),
          [Pk, xk] = [Jk(Kk.width), Jk(Kk.height)];
        ! function(kk, ek, Ck, Xk, Sk) {
          const Tk = Math.max(kk.width, Ck),
            wk = Math.max(kk.height, Xk),
            ik = Sk || Tk * wk > Math.max(ne * Ck * Xk, fe),
            [Gk, Vk] = ik ? [Ck, Xk] : [Tk, wk];
          Gk === kk.width && Vk === kk.height ? ek.clearRect(0, 0, Gk, Vk) : (kk.width = Gk, kk.height = Vk)
        }(ek, Gk, Pk, xk, Ck), Gk.save();
        try {
          const [kk, ek] = Xk ? [Pk / Kk.width, xk / Kk.height] : [Qk, Qk];
          1 === kk && 1 === ek || Gk.scale(kk, ek), Kk.draw(Gk)
        } finally {
          Gk.restore()
        }
        if (null !== uk) try {
          (0, Sk.n)(dk, Pk, xk, performance.now() - uk)
        } catch (ik) {
          ve("could not count a leaderboard raster", ik)
        }
        return [Pk, xk]
      } catch (ik) {
        ve("could not raster a text plane", ik);
        try {
          ek.width = 1
        } catch {}
        return [0, 0]
      }
    }

    function ge() {
      return Ee() >>> 0
    }
    let Ne = null;

    function Be(kk, ek) {
      try {
        if (ek !== ge() || ek !== qe >>> 0) return null;
        if (Ne ??= (0, wk.e)(1, 1), !Ne) return null;
        const {
          layout: Ck,
          health: Xk
        } = We(Ze.decode(kk.subarray(1)), Ne);
        if (!Ck || Ck.width > Re || Ck.height > Re) return null;
        const Sk = Ck.bar(Xk, Ne);
        return Sk && Uint32Array.of(Sk.top, Sk.rows, Sk.split, Sk.fill, Sk.back)
      } catch (Ck) {
        return ve("could not work out a health bar", Ck), null
      }
    }
    Oe.barRows = Be, Oe.textStamp = ge
  },
  10558: (kk, ek, Ck) => {
    function Xk(kk) {
      let ek = Tk[kk];
      const Ck = kk.split(" ");
      if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
        const kk = Ck.join(" "),
          Xk = Sk[kk];
        Xk && (ek = Xk)
      }
      return ek
    }
    Ck.d(ek, {
      b: () => Tk,
      d: () => Xk
    });
    const Sk = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Tk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  42396: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => xk,
      F: () => ck,
      H: () => Uk,
      e: () => Sk,
      g: () => Qk,
      i: () => wk,
      j: () => Jk,
      n: () => yk,
      p: () => uk,
      r: () => Rk,
      s: () => Tk,
      u: () => Yk,
      v: () => dk,
      z: () => Ak
    });
    var Xk = Ck(2713);
    const Sk = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Tk(kk) {
      return (0, Xk.l)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function wk(kk, ek) {
      const {
        numLines: Ck,
        charsPerLine: Xk
      } = Sk[ek];
      return pk(kk, Ck, Xk, !1)
    }
    const ik = 7 / 8,
      Gk = .25,
      Vk = 8;

    function Yk(kk, ek) {
      return {
        width: Math.min(kk, Vk) - 2 * Gk,
        height: Math.min(ek, Vk) - 2 * Gk
      }
    }

    function dk(kk, ek, Ck) {
      const Xk = Yk(kk, ek),
        {
          numLines: Tk,
          charsPerLine: wk
        } = Sk[Ck];
      return {
        numLines: Math.max(1, Math.floor(Tk / ik * Xk.height)),
        charsPerLine: Math.max(1, Math.floor(wk * Xk.width))
      }
    }

    function uk(kk, ek, Ck, Xk) {
      const {
        numLines: Sk,
        charsPerLine: Tk
      } = dk(Ck, Xk, ek);
      return pk(kk, Sk, Tk, !1)
    }
    const Kk = Math.max(...Sk.map(((kk, ek) => {
        const {
          numLines: Ck,
          charsPerLine: Xk
        } = dk(Vk, Vk, ek);
        return Ck * (3 * Xk + 1)
      }))),
      Qk = (Math.max(17e3, Kk + 1e3), 32e3);

    function Jk(kk) {
      return kk.slice(0, Qk)
    }
    const Pk = 512e3,
      xk = 64,
      ck = Pk;

    function Ak(kk) {
      const ek = Math.max(0, ck - kk);
      return Math.min(Pk, ek)
    }

    function yk(kk, ek) {
      return kk.slice(0, Ak(ek))
    }
    const Uk = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Aw: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function Rk(kk, ek) {
      const {
        numLines: Ck,
        charsPerLine: Xk
      } = Uk[ek];
      return pk(kk, Ck, Xk, !1)
    }

    function lk(kk, ek) {
      var Ck;
      return (null !== (Ck = kk.codePointAt(ek)) && void 0 !== Ck ? Ck : 0) > 65535
    }

    function pk(kk, ek, Ck, Xk, Sk) {
      (Sk || Xk) && (kk = kk.slice(0, null !== Sk && void 0 !== Sk ? Sk : ek * Ck));
      const Tk = kk.split("\n");
      if (Tk.length > ek && Tk.splice(ek, Tk.length - ek), !Xk)
        for (let wk = 0; wk < Tk.length; wk++) {
          const kk = Tk[wk];
          if (kk.length > Ck) {
            const Xk = Ck > 1 && lk(kk, Ck - 1) ? Ck - 1 : Ck;
            Tk[wk] = kk.substring(0, Xk), Tk.length < ek && Tk.splice(wk + 1, 0, kk.substring(Xk))
          }
        }
      return Tk.join("\n")
    }
  },
  42333: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Jk,
      k: () => Qk,
      o: () => dk
    });
    var Xk = Ck(40283);
    const Sk = !1,
      Tk = 12e3,
      wk = 101,
      ik = Xk.c,
      Gk = (() => {
        const kk = (Tk / 1e3) ** (1 / (wk - 2)),
          ek = 1e3 / ik,
          Ck = [0, 0];
        for (let Xk = 2; Xk <= wk; Xk++) Ck.push(Ck[Xk - 1] + Math.round(ek * kk ** (Xk - 2)) * ik);
        return Ck
      })();

    function Vk(kk) {
      return kk < wk ? Gk[kk + 1] - Gk[kk] : Tk
    }

    function Yk(kk) {
      return kk <= wk ? Gk[Math.max(kk, 1)] : Gk[wk] + (kk - wk) * Tk
    }

    function dk(kk) {
      let ek;
      if (kk >= Gk[wk]) ek = wk + Math.floor((kk - Gk[wk]) / Tk);
      else
        for (ek = 1; Gk[ek + 1] <= kk;) ek++;
      return {
        level: ek,
        xpIntoLevel: kk - Yk(ek),
        xpForNextLevel: Vk(ek)
      }
    }
    const uk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Kk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Qk(kk) {
      return Kk[function(kk) {
        var ek;
        return (null !== (ek = uk.findLast((ek => {
          let [, Ck] = ek;
          return kk >= Ck
        }))) && void 0 !== ek ? ek : uk[0])[0]
      }(kk)]
    }
    const Jk = "trophy"
  },
  10553: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk
    });
    const Xk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Sk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  40283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = 10
  },
  8647: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk
    });
    const Xk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  42412: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42420: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);