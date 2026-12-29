export const id = 190;
export const ids = [190];
export const modules = {
  11033: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => qk,
      C: () => ak,
      D: () => bk,
      H: () => Ak,
      L: () => Rk,
      O: () => lk,
      Q: () => rk,
      T: () => pk,
      e: () => ck,
      i: () => Qk,
      j: () => nk,
      l: () => Jk,
      m: () => Uk,
      o: () => xk,
      q: () => Pk,
      t: () => Zk,
      w: () => yk,
      y: () => fk
    });
    var Xk = Ck(156),
      Sk = Ck(145),
      Tk = Ck(417),
      wk = Ck(10978),
      ik = Ck(132),
      Gk = Ck(135),
      Vk = Ck(10965),
      Yk = Ck(10942),
      dk = Ck(10953);
    const uk = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      Kk = {
        finalKills: {
          icon: "skull",
          labelKey: "postMatch:finalKills",
          shortLabelKey: "matchHistory:finalsShort"
        },
        bedKills: {
          icon: "bed",
          labelKey: "postMatch:bedsBroken",
          shortLabelKey: "matchHistory:bedsShort"
        }
      };

    function Qk(kk) {
      const ek = null === kk.team ? void 0 : (0, Xk.kb)(kk.team),
        Ck = void 0 === ek ? null : (0, dk.c)(ek);
      return {
        result: kk.result,
        resultKey: null === kk.result ? null : uk[kk.result],
        teamColour: Ck,
        teamName: null === Ck ? null : kk.team,
        place: kk.left ? null : kk.place,
        kd: (Tk = kk.kills, wk = kk.deaths, null === Tk || null === wk ? null : {
          kills: Tk,
          deaths: wk,
          ratio: 0 === wk ? 0 === Tk ? "0.00" : null : (Tk / wk).toFixed(2)
        }),
        stats: kk.stats.flatMap((kk => {
          const ek = (0, Sk.e)(Kk, kk.key);
          return void 0 === ek ? [] : [{
            key: kk.key,
            value: kk.value,
            ...ek
          }]
        })),
        award: kk.award,
        potg: null !== kk.potgEntityId,
        saved: kk.saved,
        left: kk.left
      };
      var Tk, wk
    }

    function Jk(kk) {
      return Array.isArray(null === kk || void 0 === kk ? void 0 : kk.entries)
    }

    function Pk(kk) {
      const ek = kk,
        Ck = null === ek || void 0 === ek ? void 0 : ek.report;
      return void 0 !== (null === ek || void 0 === ek ? void 0 : ek.potg) && [null === Ck || void 0 === Ck ? void 0 : Ck.players, null === Ck || void 0 === Ck ? void 0 : Ck.winnerIndices, null === Ck || void 0 === Ck ? void 0 : Ck.svpIndices, null === Ck || void 0 === Ck ? void 0 : Ck.columns, null === Ck || void 0 === Ck ? void 0 : Ck.advanced].every((kk => Array.isArray(kk)))
    }

    function xk(kk) {
      return kk instanceof Tk.b && 435 === kk.httpCode && (0, wk.f)(kk.responseBody)
    }

    function ck(kk) {
      const ek = Math.max(0, Math.round(kk / 1e3)),
        Ck = Math.floor(ek / 3600),
        Xk = Math.floor(ek % 3600 / 60),
        Sk = String(ek % 60).padStart(2, "0");
      return Ck > 0 ? `${Ck}:${String(Xk).padStart(2,"0")}:${Sk}` : `${Xk}:${Sk}`
    }

    function Ak(kk, ek, Ck) {
      return (0, Xk.X)(kk, ek, Ck)
    }

    function yk(kk) {
      var ek, Ck;
      const Xk = Gk.b,
        Tk = null !== (ek = (0, Sk.e)(Xk, kk)) && void 0 !== ek ? ek : (0, Sk.e)(Xk, kk.split("_")[0]);
      return null !== (Ck = null === Tk || void 0 === Tk ? void 0 : Tk.title) && void 0 !== Ck ? Ck : null
    }

    function Uk(kk, ek, Ck) {
      return !ek && kk + wk.d < Ck
    }

    function Rk(kk, ek) {
      return null !== ek && void 0 !== ek ? ek : kk
    }

    function lk(kk, ek, Ck) {
      var Xk;
      const Sk = null !== (Xk = Ck.saved.get(kk)) && void 0 !== Xk ? Xk : ek;
      return null !== Sk && Ck.removed.has(Sk) ? null : Sk
    }

    function pk(kk, ek) {
      const Ck = lk(kk.key, kk.savedKey, ek),
        Xk = null !== Ck;
      return Xk === kk.saved && Ck === kk.savedKey ? kk : {
        ...kk,
        saved: Xk,
        savedKey: Ck
      }
    }

    function nk(kk) {
      var ek;
      const Ck = null === kk.viewerIndex || kk.viewerIndex === kk.ownerIndex ? void 0 : kk.report.players[kk.viewerIndex];
      return (0, Yk.n)(kk.report, fk(kk), null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : null)
    }

    function fk(kk) {
      var ek, Ck;
      return null === kk.ownerIndex ? null : null !== (ek = null === (Ck = kk.report.players[kk.ownerIndex]) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : null
    }

    function Zk(kk) {
      return null !== kk.potg && null !== kk.potg.playerIndex && kk.potg.playerIndex === kk.viewerIndex
    }

    function ak(kk) {
      var ek, Ck, Xk, Sk;
      const Tk = null !== (ek = null === (Ck = kk.potg) || void 0 === Ck ? void 0 : Ck.playerIndex) && void 0 !== ek ? ek : null;
      return null === Tk ? null : null !== (Xk = null === (Sk = kk.report.players[Tk]) || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Xk ? Xk : null
    }

    function qk(kk) {
      var ek;
      return null === kk.potg ? null : null !== (ek = Reflect.get(kk.potg, "entityId")) && void 0 !== ek ? ek : null
    }

    function bk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Vk.e)((0, ik.d)(ek), (0, Vk.k)(kk, Ck))
    }

    function rk(kk) {
      return void 0 === kk.highlights || !0 === kk.savedMatchesHidden ? null : kk.highlights
    }
  },
  11060: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Jk,
      e: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(6258),
      Tk = Ck(11040),
      wk = Ck(2058),
      ik = Ck(11033),
      Gk = Ck(11044);
    const Vk = {
      save: Tk.l,
      remove: Tk.i
    };

    function Yk(kk) {
      const ek = new Error(`Social answered with no ${kk}`);
      return console.error(ek), ek
    }

    function dk() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const uk = [];

    function Kk(kk) {
      return "ok" in kk && kk.ok && uk.unshift(kk.clip), kk
    }
    const Qk = {
      save: kk => dk().then((ek => ek.labMatchSaver().save(kk))).then(Kk),
      remove: kk => dk().then((ek => ek.labMatchSaver().remove(kk))).then((ek => {
        const Ck = uk.findIndex((ek => ek.clipId === kk));
        return ek && Ck >= 0 && uk.splice(Ck, 1), ek
      }))
    };

    function Jk(kk, ek, Ck, Xk) {
      return Ck && Xk ? function() {
        const kk = Date.now();
        let ek = null;
        const Ck = () => (ek ??= dk().then((ek => ek.labMatchHistorySource("matches", kk))), ek);
        return {
          getPage: (kk, ek) => Ck().then((Ck => Ck.getPage(kk, ek))),
          getReport: kk => Ck().then((ek => ek.getReport(kk))),
          saver: Qk
        }
      }() : function(kk, ek, Ck) {
        return {
          async getPage(Ck, Xk) {
            const Sk = await wk.c.getMatchHistory(kk, ek, Ck, Xk);
            if (!(0, ik.l)(Sk)) throw Yk("match history page");
            return Sk
          },
          async getReport(Xk) {
            const Sk = await wk.c.getMatchReport(kk, Xk, Ck ? null : ek);
            if (!(0, ik.q)(Sk)) throw Yk("match report");
            return Sk
          },
          saver: Ck && (0, Gk.e)(kk.type) ? Vk : null
        }
      }(kk, ek, Ck)
    }

    function Pk(kk, ek) {
      const Ck = (0, Sk.f)("matchHistory") && kk,
        [wk, ik] = (0, Xk.useState)(null),
        Gk = (0, Tk.o)().version;
      return (0, Xk.useEffect)((() => {
        if (!Ck) return;
        let kk = !1;
        return dk().then((ek => {
          kk || ik([...uk, ...ek.labSavedClips(Date.now())])
        }), (kk => {
          console.warn("Failed to load sample saved matches", kk)
        })), () => {
          kk = !0
        }
      }), [Ck, Gk]), Ck ? {
        clips: wk,
        saver: Qk,
        sample: Ck
      } : {
        clips: ek,
        saver: kk ? Vk : null,
        sample: Ck
      }
    }
  },
  11044: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk
    });
    var Xk = Ck(1205);

    function Sk(kk) {
      return null !== kk && kk !== Xk.e.ANONYMOUS
    }

    function Tk(kk) {
      switch (kk) {
        case "saved":
          return {
            saved: !0, disabled: !0, loading: !1, note: null
          };
        case "saving":
          return {
            saved: !1, disabled: !1, loading: !0, note: null
          };
        case "full":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:savedFull"
            }
          };
        case "notKept":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveNotKept"
            }
          };
        case "dailyLimit":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveDailyLimit"
            }
          };
        case "failed":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:saveFailed"
            }
          };
        case "idle":
          return {
            saved: !1, disabled: !1, loading: !1, note: null
          }
      }
    }
  },
  11040: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      f: () => dk,
      i: () => Gk,
      l: () => ik,
      o: () => uk
    });
    var Xk = Ck(2058),
      Sk = Ck(1420),
      Tk = Ck(62),
      wk = Ck(1631);
    async function ik(kk) {
      try {
        return await Xk.c.saveMatchHighlight(await Sk.userContextManager.getCurrentUserContext(), kk)
      } catch (ek) {
        return console.warn("Couldn't save the match", ek), {
          error: "failed"
        }
      }
    }
    async function Gk(kk) {
      try {
        return await Xk.c.removeMatchHighlight(await Sk.userContextManager.getCurrentUserContext(), kk), !0
      } catch (ek) {
        return console.warn("Couldn't remove the saved match", ek), !1
      }
    }
    const Vk = new class {
      constructor(kk) {
        this.value = kk, this.listeners = new wk.d
      }
      get() {
        return this.value
      }
      set(kk) {
        this.value = kk, this.listeners.forEach((kk => {
          kk()
        }))
      }
      subscribe(kk) {
        return this.listeners.add(kk)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function Yk(kk, ek) {
      const {
        saved: Ck,
        removed: Xk,
        version: Sk
      } = Vk.get(), Tk = new Set(Xk);
      Tk.delete(ek), Vk.set({
        saved: new Map(Ck).set(kk, ek),
        removed: Tk,
        version: Sk + 1
      })
    }

    function dk(kk) {
      const {
        saved: ek,
        removed: Ck,
        version: Xk
      } = Vk.get();
      Vk.set({
        saved: ek,
        removed: new Set(Ck).add(kk),
        version: Xk + 1
      })
    }

    function uk() {
      return function(kk) {
        const [ek, Ck] = (0, Tk.useState)((() => kk.get()));
        return (0, Tk.useEffect)((() => {
          const ek = () => {
            Ck((() => kk.get()))
          };
          return ek(), kk.subscribe(ek)
        }), [kk]), ek
      }(Vk)
    }
  },
  11054: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk,
      d: () => Xk
    });
    const Xk = 3,
      Sk = 20
  },
  10929: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);