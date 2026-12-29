export const id = 320;
export const ids = [320];
export const modules = {
  42782: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      getPlayerAchievementsRequest: () => Uk,
      invalidatePlayerAchievements: () => Jk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(2317),
      Tk = Ck.n(Sk),
      wk = Ck(417),
      ik = Ck(435),
      Gk = Ck(2534),
      Vk = Ck(2058),
      Yk = Ck(2341),
      dk = Ck(2334),
      uk = Ck(1414);
    const Kk = new(Tk())({
        ttl: 6e4,
        max: 100
      }),
      Qk = new Set;

    function Jk() {
      Kk.clear();
      for (const kk of Qk) kk()
    }

    function Pk(kk) {
      var ek, Ck, Xk;
      return `${null!==(ek=kk.playerUrlId)&&void 0!==ek?ek:""}|${null!==(Ck=kk.playerLowerCaseName)&&void 0!==Ck?Ck:""}|${null!==(Xk=kk.achScope)&&void 0!==Xk?Xk:""}|${!0===kk.achAll}`
    }
    const xk = new Set([420, 435]),
      ck = new WeakSet;
    const Ak = 1500;

    function yk(kk, ek) {
      const Ck = Pk(ek),
        Xk = Kk.get(Ck);
      if ((null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk) return Xk.response;
      const Sk = async function(kk, ek) {
        try {
          return await kk()
        } catch (Xk) {
          var Ck;
          if (!(Xk instanceof wk.b) || 429 !== Xk.httpCode) throw Xk;
          if (await (0, ik.P)((0, Yk.h)(Math.max(Ak, null !== (Ck = Xk.retryAfterMs) && void 0 !== Ck ? Ck : 0))), !ek()) throw ck.add(Xk), Xk;
          return kk()
        }
      }((() => Vk.c.makeSocialApiRequest("/social/get-player-achievements", kk, ek)), (() => {
        var kk;
        return (null === (kk = Kk.get(Ck)) || void 0 === kk ? void 0 : kk.response) === Sk
      })).then((kk => function(kk) {
        var ek, Ck;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (ek = kk.achReleasedScopes) && void 0 !== ek ? ek : [],
          achOwnAll: null !== (Ck = kk.achOwnAll) && void 0 !== Ck ? Ck : null
        }
      }(kk)));
      return Kk.set(Ck, {
        userContext: kk,
        response: Sk
      }), Sk.catch((kk => {
        var ek;
        ! function(kk) {
          kk instanceof wk.b && xk.has(kk.httpCode) || kk instanceof Error && ck.has(kk) || (0, Gk.reportClientError)("uncaught", kk, `achievements_${(0,dk.g)(kk)}`)
        }(kk), (null === (ek = Kk.get(Ck)) || void 0 === ek ? void 0 : ek.response) === Sk && Kk.delete(Ck)
      })), Sk
    }

    function Uk(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, ek) {
      yk(kk, Uk(ek))
    }

    function lk(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, uk.b)(), Sk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Tk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, ik = null === kk || void 0 === kk ? void 0 : kk.achAll, Gk = kk && Pk(kk), [Vk, Yk] = (0, Xk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [dk, Kk] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          Kk((kk => kk + 1))
        };
        return Qk.add(kk), () => {
          Qk.delete(kk)
        }
      }), []), (0, Xk.useEffect)((() => {
        if (null === Gk || Ck) return;
        let kk = !0;
        return Yk((kk => kk.key === Gk && kk.userContext === ek && "loaded" === kk.state.status ? kk : {
          key: Gk,
          userContext: ek,
          state: {
            status: "loading"
          }
        })), yk(ek, {
          playerUrlId: Sk,
          playerLowerCaseName: Tk,
          achScope: wk,
          achAll: ik
        }).then((Ck => {
          kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "loaded",
              response: Ck
            }
          })
        })).catch((Ck => {
          console.error("Failed to load player achievements", Ck), kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Gk, Ck, ek, dk]), Vk.key === Gk ? Vk.state : {
        status: "loading"
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);