export const id = 130;
export const ids = [130, 131];
export const modules = {
  6433: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => fV
    });
    var tV = PV(1351),
      pV = PV(1786);
    async function fV(VV, XV) {
      try {
        return await pV.e.getGame(VV, XV, !0)
      } catch (PV) {
        if ((0, pV.g)(PV)) throw PV;
        return console.error("Failed to get game, asking again", PV), await pV.e.getGame(VV, XV, !0)
      }
    }
    async function IV(VV) {
      const XV = await fetch(`${tV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === XV.status || 403 === XV.status) return null;
      if (!XV.ok) throw new Error(`Failed to download the texture pack (${XV.status})`);
      return await XV.json()
    }
  },
  10746: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV,
      f: () => gV,
      g: () => jV,
      h: () => cV,
      l: () => kV
    });
    var tV = PV(185),
      pV = PV(1403),
      fV = PV(2156);
    const IV = 5e3;

    function SV(VV) {
      return VV.code !== tV.m.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.iV ? null : void 0 !== VV.debugResult.error ? (0, fV.d)(VV.debugResult.error) ? "unreachable" : null : VV.message === tV.o ? "noServer" : null
    }

    function gV(VV, XV) {
      return pV.b.errorWithCode(VV, tV.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== XV && Number.isFinite(XV) ? {
          retryAfterMs: XV
        } : {}
      })
    }

    function jV(VV) {
      return pV.b.errorWithCode(String(VV), tV.m.REQUEST_TO_MATCHMAKING, {
        error: VV,
        severity: "medium"
      })
    }
    const ZV = new WeakSet;

    function cV(VV) {
      ZV.add(VV)
    }
    class bV {
      constructor(VV, XV) {
        this.joinSignal = VV, this.onWaiting = XV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ZV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const PV = function(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tV = Math.min(Math.max(VV * 2 ** XV, 2e3), 15e3);
            return Math.round(tV * (.75 + .5 * PV()))
          }(VV, null === XV ? this.restartWaits : this.transientWaits),
          tV = performance.now();
        let pV;
        return null === XV ? (this.deadline ??= tV + 18e4, pV = this.deadline) : (this.transientDeadline ??= XV + 6e4, pV = this.transientDeadline), tV + PV > pV ? "over" : (null === XV ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(VV, XV) {
            if (XV.aborted) return Promise.resolve(!1);
            return new Promise((PV => {
              const tV = () => {
                  clearTimeout(pV), PV(!1)
                },
                pV = setTimeout((() => {
                  XV.removeEventListener("abort", tV), PV(!0)
                }), VV);
              XV.addEventListener("abort", tV, {
                once: !0
              })
            }))
          }(PV, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function kV(VV, XV, PV) {
      let tV = VV,
        fV = !1;
      for (;;) {
        var gV;
        if (!tV.result.isError()) return PV.placed(), tV;
        const VV = tV.result.asError(),
          {
            retryAfterMs: jV,
            ...ZV
          } = VV.debugResult,
          cV = void 0 === jV ? SV(VV) : null;
        if (void 0 === jV && null === cV) return tV;
        const bV = await PV.waitToAskAgain(null !== jV && void 0 !== jV ? jV : IV, null === cV ? null : null !== (gV = tV.askedAt) && void 0 !== gV ? gV : tV.at);
        if ("left" === bV) return null;
        if ("over" === bV) {
          if (null !== cV && !fV) return tV;
          return {
            result: pV.b.errorWithCode(VV.message, VV.code, {
              ...ZV,
              serverWaitEnded: !0
            }),
            at: tV.at,
            askedAt: tV.askedAt
          }
        }
        fV ||= null !== cV, tV = await XV("unreachable" === cV)
      }
    }
  },
  44150: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      gamePackSource: () => pV
    });
    var tV = PV(6433);

    function pV(VV) {
      return {
        packKey: async XV => (await (0, tV.d)(VV, XV)).customTexturePackKey,
        fetchPack: tV.c
      }
    }
  },
  56337: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      fetchGuestContext: () => LV,
      guestJoinTarget: () => UV,
      guestJoinWithPack: () => wV,
      guestPackForGame: () => TV,
      invalidateGuestTrafficCode: () => YV
    });
    var tV = PV(1403),
      pV = PV(1351),
      fV = PV(1786),
      IV = PV(112),
      SV = PV(39352),
      gV = PV(10746),
      jV = PV(1272),
      ZV = PV(38995),
      cV = PV(44150),
      bV = PV(44e3);

    function kV() {
      if (IV.featureFlags.useTurnstile) throw new ZV.TurnstilePageError
    }

    function LV() {
      return (0, jV.fetchAnonymousUserContext)(!0).catch((VV => (console.warn("the guest context didn't load", VV), null)))
    }
    async function TV(VV, XV, PV, tV) {
      try {
        const pV = await PV;
        if (null === pV) return void console.warn(`the texture pack step for ${VV} has no guest context: the pack in play stays`);
        await XV.packForGame(VV, (0, cV.gamePackSource)(pV), tV)
      } catch (pV) {
        console.warn(`the texture pack step for ${VV} failed: the pack in play stays`, pV)
      }
    }
    async function wV(VV, XV, PV, tV) {
      kV();
      const pV = LV();
      return await PV(((XV, PV) => TV(VV, XV, pV, PV))), UV(VV, XV, tV(), await pV)
    }
    let nV = null,
      eV = null;
    async function sV() {
      if ((null === nV || nV.hasExpired()) && (eV ??= (0, jV.fetchAnonymousUserContext)(!0).then((VV => {
          nV = VV
        })).finally((() => {
          eV = null
        })), await eV), null === nV) throw new Error("no guest context to post as");
      return nV.getMetricsCookies()
    }
    async function YV() {
      var VV;
      await (null === (VV = nV) || void 0 === VV ? void 0 : VV.invalidateTrafficCode())
    }
    async function UV(VV, XV, PV) {
      let IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      kV();
      const ZV = null !== IV && void 0 !== IV ? IV : await (0, jV.fetchAnonymousUserContext)(!0);
      if (nV = ZV, ZV.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const cV = await async function(VV, XV, PV) {
        const pV = async pV => {
          const IV = performance.now();
          let jV;
          try {
            const IV = await fV.e.matchmakePlayer(VV, XV, PV, (0, SV.c)(), pV);
            jV = "gameServerHost" in IV ? tV.b.value(IV) : (0, gV.f)(IV.failReason)
          } catch (cV) {
            jV = (0, gV.g)(cV)
          }
          return {
            result: jV,
            at: performance.now(),
            askedAt: IV
          }
        }, IV = new gV.b((new AbortController).signal, (() => {})), jV = await (0, gV.l)(await pV(!1), pV, IV);
        if (!jV.result.isError()) return jV.result.getValue();
        const ZV = jV.result.asError(),
          {
            error: cV
          } = ZV.debugResult;
        if (cV instanceof Error) throw cV;
        if (void 0 !== cV) throw new Error(ZV.message);
        throw new Error(`matchmaking refused: ${ZV.message}`)
      }(ZV, XV, VV), LV = performance.now(), TV = pV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(cV.gameServerHost);
      if (TV.isError()) throw new Error(`no socket URL for ${cV.gameServerHost}: ${TV.asError().message}`);
      const wV = {
        endpoint: TV.getValue(),
        gameNameWithVariation: cV.gameNameWithVariation,
        lobbyName: cV.lobbyName
      };
      return {
        target: {
          ...await (0, bV.f)(ZV, wV, PV, !1),
          postCookies: sV
        },
        matchedAt: LV,
        freshMs: bV.e
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);