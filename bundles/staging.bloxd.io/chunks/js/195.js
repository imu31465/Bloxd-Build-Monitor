export const id = 195;
export const ids = [195];
export const modules = {
  43449: (NN, nN, eN) => {
    function tN(NN) {
      return !(!NN.lobbyLeaderboardInfo && !NN.lobbyManage)
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  43372: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(27),
      ON = eN(2468);

    function VN(NN) {
      let {
        taskId: nN,
        progress: eN
      } = NN;
      const tN = ON.e.get("_tasks");
      null !== tN && void 0 !== tN && tN[nN] && ON.e.apply({
        _tasks: {
          ...tN,
          [nN]: {
            ...tN[nN],
            progress: eN
          }
        }
      })
    }
    tN.k.subscribe("clientTaskProgress", (NN => {
      VN(NN)
    }))
  },
  43315: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => Ke,
      f: () => Ve,
      i: () => ue
    });
    var tN = eN(3112),
      ON = eN(730),
      VN = eN(888),
      uN = eN(748),
      KN = eN(40),
      HN = eN(3125),
      FN = eN(3224),
      fN = eN(3190),
      rN = eN(423);
    const dN = new WeakMap;
    class LN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          nLN: !0
        };
        this.callbacks = nN, this.options = eN, this.WVN = void 0, this.sessionId = void 0, this.xJ = [], this.eLN = !1, this.SB = !1, this.tLN = void 0, this.QJ = 0, this.Um = 0, this.OLN = (NN, nN) => {
          if (this.SB) return;
          const eN = Number(NN);
          this.eLN ? this.VLN(eN, nN) : this.xJ.push({
            id: eN,
            payload: nN
          })
        }, this.dispose = () => {
          this.SB || (this.SB = !0, dN.delete(this), this.xJ.length = 0, this.tLN())
        }, this.WVN = NN, this.sessionId = NN.sessionId, dN.set(this, []), this.tLN = this.uLN()
      }
      KLN(NN) {
        this.tLN(), this.WVN = NN, this.sessionId = NN.sessionId, this.QJ = 0, this.Um = 0, this.tLN = this.uLN()
      }
      get ZJ() {
        return this.Um
      }
      uLN() {
        const NN = this.WVN.ET("*", this.OLN);
        return this.options.nLN && this.WVN.KJ(this.dispose), NN
      }
      VLN(NN, nN) {
        try {
          (0, FN.fc)(NN) && (nN = (0, FN.d)(NN, fN.Lr.from(nN)));
          const eN = dN.get(this)[NN];
          if ("function" !== typeof eN) {
            if (this.callbacks.HLN) return void this.callbacks.HLN(NN, nN);
            throw new Error(`No onMessage handler registered for message id ${NN}`)
          }
          eN(nN)
        } catch (eN) {
          this.callbacks.FLN(`Error in onMessage ${NN} with payload ${JSON.stringify(nN)}`, eN)
        } finally {
          this.QJ++
        }
      }
      fLN() {
        for (const {
            id: NN,
            payload: nN
          }
          of this.xJ) {
          if (this.SB) break;
          this.VLN(NN, nN)
        }
        this.xJ.length = 0
      }
      pC() {
        return this.SB
      }
      rLN() {
        if (this.eLN || this.SB) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          ET: (NN, nN) => {
            if (this.eLN || this.SB) throw new Error("Trying to call onMessage after registration finished");
            this.ET(NN, nN)
          },
          finishRegistration: () => {
            if (this.SB) throw new Error("Cannot finish message registration after disposal");
            this.eLN = !0, this.fLN()
          }
        }
      }
      ET(NN, nN) {
        var eN, tN;
        null === (eN = (tN = this.callbacks).dLN) || void 0 === eN || eN.call(tN);
        const ON = dN.get(this);
        for (; NN > ON.length;) ON[ON.length] = null;
        ON[NN] = nN
      }
      send(NN, nN) {
        this.LLN(), (0, rN.z)(nN) ? this.WVN.Iw(NN, nN) : this.WVN.send(NN, nN)
      }
      LLN() {
        var NN, nN;
        (this.Um++, 5 === BN++) && (!1 !== (null === (NN = (nN = this.callbacks).dLN) || void 0 === NN ? void 0 : NN.call(nN)) && (BN = 0))
      }
      mT() {
        this.dispose(), this.WVN.mT()
      }
      leave() {
        this.dispose(), this.WVN.leave()
      }
    }
    let BN = 0;
    var jN = eN(3132);
    class TN extends LN {
      constructor(NN) {
        super(NN, {
          dLN: () => ((0, KN.m)(!0) && (0, tN.gJ)(), !KN.l),
          FLN: (NN, nN) => {
            var eN;
            null === (eN = (0, HN.g)()) || void 0 === eN || eN.Uj(NN, nN)
          }
        }, {
          nLN: !1
        }), (0, jN.g)(NN)
      }
      mJ(NN, nN) {
        return !!(0, jN.n)((0, jN.d)(), this.WVN, NN, nN) && (this.LLN(), !0)
      }
      KLN(NN) {
        this.BLN(), super.KLN(NN), (0, jN.g)(NN)
      }
      mT() {
        super.mT(), this.BLN()
      }
      BLN() {
        this.WVN.lX.gr.sE = void 0
      }
    }
    var hN = eN(27),
      RN = eN(2468),
      XN = eN(2152),
      YN = eN(40531),
      gN = eN(43322),
      JN = eN(42245),
      iN = eN(42023),
      wN = eN(742),
      ZN = eN(42628);

    function bN(NN, nN, eN) {
      const tN = function(NN) {
          const nN = new Int32Array(NN.length * ZN.g);
          return NN.forEach(((NN, eN) => {
            const tN = eN * ZN.g;
            if (4 === NN.length) {
              const [eN, ON, VN, uN] = NN;
              nN.set([eN, ON, VN, eN, ON, VN, uN], tN)
            } else {
              const [eN, ON, VN, uN, KN, HN, FN] = NN;
              nN.set([eN, VN, KN, ON, uN, HN, FN], tN)
            }
          })), nN
        }(eN),
        ON = (nN, eN, tN, ON) => {
          NN.setBlockNoMulti(nN, eN, tN, ON, !0)
        };
      NN.client.gameRecorder.isCapturing() ? (0, ZN.tb)(tN, (0, ZN.sb)(tN), ON) : NN.Qd.ar.RD(tN, {
        rNN: ON,
        isHookId: nN => NN.blockChangeHasHooks(nN),
        watched: () => function(NN, nN, eN) {
          const tN = [],
            ON = (NN, nN, eN) => {
              tN.push(NN, nN, eN)
            },
            VN = new Set;
          for (let uN = 0; uN < eN.length; uN += ZN.g)
            for (let nN = (0, wN.T)(eN[uN]); nN <= (0, wN.T)(eN[uN + 3]); nN++)
              for (let tN = (0, wN.T)(eN[uN + 1]); tN <= (0, wN.T)(eN[uN + 4]); tN++)
                for (let KN = (0, wN.T)(eN[uN + 2]); KN <= (0, wN.T)(eN[uN + 5]); KN++) {
                  const eN = `${nN}|${tN}|${KN}`;
                  VN.has(eN) || (VN.add(eN), NN.blockDataOwner.forEachDataCell(nN, tN, KN, ON))
                }
          return nN.forEachCell(ON), Int32Array.from(tN)
        }(NN, nN, tN)
      }), NN.Qd.EtN()
    }

    function GN(NN) {
      NN.IVN = new Set, NN.UVN = new Set, NN.SVN = new Set, NN.QVN = new Set, NN.kVN = [], NN.lVN = [], NN.eNN = new Set, NN.ee = [], NN.tNN = []
    }
    class sN {
      constructor(NN) {
        this.Qd = NN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.U, (NN => {
          nN.ar.IVN.add(NN), nN.ar.UVN.delete(NN)
        })), NN.ET(FN.$, (NN => {
          nN.ar.UVN.add(NN), nN.ar.IVN.delete(NN)
        })), NN.ET(FN.Xd, (NN => {
          nN.ar.UVN.delete(NN), nN.ar.IVN.delete(NN)
        })), NN.ET(FN.X, (NN => {
          nN.ar.SVN.add(NN), nN.ar.QVN.delete(NN)
        })), NN.ET(FN.cb, (NN => {
          nN.ar.QVN.add(NN), nN.ar.SVN.delete(NN)
        })), NN.ET(FN._d, (NN => {
          nN.ar.QVN.delete(NN), nN.ar.SVN.delete(NN)
        })), NN.ET(FN.V, (NN => {
          (0, rN.Y)(NN, nN.ar.lVN), (0, rN.Y)(NN, nN.ar.kVN), nN.ar.kVN.push(NN)
        })), NN.ET(FN.ab, (NN => {
          (0, rN.Y)(NN, nN.ar.kVN), (0, rN.Y)(NN, nN.ar.lVN), nN.ar.lVN.push(NN)
        })), NN.ET(FN.Yd, (NN => {
          (0, rN.Y)(NN, nN.ar.kVN), (0, rN.Y)(NN, nN.ar.lVN)
        })), NN.ET(FN.xf, (NN => {
          let {
            Ie: eN,
            Se: tN
          } = NN;
          tN ? nN.ar.eNN.delete(eN) : nN.ar.eNN.add(eN)
        })), NN.ET(FN.vf, (NN => {
          let {
            ee: tN,
            te: ON
          } = NN;
          eN.updateWalkThroughRect(nN.cW, tN, ON)
        })), (0, tN.onGameResetOnce)((() => {
          GN(nN.ar)
        })), NN.ET(FN.ac, (NN => {
          JN.e.applyServerUpdate(NN)
        })), NN.ET(FN.eb, (NN => {
          eN.applyServerBlocks((() => {
            ! function(NN, nN) {
              for (const {
                  dV: eN,
                  LV: tN
                }
                of nN) {
                const nN = iN.b[tN];
                if (nN) {
                  const {
                    compX: tN,
                    compY: ON,
                    compZ: VN,
                    mainMultiblock: uN
                  } = nN;
                  NN.zT(eN[0] - tN, eN[1] - ON, eN[2] - VN, uN)
                }
              }
              for (const {
                  dV: eN,
                  LV: tN,
                  BV: ON
                }
                of nN) NN.setBlockNoMulti(eN[0], eN[1], eN[2], tN, !0), NN.blockDataOwner.setBlockData(eN[0], eN[1], eN[2], null === ON ? void 0 : JSON.parse(ON)), NN.blockAdded(eN[0], eN[1], eN[2], tN)
            }(eN, NN)
          })), hN.k.dr("changeBlockFail", NN), hN.k.dr("blockChangeRefused"), eN.client.triggerGameCallback("onChangeBlockFail", NN), hN.k.dr("EditBoard", {
            pos: null
          }), hN.k.dr("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const ON = NN => {
          eN.applyServerBlocks((() => {
            bN(eN, JN.e, NN)
          }))
        };
        NN.ET(FN.Bb, ON), NN.ET(FN.Vb, ON), NN.ET(FN.of, (NN => {
          let {
            PV: nN,
            EV: tN
          } = NN;
          if (eN.oNN(nN[0], nN[1], nN[2])) {
            const NN = (0, HN.c)().FY(nN[0], nN[1], nN[2]);
            (0, HN.c)().updateMailboxContents(nN[0], nN[1], nN[2], NN, tN)
          }
        })), NN.ET(FN.xe, (NN => {
          let {
            pos: nN,
            data: tN
          } = NN;
          eN.blockDataOwner.setBlockData(nN[0], nN[1], nN[2], tN), eN.blockAdded(nN[0], nN[1], nN[2], eN.FY(nN[0], nN[1], nN[2]))
        }))
      }
    }
    var cN = eN(41310),
      oN = eN(40340),
      yN = eN(11511),
      CN = eN(42276),
      MN = eN(42135),
      DN = eN(42286);
    class pN {
      constructor(NN, nN) {
        this.Qd = NN, this.setUpQueuedEntity = nN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.T, (NN => {
          let {
            Ye: nN,
            ge: eN
          } = NN;
          this.setUpQueuedEntity(nN), nN = (0, oN.c)(nN), (0, HN.c)().client.gameRecorder.recordBulletShot(nN, eN), hN.k.dr(`bulletShot|${nN}`, {
            bulletDirections: eN
          })
        })), NN.ET(FN.ec, (NN => {
          let {
            XV: nN,
            YV: eN
          } = NN;
          hN.k.dr("damagedByOtherPlayer", {
            XV: nN,
            direction: eN
          }, !0)
        })), NN.ET(FN.pd, (NN => {
          hN.k.dr("playerKilled", NN, !0), (0, oN.j)(NN.killerEId) && !(0, oN.j)(NN.deadEId) && hN.k.dr("sessionReplayPlayerKill", {
            killstreak: NN.killstreak
          }), (0, HN.c)().client.gameRecorder.recordPlayerKilled(NN.deadEId, NN.killerEId, NN.withItem, NN.killstreak)
        })), NN.ET(FN.Kb, (NN => {
          hN.k.dr("customKillfeed", NN, !0), (0, HN.c)().client.gameRecorder.recordCustomKillfeed(NN.killer, NN.victim, NN.withItem)
        })), NN.ET(FN.yd, (NN => {
          let {
            OO: eN,
            VO: tN
          } = NN;
          this.setUpQueuedEntity(eN);
          const ON = nN.pG.TVN(eN);
          null !== ON && void 0 !== ON && ON.isGun() && ON.reload(Date.now(), tN)
        })), NN.ET(FN.qe, (NN => {
          let {
            hN: eN,
            RN: tN
          } = NN;
          const ON = tN ? (0, DN.f)(nN, tN) : void 0;
          hN.k.dr("sendHitmarker", {
            hN: eN,
            screenPos: ON
          }, !0)
        })), NN.ET(FN.Hc, (NN => {
          let {
            de: tN,
            Le: ON,
            je: VN,
            Te: uN,
            he: KN,
            Re: HN,
            Xe: FN
          } = NN;
          this.setUpQueuedEntity(tN), tN = (0, oN.c)(tN);
          const fN = nN.pG.HVN(tN);
          if (fN && (fN.lastHurtTime = performance.now()), (0, CN.playRigHurt)(nN, tN, HN), hN.k.dr("lifeformHurt", {
              eId: tN,
              Xe: FN
            }), ON) {
            const NN = (0, DN.f)(nN, ON.RN);
            hN.k.dr("yourAttackHit", {
              hN: uN,
              screenPos: NN,
              hitSelf: tN === nN.cW
            })
          }
          tN === nN.cW && (eN.shakePlayerCamera(tN, KN / 40, 200), hN.k.dr("closeShopOnDamaged", null)), (0, yN.b)(tN, oN.j) && hN.k.dr("damagedByOtherPlayer", {
            XV: null,
            direction: HN,
            he: KN
          }, !0);
          const rN = nN.pG.EY(tN);
          if (rN && (VN || uN)) {
            const NN = [rN[0], rN[1] + 1, rN[2]];
            VN && (0, MN.p)(nN, MN.G, NN, 15), uN && (0, MN.p)(nN, MN.w, NN, 10)
          }
        })), NN.ET(FN.Gc, (NN => {
          let {
            SN: eN,
            kN: tN,
            UN: ON
          } = NN;
          (0, cN.e)(nN).setHealthFrac((0, oN.c)(eN), ON), hN.k.dr("lifeformHealthChanged", {
            eId: (0, oN.c)(eN),
            kN: tN,
            UN: ON
          })
        })), NN.ET(FN.N, (NN => {
          let {
            NN: eN,
            nN: tN
          } = NN;
          (0, HN.c)().playerAttacked(nN.cW, eN, tN)
        })), NN.ET(FN.jb, (() => {
          const NN = nN.pG.TVN(nN.cW);
          null !== NN && void 0 !== NN && NN.isChargeable() && NN.finishCharging(!1, Date.now())
        })), NN.ET(FN.Qb, (NN => {
          let {
            Ge: nN,
            se: eN,
            ce: tN,
            oe: ON,
            ye: VN,
            Ce: uN
          } = NN;
          nN = (0, oN.c)(nN), (0, HN.c)().client.updateEffect(nN, eN, {
            displayName: tN,
            icon: ON,
            duration: VN,
            level: uN
          })
        })), NN.ET(FN.Bd, (NN => {
          let {
            Ge: nN,
            se: eN
          } = NN;
          nN = (0, oN.c)(nN), (0, HN.c)().client.removeEffect(nN, eN)
        })), NN.ET(FN.jf, (NN => {
          hN.k.dr("ttbEffectMultiplier", NN)
        }))
      }
    }
    var vN = eN(43341),
      IN = eN(40486),
      SN = eN(3711),
      kN = eN(42301),
      UN = eN(40316),
      QN = eN(40324),
      lN = eN(41244),
      xN = eN(41334),
      aN = eN(42308),
      PN = eN(43344);
    class EN {
      constructor(NN, nN) {
        this.Qd = NN, this.setUpQueuedEntity = nN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.Uc, (NN => {
          let {
            eId: eN,
            settings: tN
          } = NN;
          (0, xN.g)(eN);
          for (const nN in tN)(0, xN.e)(eN, nN, tN[nN]);
          if ("canSee" in tN && nN.pG.uON(eN, "hidingMeshManager")) {
            const NN = nN.pG.getState(eN, "hidingMeshManager");
            NN.canSee = (0, aN.c)("canSee", tN.canSee), NN._forceUpdate = !0
          }
        })), NN.ET(FN.E, (NN => {
          let {
            xe: eN,
            ae: tN,
            animationScript: ON,
            Pe: VN,
            Ee: uN,
            ze: KN,
            qe: FN
          } = NN;
          eN = (0, oN.c)(eN);
          const fN = null === ON && null !== KN ? (0, vN.g)(KN, FN) : ON;
          (0, HN.c)().client.gameRecorder.recordAnimateEntity(eN, tN, fN, VN, uN), (0, cN.e)(nN).animations.animateEntity(eN, tN, ON, VN, uN, KN, FN), null !== ON || eN === nN.cW && tN === IN.i.Emote && (0, HN.c)().client.cameraController.endTemporaryThirdPerson()
        })), NN.ET(FN.me, (NN => {
          (0, PN.d)(NN)
        })), NN.ET(FN.md, (NN => {
          for (const nN of NN)(0, kN.C)(nN);
          hN.k.dr("playerCosmeticsUpdated", NN, !0)
        })), NN.ET(FN.J, (NN => {
          for (const eN of NN)(0, lN.e)(nN, eN)
        })), NN.ET(FN.Vc, (NN => {
          (0, MN.t)(nN, (0, rN.p)(NN))
        })), NN.ET(FN.Yc, (NN => {
          SN.g[NN.Qe] ? (0, MN.t)(nN, {
            ...SN.g[NN.Qe],
            pos1: NN.pos1,
            pos2: NN.pos2
          }) : console.error(`Unknown preset id: ${NN.Qe}`)
        })), NN.ET(FN.id, (NN => {
          var nN, eN;
          let {
            IV: tN,
            SV: ON,
            kV: VN,
            QV: uN
          } = NN, {
            xV: KN,
            aV: FN
          } = null !== uN && void 0 !== uN ? uN : {};
          const {
            lV: fN
          } = null !== uN && void 0 !== uN ? uN : {};
          KN = null !== (nN = KN) && void 0 !== nN ? nN : void 0, FN = null !== (eN = FN) && void 0 !== eN ? eN : void 0, "string" === typeof fN && this.setUpQueuedEntity(fN), (0, HN.c)().client.gameRecorder.recordPlaySound(tN, ON, VN, uN), UN.e.play((0, QN.e)(tN), ON, fN, KN, FN).rate(VN)
        })), NN.ET(FN.rf, (NN => {
          for (const nN in NN) {
            const tN = NN[nN];
            for (const NN in tN) eN.client.meshCreator.handleParticleSystemUpdate(nN, NN, tN[NN])
          }
        }))
      }
    }
    var mN = eN(41998),
      WN = eN(41953);
    class zN {
      constructor(NN) {
        this.Qd = NN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();

        function tN() {
          return nN.pG.EON(nN.cW)
        }
        NN.ET(FN.rc, (NN => {
          let {
            eN: eN,
            tN: tN,
            ON: ON,
            VN: VN,
            uN: uN,
            KN: KN,
            HN: HN,
            FN: FN,
            fN: fN
          } = NN;
          if (!nN.pG.uON(eN, "itemState")) return void(0, mN.m)(nN, eN, [uN, KN, HN], tN, {
            amount: ON,
            attributes: JSON.parse(VN),
            FN: FN,
            size: fN
          });
          const rN = nN.pG.getState(eN, "itemState");
          rN.amount = ON, rN.FN = FN, rN.creationTime = Date.now(), (0, WN.setServerPosition)(nN.pG.getState(eN, "smoothToServerPos"), uN, KN, HN)
        })), NN.ET(FN.db, (NN => {
          (0, cN.e)(nN).setCantPickUp(NN, !0), nN.pG.uON(NN, "itemState") && (nN.pG.getState(NN, "itemState").FN = !0)
        })), NN.ET(FN.Ud, (NN => {
          (0, cN.e)(nN).setCantPickUp(NN, !1), nN.pG.uON(NN, "itemState") && (nN.pG.getState(NN, "itemState").FN = !1)
        })), NN.ET(FN.gd, (NN => {
          let {
            pickUpItems: nN,
            pickUpAckSeq: eN
          } = NN;
          for (const {
              name: ON,
              amount: VN,
              attributes: uN
            }
            of nN) tN().pickUpItem({
            name: ON,
            amount: VN,
            typeObj: mN.B[ON],
            attributes: uN
          });
          (0, HN.c)().client.inventoryPrediction.serverChangeApplied(eN)
        })), NN.ET(FN.Le, (NN => {
          let {
            index: eN,
            name: tN,
            amount: ON,
            attributes: VN,
            setSlotAckSeq: uN
          } = NN;
          const KN = nN.pG.mON(nN.cW);
          (eN < KN.playerInventory.numSlots || KN.yN || KN.inCreative) && KN.setItemSlot(eN, tN, ON, VN), (0, HN.c)().client.inventoryPrediction.serverChangeApplied(uN)
        })), NN.ET(FN.nc, (NN => {
          (0, HN.c)().client.inventoryPrediction.acknowledge(NN)
        })), NN.ET(FN.C, (NN => {
          let {
            WN: nN,
            zN: eN,
            qN: tN,
            Nn: ON
          } = NN;
          (0, HN.c)().client.itemDropPrediction.onActionItemDrops(nN, eN, tN, ON)
        })), NN.ET(FN.wb, (NN => {
          tN().clearInventory(), (0, HN.c)().client.inventoryPrediction.serverChangeApplied(NN)
        })), NN.ET(FN.Me, (NN => {
          hN.k.dr("setSelectedInventorySlotI", NN, !0)
        })), NN.ET(FN.pb, (NN => {
          let {
            HO: eN,
            FO: tN,
            fO: ON,
            rO: VN,
            dO: uN,
            LO: KN,
            BO: FN,
            jO: fN
          } = NN;
          const rN = nN.pG.mON(nN.cW);
          if (KN) {
            const {
              oN: NN,
              vN: nN
            } = fN;
            return (0, HN.c)().client.inventoryPrediction.htN(nN, (() => {
              rN.chestRefreshed(tN, ON, VN, FN, NN)
            })) && hN.k.dr("chestToggleFromServer", !1, !0), void hN.k.dr("chestRefreshedFromServer")
          }(eN || rN.yN) && (eN ? (rN.chestOpened(tN, ON, VN, uN, FN), null !== uN && (0, HN.c)().client.ironChestPasskeyCache.onChestOpened(VN, uN)) : rN.chestClosed(), hN.k.dr("chestToggleFromServer", eN, !0))
        })), NN.ET(FN.Mb, (NN => {
          let {
            craftingRecipeItemName: tN,
            recipesForItem: ON
          } = NN;
          tN ? eN.craftingManager.editRecipesForPlayer(nN.cW, tN, ON) : eN.craftingManager.resetAllPlayerRecipes(nN.cW), hN.k.dr("craftingRecipesEdited", {
            itemName: tN,
            recipesForItem: ON
          })
        })), NN.ET(FN.Id, (NN => {
          let {
            jV: nN,
            TV: eN,
            hV: ON
          } = NN;
          tN().removeItemName(nN, eN), (0, HN.c)().client.inventoryPrediction.serverChangeApplied(ON)
        })), NN.ET(FN.Fd, (NN => {
          let {
            mV: tN
          } = NN;
          eN.craftingManager.removeRecipes(nN.cW, tN), hN.k.dr("craftingRecipesEdited", {
            itemName: tN,
            recipesForItem: []
          })
        }))
      }
    }
    var qN = eN(8931),
      AN = eN(41802),
      Nn = eN(456),
      nn = eN.n(Nn),
      en = eN(6476),
      tn = eN(41879),
      On = eN(42453),
      Vn = eN(41793);
    class un {
      constructor(NN, nN) {
        this.Qd = NN, this.setUpQueuedEntity = nN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.ef, (NN => {
          let {
            LN: eN,
            BN: ON,
            jN: VN,
            TN: uN
          } = NN;
          const KN = [ON, VN, uN];
          nN.pG.setPosition(nN.cW, KN), (0, tN.sendColyMessage)(FN.Kg, {
            ef: eN,
            tf: en.f
          }), hN.k.dr("localPlayerTeleported", {
            pos: KN,
            isCorrection: !1
          })
        })), NN.ET(FN.dd, (NN => {
          let {
            Bt: nN,
            jt: eN,
            Tt: tN,
            ht: ON
          } = NN;
          this.setUpQueuedEntity(nN);
          const VN = [eN, tN, ON];
          hN.k.dr(`otherPlayerTeleported|${nN}`, {
            pos: VN
          })
        })), NN.ET(FN.rd, (NN => {
          let {
            tu: eN,
            Ou: ON,
            Vu: VN,
            uu: uN,
            Ku: KN,
            Hu: HN,
            Fu: fN,
            ru: rN,
            fu: dN,
            Bu: LN
          } = NN;
          const BN = [ON, VN, uN];
          nN.pG.setPosition(nN.cW, BN);
          const jN = nN.pG.wON(nN.cW),
            TN = nN.pG.VNN(nN.cW);
          nn().set(TN.W4, 0, 0, 0), nn().set(TN.q4, 0, 0, 0), nn().set(TN.oT, KN, HN, fN), TN.K3(), jN._flying = null !== LN, LN ? (jN.flyAccel.ju = LN.ju, jN.flyAccel.Tu = LN.Tu) : jN.flyAccel.reset(), rN && jN.movementType === qN.m.GLIDING && (jN.du = rN.du, nn().copy(jN.Lu, rN.Lu)), (0, tN.sendColyMessage)(FN.Kg, {
            ef: eN,
            tf: en.f
          }), hN.k.dr("localPlayerTeleported", {
            pos: BN,
            isCorrection: !0
          })
        })), NN.ET(FN.Oe, (NN => {
          let {
            vehicleEId: nN,
            overrides: eN
          } = NN;
          (0, HN.c)().applyRiddenVehicleSettingOverrides(nN, eN)
        })), NN.ET(FN.sf, (NN => {
          let {
            Je: eN,
            ie: tN,
            Ze: ON
          } = NN;
          const VN = nN.pG.wON(nN.cW).physicsState.type === qN.p.SLEEPING && eN === qN.p.DEFAULT;
          (0, HN.c)().updatePositionAndPhysics(nN.cW, {
            type: eN,
            tier: tN
          }, !0, ON), VN && (0, HN.c)().updateHeldVehicleStatus(void 0, !0)
        })), NN.ET(FN.hb, (NN => {
          let {
            rN: eN,
            dN: tN
          } = NN;
          nN.pG.aON(nN.cW).setPose(eN, tN)
        })), NN.ET(FN.ye, (NN => {
          const {
            hr: eN,
            ZVN: tN
          } = (0, AN.g)([NN[0], NN[1], NN[2]]);
          Vn.e.setLookDirection(nN, eN, tN), (0, tn.o)(eN, tN);
          const ON = nN.pG.aON(nN.cW);
          ON && (ON.heading = eN)
        })), NN.ET(FN.Ce, (NN => {
          eN.client.cameraController.setCameraZoom(NN)
        })), NN.ET(FN.We, (NN => {
          let {
            uO: tN,
            KO: ON
          } = NN;
          eN.shakePlayerCamera(nN.cW, tN, ON)
        })), NN.ET(FN.uc, (NN => {
          nN.pG.aON(nN.cW).jumpMultiplier.setMultiplierType("jumpEffectAmount", NN)
        })), (0, tN.onGameResetOnce)((() => {
          nN.pG.aON(nN.cW).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), NN.ET(FN.I, (NN => {
          nN.pG.VNN(nN.cW).applyImpulse(NN)
        })), NN.ET(FN.Se, (NN => {
          const eN = nN.pG.VNN(nN.cW);
          nn().set(eN.W4, 0, 0, 0), nn().set(eN.q4, 0, 0, 0), nn().copy(eN.oT, NN), eN.K3()
        })), (0, tN.onGameResetOnce)((() => {
          (0, On.setFloatingYValue)(nN.pG.getState(nN.cW, "physics"), nN.pG.PNN(nN.cW), null)
        })), NN.ET(FN.Tb, (NN => {
          let {
            nn: eN,
            tn: tN,
            Vn: ON
          } = NN;
          const VN = (0, oN.c)(eN);
          if (VN === nN.cW) {
            const NN = nN.pG.PNN(nN.cW).position;
            ON ??= Math.floor(NN[1]) - 1, (0, On.setFloatingYValue)(nN.pG.getState(nN.cW, "physics"), nN.pG.PNN(nN.cW), tN ? ON : null)
          }(0, cN.e)(nN).setFloating(VN, tN, ON);
          const uN = nN.pG.getState(VN, "floating");
          uN && (uN.isFloating = tN, uN.Vn = tN ? ON : null)
        }))
      }
    }

    function Kn(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!NN.pG.PON(NN.cW)) return console.log("Got resync inven but don't have inven component"), void nN.acknowledge(tN);
      VN && console.error("Had to sync inven"), nN.htN(tN, ON) && eN.dr("chestToggleFromServer", !1, !0), eN.dr("syncedInvenFromServer")
    }
    var Hn = eN(43354),
      Fn = eN(11784),
      fn = eN(43361),
      rn = eN(2473);
    var dn = eN(6462);

    function Ln(NN) {
      const nN = NN.ar;
      let eN = 0,
        ON = -1,
        uN = -1 / 0,
        KN = null,
        HN = !0;
      const fN = () => {
        if (++eN % 10 !== 0) return;
        const fN = (0, tN.getLastReceivedPacketId)();
        if (fN <= ON) return;
        const [rN, dN, LN] = NN.pG.EY(NN.cW), BN = ! function(NN) {
          var nN;
          let eN = null === (nN = NN.pG.cVN(NN.cW)) || void 0 === nN ? void 0 : nN.yB;
          if (void 0 === eN) return !1;
          const tN = new Set;
          for (; void 0 !== eN && !tN.has(eN);) {
            var ON;
            tN.add(eN);
            const nN = NN.pG.getState(eN, "smoothToServerPos"),
              VN = Array.isArray(nN) ? null : null === nN || void 0 === nN ? void 0 : nN.serverPosition;
            if (VN) {
              const nN = NN.pG.EY(eN);
              if (Math.abs(nN[0] - VN[0]) > 10 || Math.abs(nN[1] - VN[1]) > 10 || Math.abs(nN[2] - VN[2]) > 10) return !0
            }
            eN = null === (ON = NN.pG.cVN(eN)) || void 0 === ON ? void 0 : ON.yB
          }
          return !1
        }(NN) && function(NN, nN, eN, tN) {
          const ON = VN.d.Gr;
          for (let VN = 0; VN < NN.length; VN++) {
            const uN = NN[VN];
            if (!(0, dn.g)(nN, eN, tN, uN[0] * ON, uN[1] * ON, uN[2] * ON)) return !1
          }
          return !0
        }(nN.jT.Rr, rN, dN, LN), jN = null === KN || Math.abs(rN - KN[0]) > 8 || Math.abs(dN - KN[1]) > 8 || Math.abs(LN - KN[2]) > 8, TN = !HN || jN || performance.now() - uN >= 1e4;
        HN = BN, BN && TN && (ON = fN, uN = performance.now(), KN = [rN, dN, LN], (0, tN.sendColyMessage)(FN.qg, {
          Nf: fN
        }))
      };
      return NN.on("kr", fN), () => {
        NN.off("kr", fN)
      }
    }
    var Bn = eN(43365),
      jn = eN(1875),
      Tn = eN(5244),
      hn = eN(2271),
      Rn = eN(5428),
      Xn = eN(7200);
    class Yn {
      constructor(NN, nN, eN) {
        this.Qd = NN, this.gameNameWithVariation = nN, this.connectionResume = eN, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        Xn.b.reset(), (0, Hn.e)()
      }
      startChunkReports() {
        const NN = function(NN) {
            let nN = null,
              eN = -1 / 0,
              ON = null;
            const VN = () => {
                ON = null;
                const VN = Math.ceil(NN.Xk[0]),
                  uN = Math.ceil(NN.Xk[1]);
                nN && nN[0] === VN && nN[1] === uN || (nN = [VN, uN], eN = performance.now(), (0, tN.sendColyMessage)(FN.og, {
                  Fr: VN,
                  rr: uN
                }))
              },
              uN = () => {
                null === ON && (ON = setTimeout(VN, Math.max(0, eN + 250 - performance.now())))
              };
            return VN(), NN.on("addRemoveDistanceChanged", uN), () => {
              NN.off("addRemoveDistanceChanged", uN), null !== ON && (clearTimeout(ON), ON = null)
            }
          }(this.Qd.ar),
          nN = Ln(this.Qd);
        this.stopChunkReports = () => {
          NN(), nN()
        }
      }
      restartChunkStreaming() {
        (0, tn.j)(this.Qd, (0, HN.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Bn.b)), this.startChunkReports()
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.Tc, (NN => {
          RN.e.applyNewClientOptions(NN)
        })), NN.ET(FN.hd, (NN => {
          Tn.b.onReceiveColyseusPing(NN)
        })), NN.ET(FN.Ee, (NN => {
          let {
            key: nN,
            value: eN
          } = NN;
          (0, XN.setCookie)(this.gameNameWithVariation, nN, eN)
        })), NN.ET(FN.Je, (NN => {
          hN.k.dr("setDiscordReportKey", NN)
        })), (0, tN.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), NN.ET(FN.hc, (ON => {
          const {
            XN: VN,
            YN: uN
          } = ON;
          if ((0, tN.setAdjustment)(uN), this.connectionResume.onInitialInfo(ON.gN, ON.JN), tN.offlineInputReplay.bJ(ON.iN), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", VN);
            try {
              null === ON.wN && (0, HN.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), GN(nN.ar), RN.e.apply({
                shopInfo: null,
                _shopVersion: rn.b
              });
              const eN = nN.pG.mON(nN.cW);
              eN.yN && (eN.chestClosed(), hN.k.dr("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), hN.k.dr("initInfoReceived", NN)
            } finally {
              const NN = null === ON.wN ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = NN, this.connectionResume.onResumeInitialInfo(ON.wN, (() => {
                NN.endSeq = (0, HN.c)().client.inventoryPrediction.lastActionSeq
              })), null === NN && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", VN), hN.k.dr("sessionReplayJoinTicket", ON.sN), hn.d.markAdmitted(), (0, tn.k)(nN), hN.k.dr("loadingScreenState", "loadingPage:loadingWorld"), nN.wW = VN, nN.pG.uON(nN.cW, nN.pG.names.entityName) && nN.pG.N_(nN.cW, nN.pG.names.entityName), (0, HN.c)().setEntityName(nN.wW, (0, HN.c)().getRawEntityName(nN.cW)), nN.WT[nN.wW] = {}, nN.pG.K8(nN.cW, nN.pG.names.entityName), hN.k.dr("initInfoReceived", NN), this.startChunkReports(), eN.client.onServerConnectionFinalised()
        })), NN.ET(FN.ie, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const NN = this.replayResume;
            if (this.replayResume = null, !NN) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: eN
            } = (0, HN.c)().client, {
              sync: ON
            } = NN, VN = new Set(tN.offlineInputReplay.takeDroppedActions());
            if (ON) {
              var uN;
              const tN = null !== (uN = NN.endSeq) && void 0 !== uN ? uN : eN.lastActionSeq;
              eN.forget((NN => NN > ON.vN && NN <= tN || VN.has(NN))), Kn(nN, eN, hN.k, ON.vN, ON.load)
            } else eN.dropPending(), eN.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), NN.ET(FN.af, (NN => {
          let {
            cN: eN,
            pN: tN,
            vN: ON
          } = NN;
          const {
            inventoryPrediction: VN
          } = (0, HN.c)().client, uN = () => {
            nN.pG.mON(nN.cW).loadFromString(eN)
          };
          this.replayResume && (this.replayResume.sync = {
            vN: ON,
            load: uN
          }), Kn(nN, VN, hN.k, ON, uN, tN)
        })), NN.ET(FN.wd, (NN => {
          let {
            type: nN,
            location1: eN,
            location2: tN,
            location3: ON,
            score: VN
          } = NN;
          (0, Rn.logProgressionEvent)({
            type: nN,
            location1: eN,
            location2: tN,
            location3: ON,
            score: VN
          })
        })), NN.ET(FN.he, (NN => {
          let {
            type: nN,
            resourceType: eN,
            amount: tN,
            category: ON,
            itemName: VN
          } = NN;
          (0, Rn.logResourceEvent)({
            type: nN,
            resourceType: eN,
            amount: tN,
            category: ON,
            itemName: VN
          })
        })), NN.ET(FN.Cc, (NN => {
          let {
            leaveEventType: nN,
            category: eN,
            subCategory: tN,
            value: ON
          } = NN;
          (0, Rn.updateLeaveValue)({
            leaveEventType: nN,
            category: eN,
            subCategory: tN,
            value: ON
          })
        })), NN.ET(FN.Gb, (NN => {
          let {
            cat1: nN,
            cat2: eN,
            cat3: tN,
            value: ON
          } = NN;
          (0, Rn.logCustomAnalyticsEvent)({
            cat1: nN,
            cat2: eN,
            cat3: tN,
            value: ON
          })
        })), NN.ET(FN.xc, (NN => {
          (0, HN.c)().client.leaveGameUnwanted({
            reason: (0, Fn.e)(NN),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, jn.navigatePreserveSearch)("/")
        })), NN.ET(FN.ue, (NN => {
          hN.k.dr("serverUpdating", Date.now() + NN, !0)
        })), NN.ET(FN.Pc, fn.c), NN.ET(FN.Lc, (NN => {
          console.error(`[logErrorToConsole]: ${NN}`)
        }))
      }
    }
    var gn = eN(43372),
      Jn = eN(43381),
      wn = eN(757),
      Zn = eN(40988),
      bn = eN(3990),
      Gn = eN(4902);
    class sn {
      constructor(NN, nN) {
        this.Qd = NN, this.clientApi = nN
      }
      register(NN) {
        const nN = this.Qd,
          eN = (0, HN.c)();
        NN.ET(FN.nb, (NN => {
          let {
            chatMsgId: nN,
            worldCodeLineId: eN,
            content: tN,
            chatterEId: ON,
            chatterObjectsToReplay: VN
          } = NN;
          hN.k.dr("chat", {
            serverChatMsgId: nN,
            worldCodeLineId: eN,
            content: tN,
            chatterEId: ON,
            chatterObjectsToReplay: VN
          }, !0)
        })), NN.ET(FN.mb, (NN => {
          let {
            chatMsgId: nN
          } = NN;
          hN.k.dr("chatRemoved", nN, !0)
        })), NN.ET(FN.if, (NN => {
          hN.k.dr("TopRightHelper", NN, !0)
        })), NN.ET(FN.cf, (NN => {
          (0, gn.c)(NN)
        })), NN.ET(FN.yc, (NN => {
          let {
            category: nN,
            timeframe: eN,
            seeTop: tN,
            data: ON
          } = NN;
          hN.k.dr("leaderboardResponse", {
            category: nN,
            timeframe: eN,
            seeTop: tN,
            data: ON
          })
        })), NN.ET(FN._e, (() => {
          hN.k.dr("showShopTutorial", null, !0)
        })), NN.ET(FN.sd, (NN => {
          hN.k.dr("progressBarUpdate", NN, !0)
        })), NN.ET(FN.lc, (NN => {
          hN.k.dr("middleScreenBarInitiate", {
            duration: NN.rt,
            dt: NN.dt,
            horizBarRemOffset: NN.Lt
          }, !0)
        })), NN.ET(FN.Ld, (() => {
          hN.k.dr("middleScreenBarRemove", !0)
        })), NN.ET(FN.He, (NN => {
          let {
            id: nN,
            position: eN,
            style: tN,
            xN: ON,
            mN: VN
          } = NN;
          hN.k.dr("setDirectionArrow", {
            id: nN,
            position: eN,
            style: tN,
            text: (0, FN.r)(ON),
            mN: VN
          }, !0)
        })), NN.ET(FN.sb, (NN => {
          let {
            id: nN
          } = NN;
          hN.k.dr("clearDirectionArrow", {
            id: nN
          }, !0)
        })), NN.ET(FN.Fb, (NN => {
          (0, Gn.onCosmeticPackGranted)(NN)
        })), NN.ET(FN.$c, (NN => {
          let {
            id: nN,
            CO: eN
          } = NN;
          const {
            type: ON,
            params: VN
          } = (0, Jn.f)(eN), uN = {
            ...VN
          };
          for (const tN of Jn.d) tN in uN && uN[tN] && (uN[tN] = (0, FN.r)(uN[tN]));
          Xn.b.queueQTE(nN, ON, uN).getResult().then((NN => {
            "boolean" === typeof NN && (0, tN.sendColyMessage)(FN.ji, {
              qteId: nN,
              qteResponse: NN
            })
          }))
        })), NN.ET(FN.Md, (NN => {
          Xn.b.cancelQTE(NN)
        })), (0, tN.onGameResetOnce)((() => {
          Xn.b.reset()
        })), NN.ET(FN.cd, (NN => {
          let {
            id: nN,
            clientParameters: eN
          } = NN;
          (0, Hn.h)(nN, eN)
        })), NN.ET(FN.Qd, (NN => {
          (0, Hn.i)(NN)
        })), NN.ET(FN.mf, (NN => {
          let {
            text: nN,
            id: eN,
            destructive: ON
          } = NN;
          (0, Hn.l)(eN, nN, ON, (NN => {
            (0, tN.sendColyMessage)(FN.Hj, {
              bf: eN,
              Gf: NN,
              sf: 5
            })
          }))
        })), NN.ET(FN.ed, (NN => {
          let {
            info: nN
          } = NN;
          hN.k.dr("overShopInfo", nN, !0)
        })), NN.ET(FN.Yb, (NN => {
          let {
            ke: eN,
            Ue: tN
          } = NN;
          this.clientApi.openShop(nN.cW, eN, tN)
        })), NN.ET(FN.Wb, (NN => {
          let {
            DV: nN,
            pV: eN,
            vV: tN
          } = NN;
          hN.k.dr("flyingMiddleMessage", {
            content: (0, FN.r)(nN),
            pV: eN,
            vV: tN
          }, !0)
        })), NN.ET(FN.yf, (NN => {
          const nN = NN === wn.d ? null : {
            message: `Currently loaded as variation: ${NN}`,
            type: "Warning"
          };
          hN.k.dr("showPermanentBottomMessage", nN, !0)
        })), NN.ET(FN.$b, (NN => {
          let {
            messageType: nN,
            data: tN
          } = NN;
          (0, Zn.i)(nN) ? (0, Zn.e)(nN, tN) : ("freeCamPerms" === nN && eN.client.freeCameraController.setPerms(tN.key, tN.value), eN.client.triggerGameCallback("onReceivedMessageFromServer", nN, tN))
        })), NN.ET(FN.zb, bn.l)
      }
    }
    class cn {
      constructor(NN, nN, eN, tN) {
        this.gameNameWithVariation = NN, this.Qd = eN, this.connectionResume = tN, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new gN.e(nN, this.Qd)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, tN.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      KLN(NN) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new gN.e(NN, this.Qd), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(NN, nN) {
        const eN = this.Qd,
          tN = NN => {
            this.stateReplicationHandler.setUpIfQueued(NN)
          };
        new Yn(eN, this.gameNameWithVariation, this.connectionResume).register(NN), new sN(eN).register(NN), new zN(eN).register(NN), new pN(eN, tN).register(NN), new EN(eN, tN).register(NN), new sn(eN, nN).register(NN), new un(eN, tN).register(NN)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var yn = eN(43387),
      Cn = eN(43390),
      Mn = eN(1079),
      Dn = eN(2196);
    class pn {
      constructor(NN, nN, eN, tN) {
        this.msgHandler = eN, this.listener = tN, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new yn.d({
          reconnect: NN,
          isLive: () => tN.isLive(),
          onReconnected: NN => {
            this.resumeOnRoom(NN)
          },
          onGaveUp: (NN, nN) => {
            tN.onGaveUp(NN, nN)
          },
          freeze: nN,
          releaseSeat: nN => {
            NN(nN).then((NN => {
              NN.leave(!0)
            }), (NN => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", NN)
            }))
          }
        })
      }
      onInitialInfo(NN, nN) {
        this.session.onInitialInfo(NN, nN)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(NN, nN) {
        if (this.session.onResuming(), null === NN) {
          try {
            (0, HN.c)().client.itemDropPrediction.reset()
          } catch (eN) {
            console.error("Error dropping the item drop predictions on resuming", eN)
          }
          return tN.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, HN.c)().client.itemDropPrediction.onResumeReplayOffered(), tN.offlineInputReplay.replayFrom(NN.bN, nN)
      }
      onResumed(NN) {
        this.setSuspended(!1), (0, tN.resendBeacons)();
        try {
          NN()
        } catch (nN) {
          console.error("Error completing the resume", nN)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(NN) {
        const nN = (0, Mn.onVisitSessionGameServerConnected)((() => NN.connection.isOpen));
        NN.KJ(nN);
        const eN = new Cn.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(NN, "silent"), NN.leave(!1))
        }));
        NN.onStateChange((() => {
          eN.heard()
        }));
        const tN = nN => {
          nN.persisted || NN.leave(!0)
        };
        window.addEventListener("pagehide", tN), NN.KJ(((nN, eN) => {
          if (NN === this.attachedRoom && this.listener.isLive()) return (0, VN.e)(nN) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${nN}, reconnecting`), this.listener.onDropped(nN, eN), void this.onConnectionDropped(NN, String(nN))) : void this.listener.onRoomLeft(nN, eN)
        })), this.attachedRoom = NN, this.detachRoomListeners = () => {
          nN(), eN.dispose(), window.removeEventListener("pagehide", tN)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(NN) {
        NN !== this.suspended && (this.suspended = NN, (0, tN.setConnectionSuspended)(NN), (0, HN.c)().client.itemDropPrediction.setSuspended(NN))
      }
      detachRoom() {
        var NN;
        null === (NN = this.detachRoomListeners) || void 0 === NN || NN.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(NN, nN) {
        (0, Dn.reportClientError)("disconnect", "Left room", nN), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), tN.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(NN.reconnectionToken)
      }
      resumeOnRoom(NN) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), NN.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, PN.r)(), tN.offlineInputReplay.onConnectionReplaced(), this.msgHandler.KLN(NN), this.listener.onReconnected(NN), this.attachRoom(NN)
      }
    }
    var vn = eN(3207),
      In = eN(3216),
      Sn = eN(1650),
      kn = eN(1542),
      Un = eN(6759),
      Qn = eN(5629),
      xn = eN(1546),
      an = eN(41906),
      Pn = eN(43396),
      En = eN(11792),
      mn = eN(43405),
      Wn = eN(1459),
      zn = eN(8963),
      qn = eN(40104),
      An = eN(2134),
      Ne = eN(5250),
      ne = eN(1655),
      ee = eN(1862);

    function te(NN) {
      var nN, eN;
      if ("object" !== typeof NN || null === NN) return {
        errType: typeof NN
      };
      const tN = NN;
      return {
        errType: null !== (nN = null === (eN = NN.constructor) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : "",
        errName: "string" === typeof tN.name ? tN.name : "",
        eventType: "string" === typeof tN.type ? tN.type : "",
        errStack: "string" === typeof tN.stack ? tN.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Oe(NN) {
      if ("undefined" !== typeof ProgressEvent && NN instanceof ProgressEvent) return !0;
      if (!(NN instanceof Error)) return !1;
      const nN = NN.code;
      return "ServerError" === NN.name && void 0 === nN || "AbortError" === NN.name || "seat reservation expired." === NN.message || "early_leave" === NN.message
    }(0, jN.r)((NN => {
      (0, Dn.reportClientError)("wasm_net", NN)
    }));
    let Ve = !0;

    function ue() {
      Ve = !1
    }
    class Ke {
      constructor(NN) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Qd = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = NN.gameNameWithVariation, this.lobbyName = NN.lobbyName, this.colyClient = NN.colyClient, this.userContext = NN.userContext
      }
      async connectToServer(NN, nN, eN) {
        RN.e.reset(), NN.WT = {
          [NN.cW]: {}
        }, NN.wW = void 0, (0, PN.r)(), (0, HN.c)().removeAllEntityNames(), (0, HN.c)().setEntityName(NN.cW, this.userContext.getPlayerName()), (0, Sn.q)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, An.h)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const uN = performance.now();
        eN.aborted || (0, kn.I)("wasm_core_ready", uN);
        const KN = (0, mn.d)(this.userContext, (() => {
          const {
            roomName: tN,
            joinOptions: ON
          } = (0, YN.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, nN, (NN => Qn.c.isUsingCustomGameTexturePack(NN)));
          return ON.joinAdHold = this.joinAdHold, ON.renderBackend = (0, Ne.c)(NN.Ir), (0, ne.j)((() => (0, Ne.c)(NN.Ir))), (0, Pn.h)((() => this.colyClient.joinOrCreateUntil(eN, tN, ON)), eN)
        }));
        return hN.k.dr("loadingScreenState", "loadingPage:joiningLobby"), await KN.then((nN => {
          if (this.joinedAt = performance.now(), (0, kn.I)("wasm_joined", this.joinedAt), this.Qd = NN, this.joinAdHold) {
            const NN = (0, An.q)((() => {
              nN.send(ON.g), (0, kn.w)(), hn.d.markJoinAdEnded()
            }));
            nN.KJ(NN), (0, tN.onGameResetOnce)(NN)
          }
          const eN = new TN(nN);
          this.connectionResume = new pn((NN => this.colyClient.reconnect(NN)), (nN => {
            NN.Rk(nN)
          }), eN, {
            isLive: () => (0, HN.c)().client.getMsgHandler() === eN,
            onDropped: (NN, nN) => {
              (0, In.h)(NN) || this.logUnrecognisedConnectionLoss(NN, void 0, {
                site: "drop",
                closeReason: null !== nN && void 0 !== nN ? nN : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (NN, nN) => {
              this.onRoomLeft(NN, nN)
            },
            onReconnected: NN => {
              this.incomingMsgInitialisor.KLN(NN), this.checkSendPath = (0, an.e)(eN, NN, jN.s)
            },
            onGaveUp: (NN, nN) => {
              this.onResumeGaveUp(NN, nN)
            }
          }), this.connectionResume.attachRoom(nN), (0, tN.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const VN = eN.send,
            uN = eN.ET,
            KN = eN.WVN.send,
            FN = eN.WVN.ET,
            fN = eN.VLN;
          this.checkSendPath = (0, an.e)(eN, nN, jN.s);
          const rN = setInterval((() => {
            VN === eN.send && uN === eN.ET && KN === eN.WVN.send && FN === eN.WVN.ET && fN === eN.VLN || ue(), this.checkSendPath()
          }), 1e4);
          return (0, tN.onGameResetOnce)((() => {
            clearInterval(rN)
          })), {
            success: !0,
            successDetails: eN
          }
        })).catch((nN => {
          if (eN.aborted && nN === (0, Wn.f)(eN)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (nN instanceof zn.f) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: nN.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, qn.d)(nN, nN.leg)
            }
          };
          NN.Uj(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${nN.code}\n`, nN);
          const tN = nN.code;
          return tN !== VN.b.serverUpdating.code || (0, Sn.f)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(tN, nN.message, {
                site: "join",
                sinceJoinStart: (0, In.c)(performance.now() - uN),
                ...te(nN)
              }, Oe(nN)),
              rematch: (0, Pn.d)(nN),
              gameRefused: (0, En.c)(nN),
              joinFailure: (0, qn.d)(nN, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: VN.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(NN, nN, eN) {
        hN.k.dr("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new cn(this.gameNameWithVariation, nN.WVN, NN, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const ON = nN.rLN();
        this.incomingMsgInitialisor.setupOnMessageListeners(ON, eN), (0, tN.onConnectionToServerReady)(ON, nN), this.joinAdHold && hn.d.markAdmissionAwaited(), ON.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(NN, nN) {
        (0, xn.Qj)(new Error("Reconnect failed"), {
          ...(0, vn.A)(nN),
          game: this.gameNameWithVariation
        }), (0, Dn.reportClientError)("disconnect", "Reconnect failed", nN.reason), (0, HN.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !NN,
          canPlayAgain: NN,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, jn.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, In.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(NN, nN) {
        var eN;
        if (NN === VN.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${NN}`), NN === VN.b.serverUpdating.code && !(0, Sn.f)()) return (0, Dn.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, HN.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Qd.Uj(`Kicked from server with code ${NN}`, new Error);
        const tN = Object.keys(VN.b).find((nN => VN.b[nN].code === NN));
        (0, Dn.reportClientError)("disconnect", "Left room", null !== tN && void 0 !== tN ? tN : String(NN)), ee.d.leftGame(this.gameNameWithVariation, NN);
        const ON = this.onConnectionToServerLost(NN, void 0, {
          site: "leave",
          closeReason: null !== nN && void 0 !== nN ? nN : "",
          sinceJoined: this.sinceJoined()
        });
        (0, HN.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${ON.reason}`,
          canReconnect: ON.canReconnect,
          requiresRefresh: ON.requiresRefresh,
          automaticallyReconnect: null !== (eN = ON.automaticallyReconnect) && void 0 !== eN && eN,
          leaveCode: NN
        }), (0, jn.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, Un.x)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, jn.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(NN, nN, eN) {
        var tN;
        let ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (tN = nN) && void 0 !== tN && tN.endsWith(VN.f) && (this.userContext.invalidateTrafficCode(), nN = nN.replace(VN.f, "")), NN === VN.b.outdatedVersion.code) return console.error("Outdated client with version ", uN.b, ", refreshing page"), (0, XN.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (NN === VN.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, XN.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const uN in VN.b) {
          const {
            code: eN,
            text: tN,
            canReconnect: ON
          } = VN.b[uN];
          if (eN === NN) {
            console.log("matched known error", NN, "leaving game");
            return {
              reason: "" !== tN ? tN : nN || `Code: ${NN}`,
              requiresRefresh: !1,
              canReconnect: ON,
              automaticallyReconnect: (0, vn.u)(eN)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, In.d)(NN) || ON ? console.warn("Connection lost", NN, nN) : this.logUnrecognisedConnectionLoss(NN, nN, eN), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${NN}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: ON ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(NN, nN, eN) {
        (0, xn.Qj)(new Error("Unrecognised connection loss"), {
          code: String(NN),
          cause: null !== nN && void 0 !== nN ? nN : "",
          ...eN,
          game: this.gameNameWithVariation,
          ...(0, In.j)()
        })
      }
    }
  },
  43322: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => We,
      f: () => et
    });
    var tN, ON, VN, uN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN, RN, XN, YN, gN, JN, iN, wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN, pN, vN, IN, SN, kN, UN, QN, lN, xN, aN, PN, EN, mN, WN, zN, qN, AN, Nn, nn, en, tn, On, Vn, un, Kn, Hn, Fn, fn, rn, dn, Ln, Bn, jn, Tn, hn, Rn, Xn, Yn, gn, Jn, wn, Zn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, Qn, xn, an, Pn, En, mn, Wn, zn, qn, An, Ne, ne = eN(27),
      ee = eN(41310),
      te = eN(43330),
      Oe = eN(43333),
      Ve = eN(12039),
      ue = eN(740),
      Ke = eN(738),
      He = eN(40391);
    let Fe = (tN = (0, Ve.type)("number"), ON = (0, Ve.type)("number"), VN = (0, Ve.type)("number"), uN = (0, Ve.type)("number"), KN = (0, Ve.type)("number"), HN = (0, Ve.type)("number"), FN = (0, Ve.type)("string"), fN = class extends Ve.Schema {
        constructor() {
          super(...arguments), (0, te.e)(this, "id", rN, this), (0, te.e)(this, "amount", dN, this), (0, te.e)(this, "x", LN, this), (0, te.e)(this, "y", BN, this), (0, te.e)(this, "z", jN, this), (0, te.e)(this, "size", TN, this), (0, te.e)(this, "attributes", hN, this)
        }
      }, rN = (0, Oe.d)(fN.prototype, "id", [tN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), dN = (0, Oe.d)(fN.prototype, "amount", [ON], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), LN = (0, Oe.d)(fN.prototype, "x", [VN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BN = (0, Oe.d)(fN.prototype, "y", [uN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), jN = (0, Oe.d)(fN.prototype, "z", [KN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), TN = (0, Oe.d)(fN.prototype, "size", [HN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), hN = (0, Oe.d)(fN.prototype, "attributes", [FN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), fN),
      fe = (RN = (0, Ve.type)("string"), XN = (0, Ve.type)("string"), YN = class extends Ve.Schema {
        constructor() {
          super(...arguments), (0, te.e)(this, "itemName", gN, this), (0, te.e)(this, "enchantmentTier", JN, this)
        }
      }, gN = (0, Oe.d)(YN.prototype, "itemName", [RN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), JN = (0, Oe.d)(YN.prototype, "enchantmentTier", [XN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), YN),
      re = (iN = (0, Ve.type)("string"), wN = (0, Ve.type)("string"), ZN = (0, Ve.type)("number"), bN = (0, Ve.type)("number"), GN = (0, Ve.type)("number"), sN = (0, Ve.type)("float32"), cN = (0, Ve.type)("float32"), oN = (0, Ve.type)("float32"), yN = (0, Ve.type)("string"), CN = (0, Ve.type)(["number"]), MN = (0, Ve.type)("boolean"), DN = class extends Ve.Schema {
        constructor() {
          super(...arguments), (0, te.e)(this, "type", pN, this), (0, te.e)(this, "name", vN, this), (0, te.e)(this, "x", IN, this), (0, te.e)(this, "y", SN, this), (0, te.e)(this, "z", kN, this), (0, te.e)(this, "xRotation", UN, this), (0, te.e)(this, "yRotation", QN, this), (0, te.e)(this, "zRotation", lN, this), (0, te.e)(this, "followingEId", xN, this), (0, te.e)(this, "followingOffset", aN, this), (0, te.e)(this, "shouldMatchFollowingEntityRotation", PN, this)
        }
      }, pN = (0, Oe.d)(DN.prototype, "type", [iN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), vN = (0, Oe.d)(DN.prototype, "name", [wN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), IN = (0, Oe.d)(DN.prototype, "x", [ZN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), SN = (0, Oe.d)(DN.prototype, "y", [bN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kN = (0, Oe.d)(DN.prototype, "z", [GN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UN = (0, Oe.d)(DN.prototype, "xRotation", [sN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), QN = (0, Oe.d)(DN.prototype, "yRotation", [cN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lN = (0, Oe.d)(DN.prototype, "zRotation", [oN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xN = (0, Oe.d)(DN.prototype, "followingEId", [yN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), aN = (0, Oe.d)(DN.prototype, "followingOffset", [CN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Ve.ArraySchema(0, 0, 0)
        }
      }), PN = (0, Oe.d)(DN.prototype, "shouldMatchFollowingEntityRotation", [MN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), DN),
      de = (EN = (0, Ve.type)("float32"), mN = (0, Ve.type)("float32"), WN = (0, Ve.type)("boolean"), zN = (0, Ve.type)("boolean"), qN = (0, Ve.type)("float32"), AN = (0, Ve.type)("boolean"), Nn = (0, Ve.type)("string"), nn = (0, Ve.type)("string"), en = (0, Ve.type)("string"), tn = (0, Ve.type)("string"), On = (0, Ve.type)(["number"]), Vn = (0, Ve.type)("number"), un = (0, Ve.type)({
        map: fe
      }), Kn = class extends re {
        constructor() {
          super(...arguments), (0, te.e)(this, "scale", Hn, this), (0, te.e)(this, "speed", Fn, this), (0, te.e)(this, "jumping", fn, this), (0, te.e)(this, "crouching", rn, this), (0, te.e)(this, "cameraPitch", dn, this), (0, te.e)(this, "armSwinging", Ln, this), (0, te.e)(this, "heldItemName", Bn, this), (0, te.e)(this, "heldItemEnchantmentTier", jn, this), (0, te.e)(this, "pose", Tn, this), (0, te.e)(this, "ridingVehicleEId", hn, this), (0, te.e)(this, "meshOffset", Rn, this), (0, te.e)(this, "baseRenderHeading", Xn, this), (0, te.e)(this, "armour", Yn, this)
        }
      }, Hn = (0, Oe.d)(Kn.prototype, "scale", [EN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Fn = (0, Oe.d)(Kn.prototype, "speed", [mN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fn = (0, Oe.d)(Kn.prototype, "jumping", [WN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), rn = (0, Oe.d)(Kn.prototype, "crouching", [zN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), dn = (0, Oe.d)(Kn.prototype, "cameraPitch", [qN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ln = (0, Oe.d)(Kn.prototype, "armSwinging", [AN], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Bn = (0, Oe.d)(Kn.prototype, "heldItemName", [Nn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), jn = (0, Oe.d)(Kn.prototype, "heldItemEnchantmentTier", [nn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Tn = (0, Oe.d)(Kn.prototype, "pose", [en], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), hn = (0, Oe.d)(Kn.prototype, "ridingVehicleEId", [tn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Rn = (0, Oe.d)(Kn.prototype, "meshOffset", [On], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Ve.ArraySchema(0, 0, 0)
        }
      }), Xn = (0, Oe.d)(Kn.prototype, "baseRenderHeading", [Vn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Yn = (0, Oe.d)(Kn.prototype, "armour", [un], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Ve.MapSchema
        }
      }), Kn),
      Le = (gn = (0, Ve.type)("string"), Jn = (0, Ve.type)("string"), wn = (0, Ve.type)("string"), Zn = (0, Ve.type)("uint8"), bn = class extends de {
        constructor() {
          super(...arguments), (0, te.e)(this, "variation", Gn, this), (0, te.e)(this, "ownerDbId", sn, this), (0, te.e)(this, "metaInfo", cn, this), (0, te.e)(this, "aiState", yn, this)
        }
      }, Gn = (0, Oe.d)(bn.prototype, "variation", [gn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), sn = (0, Oe.d)(bn.prototype, "ownerDbId", [Jn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), cn = (0, Oe.d)(bn.prototype, "metaInfo", [wn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), yn = (0, Oe.d)(bn.prototype, "aiState", [Zn], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bn);
    Cn = (0, Ve.type)("string"), Mn = (0, Ve.type)("string"), Dn = (0, Ve.type)("string"), pn = (0, Ve.type)("string"), vn = class extends re {
      constructor() {
        super(...arguments), (0, te.e)(this, "meshKind", In, this), (0, te.e)(this, "meshOpts", Sn, this), (0, te.e)(this, "pose", kn, this), (0, te.e)(this, "leaderboardTop", Un, this)
      }
    }, In = (0, Oe.d)(vn.prototype, "meshKind", [Cn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Sn = (0, Oe.d)(vn.prototype, "meshOpts", [Mn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), kn = (0, Oe.d)(vn.prototype, "pose", [Dn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Un = (0, Oe.d)(vn.prototype, "leaderboardTop", [pn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Be(NN) {
      return Object.keys(Ve.Metadata.getFields(NN))
    }
    const je = Be(Le);
    for (const tt of ue.u)
      if (!je.includes(tt)) throw new Error(`Mob Schema is missing a networked property: "${tt}"`);
    const Te = Be((Qn = (0, Ve.type)("string"), xn = (0, Ve.type)("float32"), an = (0, Ve.type)("float32"), Pn = (0, Ve.type)("float32"), En = (0, Ve.type)("float32"), mn = class extends re {
      constructor() {
        super(...arguments), (0, te.e)(this, "soundName", Wn, this), (0, te.e)(this, "volume", zn, this), (0, te.e)(this, "refDistance", qn, this), (0, te.e)(this, "maxHearDist", An, this), (0, te.e)(this, "rate", Ne, this)
      }
    }, Wn = (0, Oe.d)(mn.prototype, "soundName", [Qn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), zn = (0, Oe.d)(mn.prototype, "volume", [xn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), qn = (0, Oe.d)(mn.prototype, "refDistance", [an], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return He.g
      }
    }), An = (0, Oe.d)(mn.prototype, "maxHearDist", [Pn], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return He.c
      }
    }), Ne = (0, Oe.d)(mn.prototype, "rate", [En], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), mn));
    for (const tt of Ke.h)
      if (!Te.includes(tt)) throw new Error(`AudioEntity Schema is missing a replicated property: "${tt}"`);
    var he = eN(42661),
      Re = eN(772),
      Xe = eN(742),
      Ye = eN(42414),
      ge = eN(3723),
      Je = eN(448),
      ie = eN(41361),
      we = eN(42301),
      Ze = eN(3064),
      be = eN(41334),
      Ge = eN(42682),
      se = eN(41782),
      ce = eN(456),
      oe = eN.n(ce),
      ye = eN(42160),
      Ce = eN(41246),
      Me = eN(42281),
      De = eN(42316);
    class pe {
      constructor(NN, nN) {
        this.bloxd = NN, this.eId = nN, this.Qd = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.SB = !1, this.Qd = NN.Qd
      }
      initClient(NN) {
        var nN, eN, tN;
        this.colyseusEntity = NN, this.meshKind = NN.meshKind, this.meshOpts = NN.meshOpts, this.leaderboardTop = NN.leaderboardTop, this.Qd.pG.add([NN.x, NN.y, NN.z], 1, 1, null, null, !1, !1, this.eId), this.Qd.pG.K8(this.eId, "smoothToServerPos");
        const ON = "Person" === this.meshKind;
        this.Qd.pG.K8(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...ON ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: ON ? [{
            nodeName: "HeadMesh",
            softTolerance: Ge.l,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = ne.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (NN => {
          this.updateHidingMeshMgr()
        }));
        const VN = () => {
          const NN = this.Qd.pG.SON(this.eId);
          if (!NN) return;
          const nN = (0, se.j)(this.eId);
          if ("number" === typeof NN.Yq) {
            var eN, tN, ON, VN;
            const uN = null === (eN = (0, Ze.n)("head", null === (ON = this.getSpec()) || void 0 === ON || null === (VN = ON.opts.textures) || void 0 === VN ? void 0 : VN.head)) || void 0 === eN || null === (tN = eN.personModel) || void 0 === tN ? void 0 : tN.fullBody;
            return this.Qd.Ir.Fq.setPickable(NN.Yq, nN && !uN), void(0, Ce.updatePersonAttachmentPickability)(this.Qd, this.eId, nN)
          }
          const uN = NN.mesh;
          if (uN)
            for (const KN of [uN, ...uN.getChildMeshes(!1)]) "KT" in KN && !KN.name.startsWith("Cape|") && (KN.KT = nN)
        };
        this.canAttackSub = ne.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, VN), this.interactableSub = ne.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, VN), this.overlayColourSub = ne.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (NN => {
          this.updateOverlayColour(NN)
        })), this.opacitySub = ne.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (NN => {
          this.updateOpacity(NN)
        })), this.zIndexSub = ne.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (NN => {
          this.updateZIndex(NN)
        }));
        const uN = this.Qd.WT[this.Qd.cW][this.eId];
        this.updateOverlayColour(null !== (nN = null === uN || void 0 === uN ? void 0 : uN.overlayColour) && void 0 !== nN ? nN : null), this.updateOpacity(null !== (eN = null === uN || void 0 === uN ? void 0 : uN.opacity) && void 0 !== eN ? eN : 1), this.updateZIndex(null !== (tN = null === uN || void 0 === uN ? void 0 : uN.zIndex) && void 0 !== tN ? tN : 0), this.multilineTextBoxSub = (0, be.t)(this.Qd, this.eId)
      }
      onChangeClient(NN, nN) {
        if ("xRotation" === NN || "yRotation" === NN || "zRotation" === NN)(0, be.w)(this.Qd, this.eId, NN, nN);
        else if ("pose" === NN) {
          const NN = this.Qd.pG.aON(this.eId);
          NN && (NN.pose = nN || "standing")
        } else "meshKind" === NN || "meshOpts" === NN ? (this[NN] = nN, this.queueMeshRebuild()) : "name" === NN && "" !== nN ? this.updateHidingMeshMgr() : "leaderboardTop" === NN && (this.leaderboardTop = nN, ne.k.dr(`leaderboardTop|${this.eId}`, nN))
      }
      disposeClient() {
        this.SB = !0, this.Qd.pG.deleteEntity(this.eId), ne.k.unsubscribe(this.canSeeSub), ne.k.unsubscribe(this.canAttackSub), ne.k.unsubscribe(this.interactableSub), ne.k.unsubscribe(this.overlayColourSub), ne.k.unsubscribe(this.opacitySub), ne.k.unsubscribe(this.zIndexSub), ne.k.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var NN, nN;
        return {
          canSee: null !== (NN = null === (nN = this.Qd.WT[this.Qd.cW][this.eId]) || void 0 === nN ? void 0 : nN.canSee) && void 0 !== NN && NN,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var NN, nN, eN;
        const {
          Qd: tN
        } = this, {
          pG: ON
        } = tN, VN = this.getCurrentHidingMeshMgrState();
        if ((0, Je.Ye)(this.previousHidingMeshManagerState, VN)) return;
        if (this.previousHidingMeshManagerState = VN, ON.N_(this.eId, "hidingMeshManager"), null === (NN = tN.WT[tN.cW][this.eId]) || void 0 === NN || !NN.canSee) return;
        const uN = this.getSpec();
        if (!uN) return;
        const {
          type: KN,
          opts: HN
        } = uN;
        "Person" === KN && (HN.textures = (0, Ze.x)(HN.textures)), HN.eId = this.eId, ON.K8(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var NN, nN, eN;
            "Leaderboard" === KN && (HN.leaderboardTop = this.leaderboardTop);
            const VN = this.bloxd.client.meshCreator.getEntityMesh(KN, HN, (NN => {
              var nN, eN;
              if ("number" === typeof NN) {
                var ON, VN, uN;
                const nN = tN.Ir.Fq;
                nN.setEntityId(NN, this.eId);
                const eN = "Person" === KN && (null === (ON = (0, Ze.n)("head", null === (uN = HN.textures) || void 0 === uN ? void 0 : uN.head)) || void 0 === ON || null === (VN = ON.personModel) || void 0 === VN ? void 0 : VN.fullBody);
                return void nN.setPickable(NN, (0, se.j)(this.eId) && !eN)
              }
              const FN = NN;
              for (const KN of [FN, ...FN.getChildMeshes(!1)]) void 0 === KN.KT || KN.name.startsWith("Cape|") || (KN.KT = (0, se.j)(this.eId), KN.metadata ??= new tN.Ir.HT, KN.metadata.eId = this.eId);
              this.updateOpacity(null !== (nN = null === (eN = tN.WT[tN.cW][this.eId]) || void 0 === eN ? void 0 : eN.opacity) && void 0 !== nN ? nN : 1)
            }));
            if (!VN) return;
            const {
              Yq: uN,
              mesh: FN,
              meshOffset: fN,
              nameYOffset: rN,
              modelLoaded: dN
            } = VN;
            null === dN || void 0 === dN || dN.then((() => {
              var NN;
              (null === (NN = ON.SON(this.eId)) || void 0 === NN ? void 0 : NN.mesh) === FN && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const LN = null === uN ? null : tN.Ir.Fq.juN(uN, 0);
            if (ON.K8(this.eId, ON.names.mesh, {
                Yq: uN,
                nuN: LN,
                mesh: FN,
                MfN: !1,
                DfN: "Leaderboard" !== KN,
                offset: fN.slice(),
                CfN: "ParticleEmitter" === KN && HN.followTargetMeshOffset ? NN => {
                  var nN;
                  oe().copy(NN, fN);
                  const eN = null === (nN = ON.cVN(this.eId)) || void 0 === nN ? void 0 : nN.yB,
                    tN = void 0 === eN ? null : ON.aON(eN);
                  if (tN) {
                    var VN, uN;
                    const nN = this.bloxd.getEntityHeading(null !== (VN = tN.ridingVehicleEId) && void 0 !== VN ? VN : eN, !0),
                      ON = Math.sin(nN),
                      KN = Math.cos(nN);
                    NN[0] += tN.meshOffset[0] * KN + tN.meshOffset[2] * ON, NN[1] += tN.meshOffset[1], NN[2] += tN.meshOffset[2] * KN - tN.meshOffset[0] * ON;
                    const HN = null !== (uN = tN.ridingVehicleEId) && void 0 !== uN ? uN : null;
                    null !== HN && (0, De.d)(this.Qd, HN, NN)
                  }
                } : null
              }), "Person" === KN) {
              var BN, jN, TN, hN;
              ON.K8(this.eId, ON.names.meshAttachments, {
                personFullBody: null !== (BN = null === (jN = (0, Ze.n)("head", null === (hN = HN.textures) || void 0 === hN ? void 0 : hN.head)) || void 0 === jN || null === (TN = jN.personModel) || void 0 === TN ? void 0 : TN.fullBody) && void 0 !== BN && BN
              });
              for (const NN of Re.t) {
                var RN, XN, YN;
                const nN = null === (RN = HN.textures) || void 0 === RN ? void 0 : RN[NN];
                nN && null !== (XN = (0, Ze.n)(NN, nN)) && void 0 !== XN && null !== (YN = XN.attachments) && void 0 !== YN && YN.length && we.d.Player.meshApi.updatePlayerCosmetic(this.eId, uN, NN, nN)
              }
              ON.K8(this.eId, ON.names.moveState), ON.K8(this.eId, "updateWalkingState", {
                Yq: uN,
                nuN: LN,
                walkingLegSwingDuration: Ge.o
              }), ON.K8(this.eId, "humanoidMesh", {
                Yq: uN,
                nuN: LN,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), ON.K8(this.eId, "animator", {
                Yq: uN,
                nuN: LN,
                modelLifeformType: "Player"
              }), Me.e.hasAnimation("Person") && ON.K8(this.eId, "rigAnimation", {
                target: "Person",
                Yq: uN
              }), ON.aON(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === KN && null !== uN) {
              ON.K8(this.eId, "animator", {
                Yq: uN,
                nuN: LN,
                modelLifeformType: null
              });
              const NN = (0, Ye.w)(HN.blockName);
              null !== NN && ON.K8(this.eId, "rigAnimation", {
                target: NN,
                Yq: uN
              })
            }
            ON.OrN(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: rN
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === HN.autoRotate && (ON.N_(this.eId, "meshRotation"), ON.K8(this.eId, "autoRotate"));
            const {
              lineToEId: gN
            } = HN;
            (0, Xe.G)(gN) || ON.K8(this.eId, "lineToEntity", {
              lineToEId: gN
            });
            const JN = tN.WT[tN.cW][this.eId];
            this.updateOverlayColour(null !== (NN = null === JN || void 0 === JN ? void 0 : JN.overlayColour) && void 0 !== NN ? NN : null), this.updateOpacity(null !== (nN = null === JN || void 0 === JN ? void 0 : JN.opacity) && void 0 !== nN ? nN : 1), this.updateZIndex(null !== (eN = null === JN || void 0 === JN ? void 0 : JN.zIndex) && void 0 !== eN ? eN : 0)
          },
          removeMeshComponent: () => {
            "Person" !== KN && "BloxdBlock" !== KN || ON.N_(this.eId, "rigAnimation"), ON.N_(this.eId, ON.names.mesh), ON.uON(this.eId, ON.names.meshAttachments) && ON.N_(this.eId, ON.names.meshAttachments), ON.N_(this.eId, "entityName"), ON.N_(this.eId, "autoRotate"), ON.N_(this.eId, "lineToEntity"), "Person" === KN ? (ON.N_(this.eId, ON.names.moveState), ON.N_(this.eId, "updateWalkingState"), ON.N_(this.eId, "humanoidMesh"), ON.N_(this.eId, "animator")) : "BloxdBlock" === KN && ON.N_(this.eId, "animator")
          },
          hideDist: null !== (nN = HN.hideDist) && void 0 !== nN ? nN : 80,
          movingHideDist: null !== (eN = HN.hideDist) && void 0 !== eN ? eN : 120,
          displayOutsideLoadedChunk: HN.hideDist > 100,
          immediatelyUpdate: !0,
          Ef: "BloxdBlock" === KN ? HN.blockName : KN
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.SB || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, ge.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(NN) {
        var nN, eN;
        if ("Person" !== this.meshKind) return;
        let tN = new ie.c(0, 0, 0, 0);
        if (null !== NN) {
          const nN = (0, Je.ab)(NN);
          tN = new ie.c(nN[0] / 255, nN[1] / 255, nN[2] / 255, .5)
        }
        const ON = null !== (nN = null === (eN = this.Qd.pG.SON(this.eId)) || void 0 === eN ? void 0 : eN.Yq) && void 0 !== nN ? nN : null;
        null !== ON && we.d.Player.meshApi.updateMeshOverlayColour(ON, tN)
      }
      updateZIndex(NN) {
        var nN;
        if ("Person" !== this.meshKind) return;
        const eN = null === (nN = this.Qd.pG.SON(this.eId)) || void 0 === nN ? void 0 : nN.Yq;
        "number" === typeof eN && this.Qd.Ir.Fq.setRenderingGroupId(eN, NN)
      }
      updateOpacity(NN) {
        const nN = this.Qd.pG.SON(this.eId);
        nN && ("number" !== typeof nN.Yq ? nN.mesh && "ParticleEmitter" !== this.meshKind && (0, ye.g)(nN.mesh, NN) : we.d.Player.meshApi.updateMeshOpacity(nN.Yq, NN))
      }
    }
    var ve = eN(43324);
    class Ie {
      constructor(NN, nN) {
        this.eId = nN, this.Qd = void 0, this.schema = void 0, this.Qd = NN.Qd
      }
      initClient(NN) {
        this.schema = NN, this.Qd.pG.add([NN.x, NN.y, NN.z], .1, .1, null, null, !1, !1, this.eId), this.Qd.pG.K8(this.eId, "smoothToServerPos"), ve.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(NN) {
        Ke.h.includes(NN) && ve.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        ve.e.remove(this.eId), this.Qd.pG.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: NN,
          volume: nN,
          refDistance: eN,
          maxHearDist: tN,
          rate: ON
        } = this.schema;
        return {
          soundName: NN,
          volume: nN,
          refDistance: eN,
          maxHearDist: tN,
          rate: ON
        }
      }
    }
    var Se = eN(3112),
      ke = eN(40340),
      Ue = eN(8931),
      Qe = eN(41998),
      le = eN(3125),
      xe = eN(42356),
      ae = eN(12002),
      Pe = eN(42696),
      Ee = eN(41953),
      me = eN(2196);
    class We {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.WVN = NN, this.Qd = nN, this.setupBudgetMs = eN, this.now = tN, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.SB = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.pY = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const NN of this.promotedSetups) {
            this.promotedSetups.delete(NN);
            const nN = this.queuedSetups.get(NN);
            nN && (this.queuedSetups.delete(NN), this.timedSetup(nN, NN))
          }
        }, this.createStateCallbacks = (0, ae.getStateCallbacks)(NN), this.roomStateCallbacks = this.createStateCallbacks(NN.state), this.roomState = NN.state, this.setupBudgetLeftMs = eN, this.lastRefillMs = tN()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.WVN.onStateChange(this.setUpPromoted), this.Qd.on("beforeInputs", this.onFrame), this.Qd.on("kr", this.pY)
      }
      setUpQueuedEntities(NN) {
        var nN;
        if ((null === (nN = (0, le.c)().client.getMsgHandler()) || void 0 === nN ? void 0 : nN.WVN) !== this.WVN) return this.Qd.off("beforeInputs", this.onFrame), this.Qd.off("kr", this.pY), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (NN && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (oe().copy(ze, this.Qd.pG.EY(this.Qd.cW)); this.setupBudgetLeftMs > 0;) {
            const NN = this.nearestQueued(ze);
            if (null === NN) return;
            this.setUpIfQueued(NN), this.setUpPromoted()
          }
      }
      nearestQueued(NN) {
        let nN = null,
          eN = 1 / 0;
        return this.queuedSetups.forEach(((tN, ON) => {
          const VN = function(NN, nN) {
            return (nN.x - NN[0]) ** 2 + (nN.y - NN[1]) ** 2 + (nN.z - NN[2]) ** 2
          }(NN, tN);
          (null === nN || VN < eN) && (nN = ON, eN = VN)
        })), nN
      }
      setUpOrQueue(NN, nN) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(NN, nN) ? this.timedSetup(NN, nN) : this.queuedSetups.set(nN, NN)
      }
      mustSetUpNow(NN, nN) {
        const eN = this.Qd.wW;
        if (nN === eN) return !0;
        const tN = this.roomState.entities.get(eN);
        return !(!tN || tN.ridingVehicleEId !== nN && tN.followingEId !== nN) || (qe(NN.type) === he.b || (0, le.c)().getFollowingEntities(nN).length > 0)
      }
      setUpIfQueued(NN) {
        const nN = this.queuedSetups.get(NN);
        nN && (this.queuedSetups.delete(NN), this.timedSetup(nN, NN))
      }
      promoteIfQueued(NN) {
        null !== NN && this.queuedSetups.has(NN) && this.promotedSetups.add(NN)
      }
      timedSetup(NN, nN) {
        const eN = this.now();
        this.setupEntity(NN, nN), this.setupBudgetLeftMs -= this.now() - eN
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.sG(((NN, nN) => {
          this.Qd.wW ? this.setUpOrQueue(NN, nN) : this.deferEntitySetupUntilInitInfo(NN, nN)
        })), this.roomStateCallbacks.entities.FQ(((NN, nN) => {
          const eN = this.deferredSetups.get(nN);
          eN && (ne.k.unsubscribe(eN), this.deferredSetups.delete(nN)), this.queuedSetups.delete(nN), this.detach(nN), (0, le.c)().client.disposeEntity(nN)
        }))
      }
      deferEntitySetupUntilInitInfo(NN, nN) {
        const eN = ne.k.bR("initInfoReceived", (() => {
          this.deferredSetups.delete(nN), this.setUpOrQueue(NN, nN)
        }));
        this.deferredSetups.set(nN, eN), (0, Se.onGameResetOnce)((() => {
          this.deferredSetups.get(nN) === eN && (ne.k.unsubscribe(eN), this.deferredSetups.delete(nN)), (0, le.c)().updatePositionAndPhysics(this.Qd.cW, {
            type: Ue.p.DEFAULT,
            tier: null
          }, !0), (0, le.c)().takeHeldPlayerBodySize(this.Qd.cW);
          const NN = this.Qd.pG.wON(this.Qd.cW);
          NN && (NN.movementType = Ue.m.NORMAL)
        }))
      }
      setupEntity(NN, nN) {
        const eN = nN === this.Qd.wW;
        if (eN)(0, le.c)().client.aNN(this.Qd.cW, null, null);
        else {
          const {
            type: eN
          } = NN, tN = qe(eN);
          if (void 0 === tN) return void
          function(NN, nN) {
            const eN = String(NN);
            if (Ae.has(eN)) return;
            Ae.add(eN);
            const tN = eN.length > 80 ? `${eN.slice(0,80)}...` : eN,
              ON = `No client handler for entity type ${JSON.stringify(tN)}, so entity ${nN} is not set up`;
            console.warn(ON), (0, me.reportClientError)("uncaught", ON, "unknown_entity_type")
          }(eN, nN);
          (0, le.c)().client.aNN(nN, NN, new tN((0, le.c)(), nN, eN))
        }
        const tN = this.createStateCallbacks(NN);
        if (eN) return this.setupMapSchemaCallbacks(nN, NN, tN, "armour"), this.setupScalarField(nN, NN, tN, "scale"), this.setupScalarField(nN, NN, tN, "ridingVehicleEId"), this.setupScalarField(nN, NN, tN, "followingEId"), this.setupScalarField(nN, NN, tN, "followingOffset"), void this.setupScalarField(nN, NN, tN, "shouldMatchFollowingEntityRotation");
        for (const ON of Be(NN.constructor)) NN[ON] instanceof Ve.MapSchema ? this.setupMapSchemaCallbacks(nN, NN, tN, ON) : this.setupScalarField(nN, NN, tN, ON)
      }
      setupMapSchemaCallbacks(NN, nN, eN, tN) {
        const ON = eN[tN],
          VN = new Map;
        ON.sG(((eN, ON) => {
          if (this.onEntityFieldChange(NN, nN, tN, {
              key: ON,
              value: eN
            }), !(eN instanceof Ve.Schema)) return;
          const uN = this.createStateCallbacks(eN),
            KN = [];
          for (const VN of Be(eN.constructor)) KN.push(this.listenForFutureChanges(uN, VN, (() => {
            this.onEntityFieldChange(NN, nN, tN, {
              key: ON,
              value: eN
            })
          })));
          VN.set(ON, (() => {
            for (const NN of KN) NN()
          }))
        })), ON.FQ(((eN, ON) => {
          var uN;
          null === (uN = VN.get(ON)) || void 0 === uN || uN(), VN.delete(ON), this.onEntityFieldChange(NN, nN, tN, {
            key: ON,
            value: null
          })
        })), this.addDetacher(NN, (() => {
          for (const NN of VN.values()) NN();
          VN.clear()
        }))
      }
      setupScalarField(NN, nN, eN, tN) {
        this.onEntityFieldChange(NN, nN, tN, nN[tN]);
        const ON = this.listenForFutureChanges(eN, tN, (eN => {
          this.onEntityFieldChange(NN, nN, tN, eN)
        }));
        this.addDetacher(NN, ON)
      }
      addDetacher(NN, nN) {
        let eN = this.detachers.get(NN);
        eN || (eN = [], this.detachers.set(NN, eN)), eN.push(nN)
      }
      detach(NN) {
        for (const eN of null !== (nN = this.detachers.get(NN)) && void 0 !== nN ? nN : []) {
          var nN;
          eN()
        }
        this.detachers.delete(NN)
      }
      listenForFutureChanges(NN, nN, eN) {
        return NN.listen(nN, eN, !1)
      }
      onEntityFieldChange(NN, nN, eN, tN) {
        switch (eN) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(tN);
            const nN = this.Qd.pG.aON((0, ke.c)(NN));
            nN && (nN.ridingVehicleEId = tN);
            break
          }
          case "armour":
            this.handleArmourChange(NN, tN);
            break;
          case "followingEId":
            this.promoteIfQueued(tN), this.handleFollowingEIdChange(NN, nN, tN);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(NN, eN, tN);
            break;
          case "scale":
            this.handleScaleChange(NN, tN);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(NN, tN);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(NN, tN);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(NN, tN);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(NN, eN, tN)
        }(0, le.c)().client.updateEntityField(NN, eN, tN)
      }
      handleArmourChange(NN, nN) {
        var eN, tN;
        const {
          key: ON,
          value: VN
        } = nN;
        (0, we.y)(NN, ON, null !== (eN = null === VN || void 0 === VN ? void 0 : VN.itemName) && void 0 !== eN ? eN : null, null !== (tN = null === VN || void 0 === VN ? void 0 : VN.enchantmentTier) && void 0 !== tN ? tN : null)
      }
      handleFollowingEIdChange(NN, nN, eN) {
        const tN = (0, ke.c)(NN),
          ON = tN === this.Qd.cW;
        if (this.Qd.pG.N_(tN, this.Qd.pG.names.JG), eN) this.Qd.pG.N_(tN, "smoothToServerPos"), this.Qd.pG.K8(tN, this.Qd.pG.names.JG, {
          yB: (0, ke.c)(eN),
          offset: Array.from(nN.followingOffset),
          oVN: nN.shouldMatchFollowingEntityRotation,
          DVN: !0,
          pVN: (NN, tN) => {
            if (oe().copy(NN, nN.followingOffset), nN.ridingVehicleEId === eN) {
              const nN = (0, ke.c)(eN),
                ON = (0, le.c)().getEntityHeading(nN, tN);
              oe().RT(NN, NN, oe().ZERO, ON)
            }
          }
        });
        else if (!ON) {
          this.Qd.pG.uON(tN, "smoothToServerPos") || this.Qd.pG.K8(tN, "smoothToServerPos");
          const NN = this.Qd.pG.getState(tN, "smoothToServerPos"),
            nN = this.Qd.pG.PNN(tN).position;
          (0, Ee.setServerPosition)(NN, nN[0], nN[1], nN[2])
        }
      }
      handleRotationChange(NN, nN, eN) {
        const tN = "xRotation" === nN ? 0 : "yRotation" === nN ? 1 : 2;
        for (const ON of (0, le.c)().getFollowingEntities(NN)) {
          const NN = this.Qd.pG.getState(ON, "meshRotation"),
            nN = this.Qd.pG.cVN(ON);
          NN && nN.oVN && (NN.serverSetRotation[tN] = eN)
        }
      }
      handleScaleChange(NN, nN) {
        const eN = (0, ke.c)(NN);
        if (ne.k.dr(`entityScale|${eN}`, nN), eN === this.Qd.cW) {
          var tN;
          (0, le.c)().removeFromEyeHeightCache(eN);
          const NN = this.Qd.pG.wON(this.Qd.cW),
            nN = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.physicsState) && void 0 !== tN ? tN : {
              type: Ue.p.DEFAULT,
              tier: null
            };
          return void(0, le.c)().updatePositionAndPhysics(this.Qd.cW, nN, !1)
        }
        const ON = (0, le.c)().getLifeformType(eN);
        if (null === ON) return;
        const {
          physicsBodyWidth: VN,
          physicsBodyHeight: uN
        } = (0, Pe.f)(nN, ON);
        this.Qd.pG.GVN(eN, VN, uN, VN)
      }
      handleBaseRenderHeadingChange(NN, nN) {
        const eN = this.Qd.pG.getState(NN, "meshRotation");
        eN && (eN.baseRenderRotation[1] = nN);
        for (const tN of (0, le.c)().getFollowingEntities(NN)) {
          const NN = this.Qd.pG.getState(tN, "meshRotation"),
            eN = this.Qd.pG.cVN(tN);
          NN && eN.oVN && (NN.baseRenderRotation[1] = nN)
        }
      }
      handleFollowingOffsetChange(NN, nN) {
        const eN = this.Qd.pG.cVN((0, ke.c)(NN));
        if (eN && eN.offset) {
          const NN = nN ? Array.from(nN) : oe().ZERO;
          eN.offset[0] = NN[0], eN.offset[1] = NN[1], eN.offset[2] = NN[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(NN, nN) {
        const eN = this.Qd.pG.cVN((0, ke.c)(NN));
        eN && (eN.oVN = null === nN || void 0 === nN || nN)
      }
      handlePositionChange(NN, nN, eN) {
        if (this.Qd.pG.uON(NN, "smoothToServerPos")) {
          const tN = this.Qd.pG.getState(NN, "smoothToServerPos");
          (0, Ee.setServerPositionAxis)(tN, Nt[nN], eN)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.sG(((NN, nN) => {
          this.allItems[nN] = NN, (0, Qe.m)(this.Qd, nN, [NN.x, NN.y, NN.z], NN.id, {
            amount: NN.amount,
            attributes: JSON.parse(NN.attributes),
            FN: (0, ee.e)(this.Qd).cantPickUpItem(nN),
            size: NN.size,
            predictedAt: (0, le.c)().client.itemDropPrediction.onServerItemAdded(nN)
          });
          const eN = this.createStateCallbacks(NN);
          for (const tN of Be(Fe)) this.onItemFieldChange(nN, tN, NN[tN]), this.addDetacher(nN, this.listenForFutureChanges(eN, tN, (NN => {
            this.onItemFieldChange(nN, tN, NN)
          })))
        })), this.roomStateCallbacks.items.FQ(((NN, nN) => {
          delete this.allItems[nN], this.detach(nN), (0, le.c)().client.itemDropPrediction.onServerItemRemoved(nN), this.Qd.pG.uON(nN, this.Qd.pG.names.itemState) && this.Qd.pG.deleteEntity(nN), (0, ee.e)(this.Qd).disposeEntity(nN)
        }))
      }
      onItemFieldChange(NN, nN, eN) {
        if (nN in Nt) {
          if (this.Qd.pG.uON(NN, "itemState")) {
            const tN = this.Qd.pG.getState(NN, "smoothToServerPos");
            (0, Ee.setServerPositionAxis)(tN, Nt[nN], eN), (0, le.c)().client.itemDropPrediction.onServerItemMoved(NN)
          }
          return
        }
        if (!this.Qd.pG.uON(NN, "itemState")) return;
        const tN = this.Qd.pG.getState(NN, "itemState");
        "amount" === nN && eN !== tN.amount && (tN.creationTime = Date.now()), tN[nN] = "attributes" === nN ? JSON.parse(eN) : eN
      }
      dispose() {
        if (!this.SB) {
          this.SB = !0, this.Qd.off("beforeInputs", this.onFrame), this.Qd.off("kr", this.pY), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const NN of this.deferredSetups.values()) ne.k.unsubscribe(NN);
          this.deferredSetups.clear(), this.Qd.pG.N_(this.Qd.cW, this.Qd.pG.names.JG);
          for (const NN in this.allItems) this.Qd.pG.deleteEntity(NN), delete this.allItems[NN];
          for (const NN of [...this.detachers.keys()]) this.detach(NN);
          (0, ee.e)(this.Qd).clear();
          for (const NN of (0, le.c)().client.iterateEntityIds())(0, le.c)().client.disposeEntity(NN)
        }
      }
    }
    const ze = [0, 0, 0];

    function qe(NN) {
      if ("string" !== typeof NN) return;
      const nN = NN.indexOf("|"),
        eN = -1 === nN ? NN : NN.slice(0, nN),
        tN = et();
      return Object.hasOwn(tN, eN) ? tN[eN] : void 0
    }
    const Ae = new Set;
    const Nt = {
      x: 0,
      y: 1,
      z: 2
    };
    let nt = null;

    function et() {
      return null !== nt || (nt = {
        ...Object.fromEntries(Ke.l.map((NN => {
          const {
            Ef: nN
          } = (0, xe.e)(NN);
          return [NN, nN]
        }))),
        Pebble: he.b,
        Snowball: he.b,
        "Snowball Launcher": he.b,
        "Reinforced Pebble": he.b,
        Bullet: he.b,
        "Reinforced Ball": he.b,
        Ball: he.b,
        Mango: he.b,
        "Moonstone Orb": he.b,
        ...Object.fromEntries(ue.y.map((NN => [(0, Je.Dc)(NN), he.b]))),
        Arrow: he.b,
        "Arrow of Speed": he.b,
        "Arrow of Poison": he.b,
        "Arrow of Slowness": he.b,
        "Arrow of Weakness": he.b,
        "Arrow of Knockback": he.b,
        "Arrow of Strength": he.b,
        "Arrow of Invisibility": he.b,
        "Arrow of Jumping": he.b,
        "Arrow of Defense": he.b,
        "Arrow of Instant Healing": he.b,
        "Arrow of Instant Damage": he.b,
        "Arrow of Regeneration": he.b,
        "Arrow of Haste": he.b,
        "Arrow of Shield": he.b,
        "Arrow of Double Jump": he.b,
        "Arrow of Heat Resistance": he.b,
        "Arrow of X-Ray Vision": he.b,
        "Arrow of Mining Yield": he.b,
        "Arrow of Brain Rot": he.b,
        "Arrow of Milk": he.b,
        Fireball: he.b,
        "Bouncy Bomb": he.b,
        RPG: he.b,
        "Obby RPG": he.b,
        "Super RPG": he.b,
        "Grenade Launcher": he.b,
        Iceball: he.b,
        Coconut: he.b,
        "Splash Speed Potion": he.b,
        "Splash Defense Potion": he.b,
        "Splash Strength Potion": he.b,
        "Splash Invisibility Potion": he.b,
        "Splash Jump Potion": he.b,
        "Splash Knockback Potion": he.b,
        "Splash Poison Potion": he.b,
        "Splash Speed Potion II": he.b,
        "Splash Defense Potion II": he.b,
        "Splash Strength Potion II": he.b,
        "Splash Jump Potion II": he.b,
        "Splash Knockback Potion II": he.b,
        "Splash Poison Potion II": he.b,
        "Splash Slowness Potion": he.b,
        "Splash Slowness Potion II": he.b,
        "Splash Weakness Potion": he.b,
        "Splash Weakness Potion II": he.b,
        "Splash Milk Potion": he.b,
        "Splash Instant Damage Potion": he.b,
        "Splash Instant Damage Potion II": he.b,
        "Splash Instant Healing Potion": he.b,
        "Splash Instant Healing Potion II": he.b,
        "Splash Regeneration Potion": he.b,
        "Splash Regeneration Potion II": he.b,
        "Splash Haste Potion": he.b,
        "Splash Haste Potion II": he.b,
        "Splash Shield Potion": he.b,
        "Splash Shield Potion II": he.b,
        "Splash Double Jump Potion": he.b,
        "Splash Heat Resistance Potion": he.b,
        "Splash X-Ray Vision Potion": he.b,
        "Splash Mining Yield Potion": he.b,
        "Splash Mining Yield Potion II": he.b,
        "Splash Brain Rot Potion": he.b,
        "Yellow Paintball Gun": he.b,
        "White Paintball Gun": he.b,
        "Red Paintball Gun": he.b,
        "Purple Paintball Gun": he.b,
        "Pink Paintball Gun": he.b,
        "Orange Paintball Gun": he.b,
        "Magenta Paintball Gun": he.b,
        "Lime Paintball Gun": he.b,
        "Light Gray Paintball Gun": he.b,
        "Light Blue Paintball Gun": he.b,
        "Green Paintball Gun": he.b,
        "Gray Paintball Gun": he.b,
        "Cyan Paintball Gun": he.b,
        "Brown Paintball Gun": he.b,
        "Blue Paintball Gun": he.b,
        "Black Paintball Gun": he.b,
        "Yellow Heavy Paintball Gun": he.b,
        "White Heavy Paintball Gun": he.b,
        "Red Heavy Paintball Gun": he.b,
        "Purple Heavy Paintball Gun": he.b,
        "Pink Heavy Paintball Gun": he.b,
        "Orange Heavy Paintball Gun": he.b,
        "Magenta Heavy Paintball Gun": he.b,
        "Lime Heavy Paintball Gun": he.b,
        "Light Gray Heavy Paintball Gun": he.b,
        "Light Blue Heavy Paintball Gun": he.b,
        "Green Heavy Paintball Gun": he.b,
        "Gray Heavy Paintball Gun": he.b,
        "Cyan Heavy Paintball Gun": he.b,
        "Brown Heavy Paintball Gun": he.b,
        "Blue Heavy Paintball Gun": he.b,
        "Black Heavy Paintball Gun": he.b,
        "Toxin Ball": he.b,
        "Splash Aura XP Potion": he.b,
        "Splash Aura XP Potion II": he.b,
        "Arrow of Aura XP": he.b,
        Firecracker: he.b,
        "Rainbow Firecracker": he.b,
        "White Firecracker": he.b,
        "Orange Firecracker": he.b,
        "Magenta Firecracker": he.b,
        "Light Blue Firecracker": he.b,
        "Yellow Firecracker": he.b,
        "Lime Firecracker": he.b,
        "Pink Firecracker": he.b,
        "Gray Firecracker": he.b,
        "Light Gray Firecracker": he.b,
        "Cyan Firecracker": he.b,
        "Purple Firecracker": he.b,
        "Blue Firecracker": he.b,
        "Brown Firecracker": he.b,
        "Green Firecracker": he.b,
        "Red Firecracker": he.b,
        "Black Firecracker": he.b,
        "Firecracker Pebble": he.b,
        "Rainbow Firecracker Pebble": he.b,
        "White Firecracker Pebble": he.b,
        "Orange Firecracker Pebble": he.b,
        "Magenta Firecracker Pebble": he.b,
        "Light Blue Firecracker Pebble": he.b,
        "Yellow Firecracker Pebble": he.b,
        "Lime Firecracker Pebble": he.b,
        "Pink Firecracker Pebble": he.b,
        "Gray Firecracker Pebble": he.b,
        "Light Gray Firecracker Pebble": he.b,
        "Cyan Firecracker Pebble": he.b,
        "Purple Firecracker Pebble": he.b,
        "Blue Firecracker Pebble": he.b,
        "Brown Firecracker Pebble": he.b,
        "Green Firecracker Pebble": he.b,
        "Red Firecracker Pebble": he.b,
        "Black Firecracker Pebble": he.b,
        "Blinding Pebble": he.b,
        Poop: he.b,
        "Wood Boomerang": he.b,
        "Stone Boomerang": he.b,
        "Iron Boomerang": he.b,
        "Gold Boomerang": he.b,
        "Diamond Boomerang": he.b,
        "Amethite Boomerang": he.b,
        "Magmasteel Boomerang": he.b,
        "Rubellite Boomerang": he.b,
        "Serpentite Boomerang": he.b,
        "Moonstone Boomerang": he.b,
        "67 Base Projectile": he.b,
        "67 Boosted Projectile": he.b,
        "Capitano Grenade": he.b,
        "Scatter Pellet": he.b,
        "Lucky Bomb": he.b,
        "Unlucky Bomb": he.b,
        "Swap Orb": he.b,
        Mesh: pe,
        AudioEntity: Ie
      }), nt
    }
  },
  43365: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      f: () => uN
    });
    var tN = eN(742),
      ON = eN(41924);
    const VN = 4e4;
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = NN, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(NN, nN, eN) {
        const VN = (0, tN.T)(NN),
          uN = (0, tN.T)(nN),
          KN = (0, tN.T)(eN),
          HN = this.now();
        if (VN !== this.lastChunkX || uN !== this.lastChunkY || KN !== this.lastChunkZ) {
          this.lastChunkX = VN, this.lastChunkY = uN, this.lastChunkZ = KN, this.lastChunkId = (0, ON.b)(VN, uN, KN), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, HN);
          for (const [NN, nN] of this.editedAt) {
            if (nN >= HN - 3e5) break;
            this.editedAt.delete(NN)
          }
        } else this.editedAt.set(this.lastChunkId, HN)
      }
      chunksEditedSince(NN) {
        const nN = [];
        for (const [eN, tN] of this.editedAt) tN >= NN && nN.push(eN);
        return nN
      }
    }
  },
  43412: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => Bn,
      g: () => Pn,
      i: () => pn,
      j: () => En
    });
    var tN = eN(3112),
      ON = eN(11572),
      VN = eN(40836),
      uN = eN(40845),
      KN = eN(1783),
      HN = eN(40316),
      FN = eN(43324),
      fN = eN(43315),
      rN = eN(3224),
      dN = eN(42095),
      LN = eN(43417),
      BN = eN(772),
      jN = eN(435),
      TN = eN(27),
      hN = eN(2468),
      RN = eN(4050),
      XN = eN(40),
      YN = eN(2400),
      gN = eN(2378),
      JN = eN(5527);
    class iN {
      constructor(NN) {
        this.storeForMs = NN, this.clicks = new JN.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const NN = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < NN;) this.clicks.dequeue()
      }
      getNumClicksInMs(NN) {
        let nN = 0;
        return this.clicks.forEach((eN => {
          eN > Date.now() - NN && nN++
        })), nN
      }
      getMaxClickSeparationInMs(NN) {
        if (0 === this.clicks.size) return this.storeForMs;
        let nN = 0,
          eN = Date.now() - NN;
        this.clicks.forEach((tN => {
          tN < Date.now() - NN || (nN = Math.max(nN, Math.abs(tN - eN)), eN = tN)
        }));
        const tN = Math.abs(Date.now() - eN);
        return Math.max(nN, tN)
      }
    }
    class wN {
      constructor(NN) {
        this.storeForMs = NN, this.clickDownDurations = new JN.c
      }
      registerClickDownDuration(NN) {
        this.clickDownDurations.enqueue({
          dur: NN,
          atTime: Date.now()
        });
        const nN = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < nN;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(NN) {
        if (NN > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let nN = 0,
          eN = 0;
        return this.clickDownDurations.forEach((tN => {
          tN.atTime > Date.now() - NN && (nN++, eN = Math.max(eN, tN.dur))
        })), `${nN}:${eN}`
      }
    }
    var ZN = eN(40561),
      bN = eN(43423),
      GN = eN(21),
      sN = eN(3125),
      cN = eN(1650),
      oN = eN(3990),
      yN = eN(6393),
      CN = eN(817),
      MN = eN(42365),
      DN = eN(42584),
      pN = eN(742),
      vN = eN(40553),
      IN = eN(12),
      SN = eN(12141),
      kN = eN(423),
      UN = eN(888),
      QN = eN(43432),
      lN = eN(43436),
      xN = eN(43445),
      aN = eN(42396),
      PN = eN(43456),
      EN = eN(42286),
      mN = eN(5870),
      WN = eN(2004),
      zN = eN(4036),
      qN = eN(2892),
      AN = eN(40282),
      Nn = eN(40288),
      nn = eN(43449),
      en = eN(42162);
    const tn = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function On() {
      var NN, nN;
      return !(null === (NN = (0, sN.c)().client) || void 0 === NN || null === (nN = NN.freeCameraController) || void 0 === nN || !nN.movesFly())
    }

    function Vn(NN) {
      const nN = NN.on.bind(NN);
      NN.on = (NN, eN) => {
        YN.z.has(NN) ? nN(NN, eN) : nN(NN, (nN => {
          var tN;
          return null !== (tN = (0, sN.c)().client) && void 0 !== tN && tN.isReplayMode() ? function(NN) {
            return NN in tn
          }(NN) && On() ? eN(nN) : void 0 : eN(nN)
        }))
      }
    }
    const un = 5e3,
      Kn = 1;
    let Hn, Fn = Kn,
      fn = 0;
    const rn = !0;
    let dn = rn;
    hN.e.subscribe("_ignoreBasicBoards", (NN => {
      dn = NN
    })), (0, tN.onGameReset)((() => {
      dn = rn
    }));
    let Ln = null;
    const Bn = () => Ln;
    let jn, Tn, hn;
    var Rn, Xn, Yn, gn, Jn, wn, Zn, bn, Gn;
    const sn = ["b", 0, 1, 8, "c", 9, 25, 7, 135, 218, "d", 255, "length", 127, "a", "e", "undefined", void 0, 206, 78, 2, 63, 6, "fromCodePoint", 12, "push", 215, 3, 235, 162, "i", 205, 91, 8191, 88, 13, 14, 33, 80, 5, 4, 141, "h", 179, 85, "f", 178, 234, 73, 236, 66, 16, 512, 72, 23, 90, 211, 113, 59, 15, 31, 245, 147, 132, "g", 240, 98, 79, 1023, 173, 128, 18, 32, 94, 24, 10, 19, 64, 144, 65535, !1, 43, 108, 129, 82, 28, 114, 49, !0, 232, 115, 118, 208, 75];

    function cn(...NN) {
      return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
        for (Dn(NN[sn[12]] = sn[2], NN[sn[5]] = ':QgshoSVkr+HiPBLx%w?3C8&{KyN!Il|,O>]/6[X.Fuc)=M<T#ZWUR$`ApD29YmeJv~54_jfd^z7@q}0a1b"tGn;*(E', NN[sn[0]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[0]].length, NN[sn[10]] = [], NN[-sn[8]] = sn[1], NN[-sn[9]] = sn[1], NN[sn[7]] = -sn[2]), NN[sn[3]] = sn[1]; NN[sn[3]] < NN[sn[4]]; NN[sn[3]]++)
          if (NN[-sn[6]] = NN[sn[5]].indexOf(NN[sn[0]][NN[sn[3]]]), NN[-sn[6]] !== -sn[2])
            if (NN[sn[7]] < sn[1]) NN[sn[7]] = NN[-sn[6]];
            else {
              Dn(NN[sn[7]] += NN[-sn[6]] * sn[32], NN[-sn[8]] |= NN[sn[7]] << NN[-sn[9]], NN[-sn[9]] += (NN[sn[7]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
              do {
                Dn(NN[sn[10]].push(NN[-sn[8]] & sn[11]), NN[-sn[8]] >>= sn[3], NN[-sn[9]] -= sn[3])
              } while (NN[-sn[9]] > sn[7]);
              NN[sn[7]] = -sn[2]
            } return NN[sn[7]] > -sn[2] && NN[sn[10]].push((NN[-sn[8]] | NN[sn[7]] << NN[-sn[9]]) & sn[11]), yn(NN[sn[10]])
      }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
    }

    function yn(...NN) {
      return NN[sn[12]] = sn[2], typeof gn !== sn[16] && gn ? (new gn).decode(new Jn(NN[sn[1]])) : typeof wn !== sn[16] && wn ? wn.from(NN[sn[1]]).toString("utf-8") : Gn(NN[sn[1]])
    }

    function Cn(...NN) {
      if (NN[sn[12]] = sn[27], NN[sn[1]] === cn(103)) return NN[sn[2]] + NN[sn[20]]
    }

    function Mn() {}

    function Dn() {
      Dn = function() {}
    }

    function pn(NN) {
      function nN() {
        return NN.pG.TVN(NN.cW)
      }
      Vn(NN.inputs.down), Vn(NN.inputs.up);
      for (const tN of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const nN = (nN, eN) => {
          var ON, VN;
          if (On()) {
            var uN;
            const ON = tn[tN];
            var KN, HN;
            if (ON) null === (KN = (0, sN.c)().client) || void 0 === KN || null === (HN = KN.freeCameraController) || void 0 === HN || HN.handlefreeCamKeyPress(ON, nN, eN);
            return void(eN || null !== (uN = (0, sN.c)().client) && void 0 !== uN && uN.isReplayMode() || (NN.pG.gVN()[tN] = !1))
          }
          if (null !== (ON = (0, sN.c)().client) && void 0 !== ON && null !== (VN = ON.freeCameraController) && void 0 !== VN && VN.isKeyPressOverriden(nN)) return;
          NN.pG.gVN()[tN] = eN
        };
        NN.inputs.down.on(tN, (NN => nN(NN, !0))), NN.inputs.up.on(tN, (NN => nN(NN, !1)))
      }
      NN.inputs.down.on("crouch", (() => {
        if (On()) return;
        if (!NN.RJ.canCrouch) return;
        const nN = NN.pG.gVN();
        GN.d.get("clientEscMenuOptions").crouchIsToggle && (nN.crouchToggled = !nN.crouchToggled && !nN.padSneakToggled), nN.padSneakToggled = !1
      }));
      const eN = () => {
        const NN = nN();
        NN.isGun() && NN.inaccuracyCalculator.jump()
      };
      NN.inputs.down.on("jump", (NN => {
        On() || (eN(), jn(NN))
      }));
      for (const tN of YN.k) NN.inputs.down.on(tN, (NN => {
        var nN, eN;
        null !== (nN = (0, sN.c)().client) && void 0 !== nN && null !== (eN = nN.freeCameraController) && void 0 !== eN && eN.handlefreeCamKeyPress(tN, NN, !0) && (NN.preventDefault(), NN.stopPropagation())
      })), NN.inputs.up.on(tN, (NN => {
        var nN, eN;
        null !== (nN = (0, sN.c)().client) && void 0 !== nN && null !== (eN = nN.freeCameraController) && void 0 !== eN && eN.handlefreeCamKeyPress(tN, NN, !1) && (NN.preventDefault(), NN.stopPropagation())
      }));
      NN.inputs.down.on("recordGame", (() => {
        var NN, nN;
        null === (NN = (0, sN.c)().client) || void 0 === NN || null === (nN = NN.gameRecorder) || void 0 === nN || nN.toggleRecording()
      })), NN.inputs.down.on("recordClip", (() => {
        var NN, nN;
        (0, ZN.c)() || null === (NN = (0, sN.c)().client) || void 0 === NN || null === (nN = NN.gameRecorder) || void 0 === nN || nN.saveClip()
      }));
      for (const tN of YN.z) NN.inputs.down.on(tN, (() => {
        var NN;
        if ((0, bN.b)()) return;
        if ("replayViewerOpen" === tN) return void TN.k.dr("replayViewer|requested", "toggle");
        const nN = null === (NN = (0, sN.c)().client) || void 0 === NN ? void 0 : NN.gameReplayer;
        ((0, ZN.c)() || null !== nN && void 0 !== nN && nN.isReplayMode()) && (null === nN || void 0 === nN || nN.handleAction(tN))
      }));
      const KN = new iN(3e4),
        dN = new wN(4e4);
      let LN = 0;
      const XN = NN => {
          let nN = 0,
            eN = null;
          const tN = nN => null !== nN && nN === eN && (eN = null, NN(), !0);
          return {
            press: () => (nN++, (0, QN.c)() || (tN(eN), eN = nN), nN),
            owns: NN => NN === eN,
            release: tN
          }
        },
        JN = (NN, eN) => {
          eN && En(BN.b.TouchDownFirePrimary), NN ? SN() : ((0, DN.h)(), nN().duN()), eN || En(BN.b.DownFirePrimary), Pn(!0), KN.click();
          const ON = KN.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            VN = KN.getMaxClickSeparationInMs(1e4) < 20,
            uN = KN.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (ON || VN || uN) {
            let NN;
            if (ON) NN = 30;
            else if (VN) NN = 50;
            else {
              if (!uN) throw new Error("???");
              NN = 70
            }(0, tN.sendColyMessage)(rN.Vj, NN)
          }
        },
        yN = new lN.c,
        CN = XN((() => {
          lN.c.stopRunning();
          const NN = Date.now() - LN;
          dN.registerClickDownDuration(NN), nN().HuN(), En(BN.b.UpFirePrimary), Pn(!1);
          const eN = dN.clickDownDurationsCheck(4e4);
          (0, tN.sendColyMessage)(rN.sg, eN)
        }));
      let MN = 0;
      NN.inputs.down.on("primary-fire", (function(NN) {
        MN = CN.press(), CN.owns(MN) && (LN = Date.now(), Math.abs(performance.now() - NN.timeStamp) > 5e3 || (JN(NN.altKey, "changedTouches" in NN), jn(NN)))
      })), NN.inputs.up.on("primary-fire", (function(NN) {
        CN.release(MN) && jn(NN, !0)
      }));
      const pN = () => {
          nN().zdN(), En(BN.b.DownFireSecondary), Pn(!0), NN.atN && !NN.atN.position && (0, fN.i)()
        },
        vN = XN((() => {
          nN().KuN(), En(BN.b.UpFireSecondary), Pn(!1)
        }));
      let IN = 0;
      NN.inputs.down.on("alt-fire", (function(NN) {
        IN = vN.press(), vN.owns(IN) && (pN(), jn(NN))
      })), NN.inputs.up.on("alt-fire", (function(NN) {
        vN.release(IN) && jn(NN, !0)
      }));
      const SN = () => nN().NLN();
      NN.inputs.down.on("mid-fire", (() => {
        (0, QN.c)() || SN()
      }));
      const PN = NN => {
          (0, tN.sendColyMessage)(rN.zh, NN, !0)
        },
        Hn = NN => {
          (0, tN.sendColyMessage)(rN.Ah, {
            Mu: NN,
            held: rn()
          }, !0)
        };
      for (const tN of ["SpecialAction1", "SpecialAction2"]) NN.inputs.down.on(tN, (() => {
        PN(tN)
      })), NN.inputs.up.on(tN, (() => {
        Hn(tN)
      }));
      const fn = () => {
        const NN = nN();
        NN.isGun() && NN.reload(Date.now())
      };
      NN.inputs.down.on("ReloadGun", fn);
      const rn = () => {
        let nN = "a";
        return NN.physics.testSolid.toString().includes("FL") || (nN = "b"), nN
      };
      NN.inputs.down.on("OpenInventory", (NN => {
        (0, WN.K)() || NN.preventDefault(), (0, WN.U)(NN, "inventory", (0, xN.e)((0, sN.g)()))
      })), NN.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const dn = NN => {
        TN.k.dr("DropItemKeyPressed", NN)
      };
      NN.inputs.down.on("DropItem", (() => {
        dn(NN.pG.gVN().crouch)
      })), NN.inputs.down.on("OpenShop", (nN => {
        (0, ZN.c)() || "inGame" === GN.d.get("gameState") && (0, WN.S)(nN, jN.o.SHOP, !(0, ON.e)(NN.RJ.shopInfo))
      })), NN.inputs.down.on("OpenLobbyLeaderboard", (nN => {
        (0, ZN.c)() || "inGame" === GN.d.get("gameState") && (0, WN.V)(nN, (0, nn.d)(NN.RJ), (0, zN.p)())
      })), NN.inputs.down.on("HideUi", (() => {
        TN.k.dr("showUi", !1)
      })), NN.inputs.up.on("HideUi", (() => {
        TN.k.dr("showUi", !0)
      }));
      const Bn = NN => {
        0 === NN && (NN = 10), TN.k.dr("setSelectedInventorySlotI", NN - 1), TN.k.dr("numkeyPressed", NN)
      };
      for (let tN = 1; tN <= 10; tN++) NN.inputs.down.on("HotBarSlot" + tN.toString(), (() => {
        Bn(tN)
      }));
      NN.inputs.down.on("OpenTasksAndLeaderboard", (nN => {
        const eN = (0, zN.s)();
        eN ? (0, WN.W)(nN, !0, eN) : (0, WN.U)(nN, "retentionFeatures", !(!NN.RJ._tasks && !NN.RJ._availableLeaderboards))
      })), NN.inputs.down.on("OpenCodeEditor", (nN => {
        (0, WN.W)(nN, (0, oN.c)((0, cN.b)()), (() => {
          (0, oN.k)(NN.pG.EY(NN.cW), "key")
        }))
      })), NN.inputs.bind("ToggleFullCoordinateOverlay", "F3"), NN.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        TN.k.dr("toggleFullCoordinateOverlay")
      }));
      const hn = () => {
        (0, sN.c)().client.cameraController.swapCameraZoom()
      };
      NN.inputs.down.on("SwapCameraZoom", hn), NN.inputs.down.on("OpenInviteLink", RN.c), NN.inputs.bind("Y", "KeyY"), NN.inputs.down.on("Y", (NN => {
        (0, ZN.c)() || TN.k.dr("YKeyPressed")
      })), NN.inputs.bind("X", "KeyX"), NN.inputs.down.on("X", (NN => {
        (0, ZN.c)() || TN.k.dr("XKeyPressed")
      })), NN.inputs.down.on("OpenEmoteWheel", (() => {
        TN.k.dr("requestEmoteWheelHoldOpen")
      })), NN.inputs.up.on("OpenEmoteWheel", (() => {
        TN.k.dr("requestEmoteWheelHoldRelease")
      })), NN.inputs.down.on("Zoom", (() => {
        "inGame" === GN.d.get("gameState") && (0, sN.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), NN.inputs.up.on("Zoom", (() => {
        (0, sN.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), vn();
      const Rn = NN => function() {
        return Tn(), NN(...arguments)
      };

      function Xn(NN) {
        "inGame" !== GN.d.get("gameState") || (0, WN.v)() || (TN.k.dr("ctrlCrouchWithoutFullscreen"), NN.preventDefault())
      }
      Ln = {
        primaryFireDown: Rn((NN => {
          const nN = CN.press();
          return CN.owns(nN) && (LN = Date.now(), JN(!1, !1), NN && yN.start()), nN
        })),
        primaryFireUp: Rn((NN => {
          CN.release(NN)
        })),
        altFireDown: Rn((() => {
          const NN = vN.press();
          return vN.owns(NN) && pN(), NN
        })),
        altFireUp: Rn((NN => {
          vN.release(NN)
        })),
        jumpDown: Rn(eN),
        specialActionDown: Rn(PN),
        specialActionUp: Rn(Hn),
        reloadGun: Rn(fn),
        dropItem: Rn(dn),
        swapCameraZoom: Rn(hn),
        zoom: Rn((NN => {
          (0, sN.c)().client.cameraController.setZoomKeyHeld("pad", NN)
        })),
        pickBlock: Rn(SN)
      }, NN.inputs.down.on("ctrlCrouch", Xn), NN.inputs.up.on("ctrlCrouch", Xn), NN.inputs.bind("ctrlCrouch", "ControlLeft");
      const Yn = NN => {
        "inGame" === GN.d.get("gameState") && NN.ctrlKey && !(0, WN.v)() && NN.preventDefault()
      };
      document.addEventListener("keydown", Yn), document.addEventListener("keyup", Yn), document.addEventListener("keypress", Yn), NN.inputs.bind("Alt", "AltLeft", "AltRight"), NN.inputs.down.on("Alt", (NN => {
        NN.preventDefault()
      }));
      const gn = nN => (0, EN.j)(NN, nN),
        Jn = nN => (0, EN.m)(NN, nN),
        wn = [0, 0, 0],
        Zn = [0, 0, 1];
      NN.on("afterRender", (nN => {
        Nn.k.frame(nN, NN.camera.heading, NN.camera.pitch, Nn.h.drawn), (0, VN.g)(NN.camera.heading), (0, uN.f)(NN.camera.heading), (0, EN.n)(NN, wn, Zn), (0, sN.c)().client.triggerGameCallback("onAfterRender", nN, {
          cameraHeading: NN.camera.heading,
          cameraPitch: NN.camera.pitch,
          cameraPosition: wn,
          cameraDirection: Zn,
          tanHalfFovX: (0, EN.b)(NN),
          tanHalfFovY: Math.tan(NN.Ir.CnN().fov / 2),
          screenBandPct: {
            x: mN.b,
            y: (0, mN.j)()
          },
          projectWorldPosToScreenPos: gn,
          projectWorldPosToViewport: Jn
        })
      })), NN.camera.qE = (0, AN.startLookDebug)("js"), NN.inputs.jW = AN.noteLookDroppedCopy, (0, qN.n)("remesh") && (0, en.l)(NN), NN.on("beforeInputs", (() => {
        if ((0, bN.b)()) return NN.inputs.bNN.dx = 0, void(NN.inputs.bNN.dy = 0);
        if (NN.camera.bNN.dx += NN.inputs.bNN.dx, NN.camera.bNN.dy += NN.inputs.bNN.dy, 0 !== NN.inputs.bNN.dx || 0 !== NN.inputs.bNN.dy) {
          NN.pG.getState(NN.cW, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        NN.inputs.bNN.dx = 0, NN.inputs.bNN.dy = 0
      }));
      let bn = 0;
      const Gn = [0, 0, 0],
        sn = [0, 0, 0],
        cn = {
          base: Gn,
          max: sn
        },
        yn = NN => {
          const nN = UN.d.droppedBlockSize / 2;
          return [0, 1, 2].every((eN => NN[eN] >= Gn[eN] - nN && NN[eN] <= sn[eN] + nN))
        };
      NN.on("kr", (function(nN) {
        TN.k.dr("noaTick", nN);
        const eN = (0, sN.c)().client;
        if (eN.triggerGameCallback("kr", nN), eN.isClientGameSessionActive()) try {
          FN.e.kr(nN)
        } catch (uN) {
          console.error("Error ticking audio entities", uN)
        }
        if (!NN.pG.BVN(NN.cW).isAlive) return;
        Date.now() - bn > 9e3 && (! function() {
          const NN = (0, sN.g)();
          "number" === typeof NN.RJ.speedMultiplier && "number" === typeof NN.RJ.jumpAmount && (0, tN.sendColyMessage)(rN._h, {
            pF: (0, kN.d)(NN.RJ.speedMultiplier),
            vF: (0, kN.c)(NN.RJ.jumpAmount),
            IF: (0, kN.d)(NN.RJ.crouchingSpeed),
            SF: (0, kN.d)(NN.RJ.walkingSpeed),
            kF: (0, kN.d)(NN.RJ.runningSpeed),
            UF: (0, kN.c)(NN.ItN),
            QF: NN.pG.wON(NN.cW).jumpForce,
            lF: NN.pG.PNN(1).width,
            xF: NN.pG.PNN(1).height,
            aF: NN.pG.VNN(1).aF
          }, !0)
        }(), bn = Date.now());
        const ON = NN.pG.gVN();
        if ((ON.jump || ON.forward || ON.backward || ON.left || ON.right || ON.sprint) && TN.k.dr("usedKeyboard"), NN.pG.zON(NN.cW) && !0 === NN.RJ.canPickUpItems) {
          const nN = NN.pG.EY(NN.cW),
            eN = (0, gN.n)(Fn),
            ON = (0, gN.q)(Fn);
          Gn[0] = nN[0] - eN, Gn[1] = nN[1] - .6 * ON, Gn[2] = nN[2] - eN, sn[0] = nN[0] + eN, sn[1] = nN[1] + UN.d.Xh + .6 * ON, sn[2] = nN[2] + eN;
          const VN = NN.pG.urN(cn, NN.pG.names.autoRotate),
            {
              itemDropPrediction: uN
            } = (0, sN.c)().client,
            KN = tN.offlineInputReplay.holdsInput();
          if (VN.length > 0)
            for (const FN of VN) {
              const nN = NN.pG.getState(FN, "itemState");
              if (void 0 === nN || Date.now() - nN.creationTime < 500) continue;
              let eN = FN,
                ON = null;
              if (nN.FN) {
                const NN = uN.pickupTarget(FN, yn, KN);
                if (null === NN) continue;
                ({
                  bF: eN,
                  cF: ON
                } = NN)
              }
              const VN = NN.pG.getState(eN, "itemState");
              if (VN.FN && null === ON) continue;
              let dN = 0,
                LN = null,
                BN = !1;
              if (0 === VN.amount) BN = !0;
              else {
                const {
                  amountPickedUp: nN
                } = NN.pG.EON(NN.cW).pickUpItem({
                  name: VN.name,
                  typeObj: VN.typeObj,
                  amount: VN.amount,
                  attributes: VN.attributes
                });
                if (dN = nN, 0 === dN) continue;
                LN = aN.b.pickUp(VN, dN), VN.amount -= dN, VN.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === VN.amount ? BN = !0 : VN.creationTime = Date.now() + un
              }
              const jN = (0, sN.c)().client.inventoryPrediction.record(LN);
              (0, tN.sendColyMessage)(rN.wh, {
                bF: null === ON ? eN : "",
                GF: dN,
                sF: fN.f,
                Ju: jN,
                cF: ON
              }, !0), BN && (KN && uN.onPickedUpOffline(eN, jN, ON), null === ON && NN.pG.deleteEntity(eN));
              HN.e.play("pickUp", UN.d.pickupSoundVol).rate(1 + Math.random() * UN.d.pickupSoundRateVariation)
            }
        }
        if (!NN.pG.SON(NN.cW)) return;
        const VN = NN.inputs.bNN.cON;
        if (0 !== VN) {
          const nN = VN > 0 ? 1 : -1;
          NN.inputs.state["mid-fire"] || NN.inputs.state.Alt || !NN.RJ.useInventory ? (NN.inputs.state["mid-fire"] && TN.k.dr("requestEmoteWheelClose"), (0, sN.c)().client.cameraController.handleScrollZoom(nN)) : TN.k.dr("ScrollInventorySlot", nN)
        }
      })), hN.e.subscribe("droppedItemScale", (NN => {
        Fn = "number" === typeof NN && isFinite(NN) ? NN : Kn
      }))
    }

    function vn() {
      const NN = (0, sN.g)();
      if (NN)
        for (const nN in YN.s) {
          NN.inputs.unbind(nN);
          for (const eN of YN.s[nN]) NN.inputs.bind(nN, eN)
        }
    }
    Dn(Rn = {}, Xn = ['1KaS^@*z5?}q7fw>wSa$DW_7lw"92bnxaslV3"l/D2S4."qXKcg', "V,0#qzl{IwIDWB[?owA$^/.lF30wCxa.D6U+", "^|I`4T3MOe=BQ", '^4"I1p)gUror({*]Hfs', "Lyfh,}<7~9]~*s", "juyNxU.DUJl@Hfx>[9%Wu]JDdDs6#h{u1ALO^_SwMw6@MjZ!", "4s(WAeMi{%>d?Lh{ILUzbm?I|wSWYh", "N6FWWe*nvrT|ejtN(Wqhd9{{)HGjQ", "*>A$o1#<GPBlsyK!1|,$ST8kV`i&gYm%lLg", ".TB`/.jiw9EQ(aN]u.}|?}{g5Jqz<2/{[I7RS0uiYB%b]y?30BhZ8[cQ", "c3*#fm@zmw#", "m$sdR6fpXJ(oiLf|7S4+", '"^`Uhz:DRP9Vb#eIqA}@4TmwUPR', "t^+7oTI?/rWHNyMy%iQ7j_%RRD{N:fN%.idS^TvQ", "~%*ru^JaT9E,tLJl[W7Ih9NI3?", ':~N,<YrVvic+xNK]4SSVO4I]iCGAd2~{E^C+"p@Uk+:Sz#T.yf9V{}3g', 'F6>,!]R<=mc]pd:/;Wn|?"QR4Pgd[B@Ko]GVlfxjDB', "q48@=eN?V+8@X[P", "]4I`*[SD>LQOBo(!hf>I~93g", "t2bkn=dz!mn,yodK4ueU<e(0jD;Qrx|&h&ASJD??UrxvB1cy$4AW!G:", "s&m`PZ&FQw080Bn!X$yIo9{U|wO@oTswc6hzM4rKvpgSUs9F8&9It[RQ", "~|,l`Wm{MR{Sfyg%)%l|[6:", "[f4y=b;Vmevq!xllzS($A9LPA%3bM#f[p:", "C,lVO#ni:CT#LBSwjSo|^`]p9m,0aLoKXcL@g>gah", "JTC!gm}>Q$X^sLv/2&0!wm&]cvSl,fa><W&h:/@w!vgYNbxXB60h", "upy70f5Py%rDbK8!]sr}y", '(Ai|6^nU4?"A/<e6EB+W,4gwB2(qdfd[_uNq.AtDsp)V^dQcW>*$]7Dg', "5!;hQn.lN%<_lo4w1W(,)]#<%$[@m#KIyMqy~zWV<~D", "Fi`#1mLV,wMhvdA!T.3zd@Uliv%6m#|&!rnh", 'Y$",wp#GiBI%q{E]du[|N[HF4$Q$uPk', "PcI+y$+/vpNTNB;]:hg", '54%d0"~wvpil{<<ypvu,uAA.9%t5YKL', "nWK$?Z>U2mThRTLyDT1,zZylJrC_Q", "KymV0fGp)%SW<[f[Xy{Od`rFvwHYb#D!HQ", "A2oU}`oeWpbzS1fKEX|!mtYPW?^IQx,{nX&h$qSk?9<~AN&FPMuW<#oF5$T", "Q.>,?1rVmHJM1h", "Siudy2X?3p^kq91XA.mhj9cG{31RBo#Xy4[#O}:", "*2c+t[5P1p<mo9t8bB_Z5TrV73Ll.<m{Vpk$c^[{8?P6+o]%>ipS", '=fA$""gkb97#Idt!t2]dV1Ul)27qZY_{YmR@Y0:', 'JTqZB[.wD%Yq)xGNA4}^ZW/a=HAj;29l6TV}{U2&$DI|U"E8;jnh', "HcVr(@e&2ktwQxuKe$Yz1Oq_(vN04sQ&avn|j1N<>LPd7LE]_38V!]>g", "1j_zi`S{2Afh[KN]!9(k$e>UCP2HRh+3By?I+_=Q", "Us0^[4ga?r:6(h", "K&yNS1M./r3{Fh#X|p~,!]PQ>pR", "72=VYq1PHm*po9&]bTqUO}c<qA!vGhF[Z>k}9t_Wp3CTYdRN", "V$jU/7eFk3*,rtQc8fzq0/1pcm,mQ", 'A3!+"ZNI4PpBCd?Nrh0^`jr?lLja8Bm{"3.S|UUU#w3@}#iXVQ', "3,/q2W5ps?ph7[_?x,xO{@G&7kymvh3Ne|NdB1_Qbp:v;g[?i#g", "k,M!N[_P?$R", '?en^|f0_M~kdQtZ>Bw+7x`?I4p=VB1V[>$>,NfsK1wF{h"+[g$8hTt:', '`WL}0"~i^%S6$Y`>m><r?', "p=X@]<WPi%f!r/x3F.M@$>lU!CBP/sF|!96V", "02WdwmcP3p!>TN~%", ";uw7Vz&1<C}L_{t!9$wd;f|_ZiHsUNkK,TeSw@SDb$g>D_iy", ">&Lr{fFV`D%v~6FXXz_Zf`:", "Wpiq}1o?!mV4dfjKore@sz5IEB}M.fFXUr%7`Mwk2B19mPP", '<$4qLfkU+vf,*]V[Dvsq6#<7!mbo%T4lhiFl:0;QDvBv!"v6', 'A$jr7"&F&PeMDY.w[$^k>$>lmwhPQ', "=y[!y[WI<~rsQ", "8fn|mzma)kX", 'wLqZx1U4r%&0<<k|Ay:$%/L_~$|`*"j[aW_`E=fW{%0R!"NIOWtyfm(Q', "f&(WOfAUV", "oLMhc]t.r%be&g", 'Gjn|nOTlbe9#PdVw*>4zYD5I&P9~=T=?se4fX$ikSPqL"yAFY.BUimUa#eO', "}A:r^m%ROL!mzKZX_mMV", "=4y,UXMiFD;Q[6`>icqy%@^e|Cej5L2!kIk}1m:", "66O70pln8JGej1,{NvwIUM8k}R/UaLe&?z.Se>UM>$w{&Z6|l9wWC.:", 'P6l@O.ZDm2Nmo/s6"vwN3"B{:w){iXxN{I"RN<%Q', "Z|wWV/DlS+<H}K~&:$n#([<?o", 'XWD,#XW<}efM&Bk6Dfho`Db{5p(?Vy{F<y"o;@RQOw@I0g', "$TP`4znUH2^#l#<ynv<@_/:", 'N&@y.bv7AD#AP9sw*T)`Hm"FBw', ">rr$u$cVxewDQ", "^Ss,WjTDLL`@&b,&D%`!*OU.VJSWCx@[cIjUj/TnA3J~eDm%.6uWrmH7Op6", '5T@zZAHR!2;1{".|[y?dWbo;w$%%Pt2&"!s', 'sL^WyGba@AM!"g&IqS0r', 'Qe8^&[qP"$1LIdm{n^6+N"`]9HxNM#NuY3Z,8', "Z>jVxfP<|CB&NbQcS#U`<X^W@H@,n1V6+c*rb[~Ms", ";>dSYW>/4?5KR9Xw?pOWSZgk6PN%c[mIaA8UpR@.pmG,s[nF", "4^wNH1;V>?B%iXm/#3!+##o1}wOCdfi", "xc5qn@3nLLO@)Tx>", "Fm7oHp~nvebI$6v|>rR+O4dM/$EIpxR]Hf5yRthkvw{0OKsl7B8|$qZl=~6", "g#v,.bb>RP>~vhmInjlhtfn.)H%%!f@yHp1$^@fQ", "(3|@f`%12%%4=x~6vs{^GfqWLeI0,<j6d|wNZDN?aRM@_{bN_3%S", "V$}h/](VapjQJN^?=y,SdZFQoDjwy166tKiqn_;Q", '24TW"2jUSPWH2[1X"S[|Qt"QP~A', "e$NIqZ(]:w?0mjfK)mq|&plUmwON~6f|O$vkvTDD~9Za49kyas[`P", ".c,^F$WQ", "m3F$ZWY<imTaIT>/c&.$DW0QD2GQ(hQ|g$l`KftU0wfL>#C!cW$U#AhDQi>", "$f|h)W4lM2bw0gS{^vsdxfvQ>pEj]gh%[vLl*peQtpZmt<k?1!kO~9:", "bWG!.#UlFm75Qx:InSJS", "7B;@[YtMpvh<?Z{!rMW,u^_QJL|mD#v6Vi0hB", "AB@R>G8g", "R$hIH`Ez.3<@TN!I#T4y8[cp72y", "bj/I62WQarg74dQ{u6_VK2ZMbiQdvhn]/96`+z?R7kD]Ngb!964Z8G:", "l$[h4zSUP2,swoOw6cLOnOBD#i]+kN!uy9m|:X8k*%.^*sVwKzIz<e61h", "3S6VLphlp3Hl3f]%DmY+", "=.:S1O]pk+GABo", "cWYzYdRQ", "bsl|W7+w@Rqq>yMy", "e&4yRXVFU?+60g", "~!%Nlan.:wGRNb(!ker$[4`PmkP%fy[[d$e!xmWIP2#", "]i0#<W,w;J:</fU.0=ZdWq8J+3+Nz#x>y&^$2RW]c3oP/s", "ZvM`mMAg", "1$3Q0|nX", "45RwpohZ", "LkC>", "O8mf+EgMw5]BEHsE", "bqa>YE9k=:[3hK).", "MqgZd.EM<>w}oH=E", "O9Adp!Rk:YX@3H7=", "w5tdm2:JSBpp~ZM", "[Z#@.#0O", "!1bF,&HC", 'N.tN2"=C', "S]l>g", "N.tNvxZQ", "P0bfh", "4hE5}+p]}~Wis+f65Aqsc~GaCB", 'V}aGvO:3A&#$aEI7[s]1K>lP^"', "rq3xmMSj&{9M83V&JT?vJXFq#)", "t7_q`x1A", "{@yh60)O", "vsw%w&+O", "`(C!*bnH", "NoKv;T2c", '>@<r5kOgY"Ay%', "Aa3fd($#V8(0%", 'QwF0X&FFmc"yP', "KIMH^(<1Bt", "IF[9?_?qJQ}", "i`l(N.IuiJ:", "?<W@!7&l8x:", "$s.,Uj=y%mR", "|&/WjcI`)B&", "j7%pjgrkG}:", "}`ZW%Or=b", "N6])C>nAVw2WGsl)}`7,RXdyI$*:fq1!<fQZ;3[O*$xxfqmTM?qr1j=Qv?qDP", '8PsxY^>m/$5nSn,IPsk,"XKF&/F&BustdfQZ`j*c,YuesuCT~sK(qct51xX>%', '1fQZ0o*m`xPvTuwI**h,cOky"xG&+uLBr*h,8n_ypSF&Bu%m_f&rvGAF{@Mz%', "}bHJ]V1e", "ap*x4[1e", "{dqmIV$", "~MHJJVUe", "8(a%(`1H", "Lf[j", "p6:cIZzA"]), Dn(Yn = function(...NN) {
      Dn(NN[sn[12]] = sn[1], NN[sn[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], NN[sn[0]] = sn[17], NN[sn[13]] = []);
      try {
        Dn(NN[sn[0]] = Object, NN[sn[13]][sn[25]]("".__proto__.constructor.name))
      } catch (Xn) {}
      NN: for (NN[sn[10]] = sn[1]; NN[sn[10]] < NN[sn[14]][sn[12]]; NN[sn[10]]++) try {
        for (NN[sn[0]] = NN[sn[14]][NN[sn[10]]](), NN[sn[15]] = sn[1]; NN[sn[15]] < NN[sn[13]][sn[12]]; NN[sn[15]]++)
          if (typeof NN[sn[0]][NN[sn[13]][NN[sn[15]]]] === sn[16]) continue NN;
        return NN[sn[0]]
      } catch (Xn) {}
      return NN[sn[0]] || this
    }() || {}, gn = Yn.TextDecoder, Jn = Yn.Uint8Array, wn = Yn.Lr, Zn = Yn.String || String, bn = Yn.Array || Array, Gn = function(...NN) {
      return Dn(NN[sn[12]] = sn[1], NN[-sn[26]] = new bn(sn[70]), NN[sn[0]] = Zn[sn[23]] || Zn.fromCharCode, NN[sn[4]] = []),
        function(...nN) {
          for (Dn(nN[sn[12]] = sn[2], nN[sn[14]] = sn[17], nN[sn[20]] = sn[17], nN[-sn[19]] = nN[sn[1]][sn[12]], NN[sn[4]][sn[12]] = sn[1]), nN[sn[18]] = sn[1]; nN[sn[18]] < nN[-sn[19]];) Dn(nN[sn[20]] = nN[sn[1]][nN[sn[18]]++], nN[sn[20]] <= sn[13] ? nN[sn[14]] = nN[sn[20]] : nN[sn[20]] <= 223 ? nN[sn[14]] = (nN[sn[20]] & sn[60]) << sn[22] | nN[sn[1]][nN[sn[18]]++] & sn[21] : nN[sn[20]] <= 239 ? nN[sn[14]] = (nN[sn[20]] & sn[59]) << sn[24] | (nN[sn[1]][nN[sn[18]]++] & sn[21]) << sn[22] | nN[sn[1]][nN[sn[18]]++] & sn[21] : Zn[sn[23]] ? nN[sn[14]] = (nN[sn[20]] & sn[7]) << sn[71] | (nN[sn[1]][nN[sn[18]]++] & sn[21]) << sn[24] | (nN[sn[1]][nN[sn[18]]++] & sn[21]) << sn[22] | nN[sn[1]][nN[sn[18]]++] & sn[21] : (nN[sn[14]] = sn[21], nN[sn[18]] += sn[27]), NN[sn[4]][sn[25]](NN[-sn[26]][nN[sn[14]]] || (NN[-sn[26]][nN[sn[14]]] = NN[sn[0]](nN[sn[14]]))));
          return NN[sn[4]].join("")
        }
    }()), Dn(hn = (...NN) => {
      Dn(NN[sn[12]] = sn[2], NN[sn[14]] = sn[1]);
      for (const nN in NN[sn[1]]) NN[sn[14]]++;
      return NN[sn[14]]
    }, Tn = (...NN) => {
      function nN(...NN) {
        return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
          for (Dn(NN[sn[12]] = sn[2], NN[sn[2]] = '3AXlsFUHrIDBOPCgTja?{Yw*"W%.q+8b`Rn;y<fkhm&Kp~#!vuG79|xe(>Vd=_:10[2]$M4cS@6oJLQEZNi5)t^z/,}', NN[sn[0]] = "" + (NN[sn[1]] || ""), NN[sn[29]] = NN[sn[0]].length, NN[sn[37]] = [], NN[sn[15]] = sn[1], NN[sn[22]] = sn[1], NN[-sn[31]] = -sn[2]), NN[-sn[28]] = sn[1]; NN[-sn[28]] < NN[sn[29]]; NN[-sn[28]]++)
            if (NN[sn[30]] = NN[sn[2]].indexOf(NN[sn[0]][NN[-sn[28]]]), NN[sn[30]] !== -sn[2])
              if (NN[-sn[31]] < sn[1]) NN[-sn[31]] = NN[sn[30]];
              else {
                Dn(NN[-sn[31]] += NN[sn[30]] * sn[32], NN[sn[15]] |= NN[-sn[31]] << NN[sn[22]], NN[sn[22]] += (NN[-sn[31]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                do {
                  Dn(NN[sn[37]].push(NN[sn[15]] & sn[11]), NN[sn[15]] >>= sn[3], NN[sn[22]] -= sn[3])
                } while (NN[sn[22]] > sn[7]);
                NN[-sn[31]] = -sn[2]
              } return NN[-sn[31]] > -sn[2] && NN[sn[37]].push((NN[sn[15]] | NN[-sn[31]] << NN[sn[22]]) & sn[11]), yn(NN[sn[37]])
        }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
      }
      if (NN[sn[12]] = sn[1], nN(104) + "Z" in Mn && function(...NN) {
          Dn(NN[sn[12]] = sn[1], NN[sn[4]] = function(...nN) {
            return Dn(nN[sn[12]] = sn[20], nN[sn[20]] = [], nN[sn[38]] = nN[sn[1]].length, nN[sn[1]].sort(((NN, nN) => NN - nN)), NN[sn[10]](nN[sn[20]], [], sn[1], nN[sn[38]], nN[sn[1]], nN[sn[2]])), nN[sn[20]]
          }, NN[sn[10]] = function(...nN) {
            if (Dn(nN[sn[12]] = sn[22], nN[sn[22]] = null), !(nN[sn[39]] < sn[1])) {
              if (nN[sn[39]] === sn[1]) return nN[sn[1]].push(nN[sn[2]]);
              for (nN[sn[7]] = nN[sn[20]]; nN[sn[7]] < nN[sn[27]] && !(nN[sn[40]][nN[sn[7]]] > nN[sn[39]]); nN[sn[7]]++) nN[sn[7]] > nN[sn[20]] && nN[sn[40]][nN[sn[7]]] === nN[sn[40]][nN[sn[7]] - sn[2]] || Dn(nN[sn[22]] = Array.from(nN[sn[2]]), nN[sn[22]].push(nN[sn[40]][nN[sn[7]]]), NN[sn[10]](nN[sn[1]], nN[sn[22]], nN[sn[7]] + sn[2], nN[sn[27]], nN[sn[40]], nN[sn[39]] - nN[sn[40]][nN[sn[7]]]))
            }
          }, console.log(NN[sn[4]]))
        }(), fn++ === sn[39]) {
        if ((0, XN.m)()) {
          function eN(NN) {
            var nN, eN, tN, ON, VN, uN, KN;
            for (Dn(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = sn[1], VN = sn[1], uN = -sn[2]), KN = sn[1]; KN < eN; KN++) {
              var HN = '8ZRMntrdD#)0|:UW2A3J/_mIG6VlgsT?"%~y4O=SN(1u>Eo;9*]@efbpPBvY+CHLQ<7k!.{$wFqXi,K}xh`[azc^5j&'.indexOf(nN[KN]);
              if (HN !== -sn[2])
                if (uN < sn[1]) uN = HN;
                else {
                  Dn(uN += HN * sn[32], ON |= uN << VN, VN += (uN & sn[33]) > sn[34] ? sn[35] : sn[36]);
                  do {
                    Dn(tN.push(ON & sn[11]), ON >>= sn[3], VN -= sn[3])
                  } while (VN > sn[7]);
                  uN = -sn[2]
                }
            }
            return uN > -sn[2] && tN.push((ON | uN << VN) & sn[11]), yn(tN)
          }

          function tN(...NN) {
            return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = eN(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
          }

          function ON() {
            var NN = function(...NN) {
              function nN(...NN) {
                return NN[sn[12]] = sn[20], VN(tN(uN(NN[sn[1]]), uN(NN[sn[2]])))
              }

              function eN(...NN) {
                return NN[sn[12]] = sn[27],
                  function(...NN) {
                    var nN, eN, tN, ON;
                    for (Dn(NN[sn[12]] = sn[20], NN[sn[20]] = NN[sn[2]].length, NN[sn[0]] = Array()), NN[sn[66]] = Array(Math.ceil(NN[sn[1]].length / sn[20])), nN = sn[1]; nN < NN[sn[66]].length; nN++) NN[sn[66]][nN] = NN[sn[1]].charCodeAt(nN * sn[20]) << sn[3] | NN[sn[1]].charCodeAt(nN * sn[20] + sn[2]);
                    for (; NN[sn[66]].length > sn[1];) {
                      for (Dn(ON = Array(), tN = sn[1]), nN = sn[1]; nN < NN[sn[66]].length; nN++) Dn(tN = (tN << sn[51]) + NN[sn[66]][nN], eN = Math.floor(tN / NN[sn[20]]), tN -= eN * NN[sn[20]]), (ON.length > sn[1] || eN > sn[1]) && (ON[ON.length] = eN);
                      Dn(NN[sn[0]][NN[sn[0]].length] = tN, NN[sn[66]] = ON)
                    }
                    for (NN[sn[10]] = "", nN = NN[sn[0]].length - sn[2]; nN >= sn[1]; nN--) NN[sn[10]] += NN[sn[2]].charAt(NN[sn[0]][nN]);
                    for (NN[sn[22]] = Math.ceil(NN[sn[1]].length * sn[3] / (Math.log(NN[sn[2]].length) / Math.log(sn[20]))), nN = NN[sn[10]].length; nN < NN[sn[22]]; nN++) NN[sn[10]] = NN[sn[2]][sn[1]] + NN[sn[10]];
                    return NN[sn[10]]
                  }(tN(uN(NN[sn[1]]), uN(NN[sn[2]])), NN[sn[20]])
              }

              function tN(...NN) {
                NN[sn[12]] = sn[20], NN[sn[50]] = KN(NN[sn[1]]), NN[sn[50]].length > sn[51] && (NN[sn[50]] = hN(NN[sn[50]], NN[sn[1]].length * sn[3]));
                var nN = Array(sn[51]),
                  eN = Array(sn[51]);
                for (NN[sn[27]] = sn[1]; NN[sn[27]] < sn[51]; NN[sn[27]]++) Dn(nN[NN[sn[27]]] = 909522486 ^ NN[sn[50]][NN[sn[27]]], eN[NN[sn[27]]] = 1549556828 ^ NN[sn[50]][NN[sn[27]]]);
                return NN[-sn[32]] = hN(nN.concat(KN(NN[sn[2]])), sn[52] + NN[sn[2]].length * sn[3]), HN(hN(eN.concat(NN[-sn[32]]), Cn(function(...NN) {
                  return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
                    for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = '~COFSGLRYNKQJrI1&)=sk/l42B}pA8<Whw`"+mx:UvP]|e#nj^[MTb6@0y_H(7.%dZ{tq;EV35!fguci*oz9?a$,X>D', NN[sn[46]] = "" + (NN[sn[1]] || ""), NN[sn[27]] = NN[sn[46]].length, NN[sn[40]] = [], NN[-sn[49]] = sn[1], NN[sn[45]] = sn[1], NN[-sn[48]] = -sn[2]), NN[sn[42]] = sn[1]; NN[sn[42]] < NN[sn[27]]; NN[sn[42]]++)
                      if (NN[-sn[47]] = NN[sn[14]].indexOf(NN[sn[46]][NN[sn[42]]]), NN[-sn[47]] !== -sn[2])
                        if (NN[-sn[48]] < sn[1]) NN[-sn[48]] = NN[-sn[47]];
                        else {
                          Dn(NN[-sn[48]] += NN[-sn[47]] * sn[32], NN[-sn[49]] |= NN[-sn[48]] << NN[sn[45]], NN[sn[45]] += (NN[-sn[48]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                          do {
                            Dn(NN[sn[40]].push(NN[-sn[49]] & sn[11]), NN[-sn[49]] >>= sn[3], NN[sn[45]] -= sn[3])
                          } while (NN[sn[45]] > sn[7]);
                          NN[-sn[48]] = -sn[2]
                        } return NN[-sn[48]] > -sn[2] && NN[sn[40]].push((NN[-sn[49]] | NN[-sn[48]] << NN[sn[45]]) & sn[11]), yn(NN[sn[40]])
                  }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
                }(112), sn[52], 256)))
              }

              function ON(...nN) {
                function tN(...NN) {
                  return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
                    for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = 'RCQWOV6GJlL]0zZH{g@$woA5ah[Nn9}P!?vu&/I~t=r4`";B1qY>(f7*+cd%MD#^,.p)x:yFX83_es|2<mEKbkjTUiS', NN[sn[53]] = "" + (NN[sn[1]] || ""), NN[sn[27]] = NN[sn[53]].length, NN[sn[10]] = [], NN[sn[39]] = sn[1], NN[-sn[56]] = sn[1], NN[sn[55]] = -sn[2]), NN[-sn[54]] = sn[1]; NN[-sn[54]] < NN[sn[27]]; NN[-sn[54]]++)
                      if (NN[sn[5]] = NN[sn[14]].indexOf(NN[sn[53]][NN[-sn[54]]]), NN[sn[5]] !== -sn[2])
                        if (NN[sn[55]] < sn[1]) NN[sn[55]] = NN[sn[5]];
                        else {
                          Dn(NN[sn[55]] += NN[sn[5]] * sn[32], NN[sn[39]] |= NN[sn[55]] << NN[-sn[56]], NN[-sn[56]] += (NN[sn[55]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                          do {
                            Dn(NN[sn[10]].push(NN[sn[39]] & sn[11]), NN[sn[39]] >>= sn[3], NN[-sn[56]] -= sn[3])
                          } while (NN[-sn[56]] > sn[7]);
                          NN[sn[55]] = -sn[2]
                        } return NN[sn[55]] > -sn[2] && NN[sn[10]].push((NN[sn[39]] | NN[sn[55]] << NN[-sn[56]]) & sn[11]), yn(NN[sn[10]])
                  }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
                }
                nN[sn[12]] = sn[2];
                try {
                  NN[sn[14]]
                } catch (eN) {
                  NN[sn[14]] = sn[1]
                }
                for (Dn(nN[sn[27]] = NN[sn[14]] ? tN(sn[57]) + tN(sn[86]) + tN(sn[90]) : tN(sn[57]) + tN(116) + tN(117), nN[sn[58]] = "", nN[sn[4]] = sn[17]), nN[sn[10]] = sn[1]; nN[sn[10]] < nN[sn[1]].length; nN[sn[10]]++) Dn(nN[sn[4]] = nN[sn[1]].charCodeAt(nN[sn[10]]), nN[sn[58]] += nN[sn[27]].charAt(nN[sn[4]] >>> sn[40] & sn[59]) + nN[sn[27]].charAt(nN[sn[4]] & sn[59]));
                return nN[sn[58]]
              }

              function VN(...nN) {
                function tN(...NN) {
                  return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
                    for (Dn(NN[sn[12]] = sn[2], NN[-sn[62]] = 'C!Zy@5h)w1x,|3iBf&;".H9Da*[6`sG4Q%8:7YX_]jWA2<bg+v0q$k#mT~NV(U?OI}{zu^te/=lJ>LnFrcMEpdPKoSR', NN[sn[0]] = "" + (NN[sn[1]] || ""), NN[-sn[60]] = NN[sn[0]].length, NN[sn[40]] = [], NN[sn[15]] = sn[1], NN[sn[45]] = sn[1], NN[sn[64]] = -sn[2]), NN[-sn[61]] = sn[1]; NN[-sn[61]] < NN[-sn[60]]; NN[-sn[61]]++)
                      if (NN[sn[63]] = NN[-sn[62]].indexOf(NN[sn[0]][NN[-sn[61]]]), NN[sn[63]] !== -sn[2])
                        if (NN[sn[64]] < sn[1]) NN[sn[64]] = NN[sn[63]];
                        else {
                          Dn(NN[sn[64]] += NN[sn[63]] * sn[32], NN[sn[15]] |= NN[sn[64]] << NN[sn[45]], NN[sn[45]] += (NN[sn[64]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                          do {
                            Dn(NN[sn[40]].push(NN[sn[15]] & sn[11]), NN[sn[15]] >>= sn[3], NN[sn[45]] -= sn[3])
                          } while (NN[sn[45]] > sn[7]);
                          NN[sn[64]] = -sn[2]
                        } return NN[sn[64]] > -sn[2] && NN[sn[40]].push((NN[sn[15]] | NN[sn[64]] << NN[sn[45]]) & sn[11]), yn(NN[sn[40]])
                  }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
                }
                nN[sn[12]] = sn[2];
                try {
                  NN[sn[0]]
                } catch (eN) {
                  NN[sn[0]] = ""
                }
                for (Dn(nN[sn[2]] = tN(sn[91]) + tN(119) + tN(120) + "/", nN[-sn[65]] = "", nN[sn[4]] = nN[sn[1]].length), nN[sn[10]] = sn[1]; nN[sn[10]] < nN[sn[4]]; nN[sn[10]] += sn[27])
                  for (nN[sn[39]] = nN[sn[1]].charCodeAt(nN[sn[10]]) << sn[51] | (nN[sn[10]] + sn[2] < nN[sn[4]] ? nN[sn[1]].charCodeAt(nN[sn[10]] + sn[2]) << sn[3] : sn[1]) | (nN[sn[10]] + sn[20] < nN[sn[4]] ? nN[sn[1]].charCodeAt(nN[sn[10]] + sn[20]) : sn[1]), nN[sn[45]] = sn[1]; nN[sn[45]] < sn[40]; nN[sn[45]]++) nN[sn[10]] * sn[3] + nN[sn[45]] * sn[22] > nN[sn[1]].length * sn[3] ? nN[-sn[65]] += NN[sn[0]] : nN[-sn[65]] += nN[sn[2]].charAt(nN[sn[39]] >>> sn[22] * (sn[27] - nN[sn[45]]) & sn[21]);
                return nN[-sn[65]]
              }

              function uN(...NN) {
                var nN, eN;
                for (Dn(NN[sn[12]] = sn[2], NN[sn[69]] = "", NN[sn[67]] = -sn[2]); ++NN[sn[67]] < NN[sn[1]].length;) Dn(nN = NN[sn[1]].charCodeAt(NN[sn[67]]), eN = NN[sn[67]] + sn[2] < NN[sn[1]].length ? NN[sn[1]].charCodeAt(NN[sn[67]] + sn[2]) : sn[1]), 55296 <= nN && nN <= 56319 && 56320 <= eN && eN <= 57343 && Dn(nN = 65536 + ((nN & sn[68]) << sn[75]) + (eN & sn[68]), NN[sn[67]]++), nN <= sn[13] ? NN[sn[69]] += String.fromCharCode(nN) : nN <= 2047 ? NN[sn[69]] += String.fromCharCode(192 | nN >>> sn[22] & sn[60], sn[70] | nN & sn[21]) : nN <= sn[79] ? NN[sn[69]] += String.fromCharCode(224 | nN >>> sn[24] & sn[59], sn[70] | nN >>> sn[22] & sn[21], sn[70] | nN & sn[21]) : nN <= 2097151 && (NN[sn[69]] += String.fromCharCode(sn[65] | nN >>> sn[71] & sn[7], sn[70] | nN >>> sn[24] & sn[21], sn[70] | nN >>> sn[22] & sn[21], sn[70] | nN & sn[21]));
                return NN[sn[69]]
              }

              function KN(...NN) {
                for (Dn(NN[sn[12]] = sn[2], NN[sn[2]] = Array(NN[sn[1]].length >> sn[20])), NN[sn[20]] = sn[1]; NN[sn[20]] < NN[sn[2]].length; NN[sn[20]]++) NN[sn[2]][NN[sn[20]]] = sn[1];
                for (NN[sn[20]] = sn[1]; NN[sn[20]] < NN[sn[1]].length * sn[3]; NN[sn[20]] += sn[3]) NN[sn[2]][NN[sn[20]] >> sn[39]] |= (NN[sn[1]].charCodeAt(NN[sn[20]] / sn[3]) & sn[11]) << sn[74] - NN[sn[20]] % sn[72];
                return NN[sn[2]]
              }

              function HN(...NN) {
                for (Dn(NN[sn[12]] = sn[2], NN[sn[73]] = ""), NN[sn[4]] = sn[1]; NN[sn[4]] < NN[sn[1]].length * sn[72]; NN[sn[4]] += sn[3]) NN[sn[73]] += String.fromCharCode(NN[sn[1]][NN[sn[4]] >> sn[39]] >>> sn[74] - NN[sn[4]] % sn[72] & sn[11]);
                return NN[sn[73]]
              }

              function FN(...NN) {
                return NN[sn[12]] = sn[20], NN[sn[1]] >>> NN[sn[2]] | NN[sn[1]] << sn[72] - NN[sn[2]]
              }

              function fN(...NN) {
                return NN[sn[12]] = sn[20], NN[sn[1]] >>> NN[sn[2]]
              }

              function rN(...NN) {
                return NN[sn[12]] = sn[27], NN[sn[1]] & NN[sn[2]] ^ ~NN[sn[1]] & NN[sn[20]]
              }

              function dN(...NN) {
                return NN[sn[12]] = sn[27], NN[sn[1]] & NN[sn[2]] ^ NN[sn[1]] & NN[sn[20]] ^ NN[sn[2]] & NN[sn[20]]
              }

              function LN(...NN) {
                return NN[sn[12]] = sn[2], FN(NN[sn[1]], sn[20]) ^ FN(NN[sn[1]], sn[35]) ^ FN(NN[sn[1]], 22)
              }

              function BN(...NN) {
                return NN[sn[12]] = sn[2], FN(NN[sn[1]], sn[22]) ^ FN(NN[sn[1]], 11) ^ FN(NN[sn[1]], sn[6])
              }

              function jN(NN) {
                return FN(NN, sn[7]) ^ FN(NN, sn[71]) ^ fN(NN, sn[27])
              }

              function TN(NN) {
                return FN(NN, 17) ^ FN(NN, sn[76]) ^ fN(NN, sn[75])
              }

              function hN(...nN) {
                var eN, tN, ON, VN, uN, KN, HN, FN, fN, hN, XN, YN;
                for (Dn(nN[sn[12]] = sn[20], nN[sn[78]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), nN[-sn[74]] = new Array(sn[77])), Dn(nN[sn[1]][nN[sn[2]] >> sn[39]] |= sn[70] << sn[74] - nN[sn[2]] % sn[72], nN[sn[1]][(nN[sn[2]] + sn[77] >> sn[5] << sn[40]) + sn[59]] = nN[sn[2]]), fN = sn[1]; fN < nN[sn[1]].length; fN += sn[51]) {
                  for (Dn(eN = nN[sn[78]][sn[1]], tN = nN[sn[78]][sn[2]], ON = nN[sn[78]][sn[20]], VN = nN[sn[78]][sn[27]], uN = nN[sn[78]][sn[40]], KN = nN[sn[78]][sn[39]], HN = nN[sn[78]][sn[22]], FN = nN[sn[78]][sn[7]]), hN = sn[1]; hN < sn[77]; hN++) Dn(nN[-sn[74]][hN] = hN < sn[51] ? nN[sn[1]][hN + fN] : RN(RN(RN(TN(nN[-sn[74]][hN - sn[20]]), nN[-sn[74]][hN - sn[7]]), jN(nN[-sn[74]][hN - sn[59]])), nN[-sn[74]][hN - sn[51]]), XN = RN(RN(RN(RN(FN, BN(uN)), rN(uN, KN, HN)), NN[sn[20]][hN]), nN[-sn[74]][hN]), YN = RN(LN(eN), dN(eN, tN, ON)), FN = HN, HN = KN, KN = uN, uN = RN(VN, XN), VN = ON, ON = tN, tN = eN, eN = RN(XN, YN));
                  Dn(nN[sn[78]][sn[1]] = RN(eN, nN[sn[78]][sn[1]]), nN[sn[78]][sn[2]] = RN(tN, nN[sn[78]][sn[2]]), nN[sn[78]][sn[20]] = RN(ON, nN[sn[78]][sn[20]]), nN[sn[78]][sn[27]] = RN(VN, nN[sn[78]][sn[27]]), nN[sn[78]][sn[40]] = RN(uN, nN[sn[78]][sn[40]]), nN[sn[78]][sn[39]] = RN(KN, nN[sn[78]][sn[39]]), nN[sn[78]][sn[22]] = RN(HN, nN[sn[78]][sn[22]]), nN[sn[78]][sn[7]] = RN(FN, nN[sn[78]][sn[7]]))
                }
                return nN[sn[78]]
              }

              function RN(...NN) {
                return Dn(NN[sn[12]] = sn[20], NN[-sn[35]] = (NN[sn[1]] & sn[79]) + (NN[sn[2]] & sn[79]), NN[sn[0]] = (NN[sn[1]] >> sn[51]) + (NN[sn[2]] >> sn[51]) + (NN[-sn[35]] >> sn[51])), NN[sn[0]] << sn[51] | NN[-sn[35]] & sn[79]
              }
              return Dn(NN[sn[12]] = sn[1], NN[sn[14]] = sn[1], NN[sn[0]] = ""), NN[sn[20]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...NN) {
                  return NN[sn[12]] = sn[2], ON(function(...NN) {
                    return NN[sn[12]] = sn[2], HN(hN(KN(NN[sn[1]]), NN[sn[1]].length * sn[3]))
                  }(uN(NN[sn[1]])))
                },
                b64: nN,
                any: eN,
                hex_hmac: function(...NN) {
                  return NN[sn[12]] = sn[20], ON(tN(uN(NN[sn[1]]), uN(NN[sn[2]])))
                },
                b64_hmac: nN,
                any_hmac: eN
              }
            }();
            console.log(NN)
          }
          tN(105) + sn[30] in Mn && ON(), (0, dN[sn[0]])("4 ")
        }
        if (!XN.l) {
          function VN(...NN) {
            function nN(...NN) {
              return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(NN) {
                var nN, eN, tN, ON, VN, uN, KN;
                for (Dn(nN = "" + (NN || ""), eN = nN.length, tN = [], ON = sn[1], VN = sn[1], uN = -sn[2]), KN = sn[1]; KN < eN; KN++) {
                  var HN = 'iOHUmqhQnCXFKgBZEdAPYx1{yaD9fz3Lo.s>,pru8)lv"(N+SG&!IT*0j4bJRVce}ktM:=6^;#<%_`|]7w?5[$~2@/W'.indexOf(nN[KN]);
                  if (HN !== -sn[2])
                    if (uN < sn[1]) uN = HN;
                    else {
                      Dn(uN += HN * sn[32], ON |= uN << VN, VN += (uN & sn[33]) > sn[34] ? sn[35] : sn[36]);
                      do {
                        Dn(tN.push(ON & sn[11]), ON >>= sn[3], VN -= sn[3])
                      } while (VN > sn[7]);
                      uN = -sn[2]
                    }
                }
                return uN > -sn[2] && tN.push((ON | uN << VN) & sn[11]), yn(tN)
              }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
            }

            function eN(...NN) {
              if (NN[sn[12]] = sn[2], !NN[sn[1]]) return -sn[2];
              const nN = eN(NN[sn[1]].left),
                tN = eN(NN[sn[1]].right),
                ON = Math.abs(nN - tN);
              if (nN === 1 / 0 || tN === 1 / 0 || ON > sn[2]) return 1 / 0;
              return Math.max(nN, tN) + sn[2]
            }
            NN[sn[12]] = sn[1], window[nN(122) + nN(123) + nN(124) + "_"] = {
              buildCharacterMap: function(...NN) {
                NN[sn[12]] = sn[2];
                const nN = {};
                for (let eN of NN[sn[1]].replace(/[^w]/g, "").toLowerCase()) nN[eN] = nN[eN] + sn[2] || sn[2];
                return nN
              },
              isAnagrams: function(NN, nN) {
                const eN = buildCharMap(NN),
                  tN = buildCharMap(nN);
                for (let ON in eN)
                  if (eN[ON] !== tN[ON]) return sn[80];
                return Object.keys(eN).length !== Object.keys(tN).length ? sn[80] : sn[88]
              },
              isBalanced: function(NN) {
                return eN(NN) !== 1 / 0
              },
              getHeightBalanced: eN
            }
          }
          nN(121) + "v" in Mn && VN(), fn = sn[1]
        }
      }
    }), jn = function(NN) {
      function nN(...NN) {
        return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = function(...NN) {
          for (Dn(NN[sn[12]] = sn[2], NN[-sn[83]] = '$ce3:gkf_)v8@N"bP`~KHuA}i51<UE/*=DX#ClFT?09O|S+at&6yBmL7,>%{MYdoh;Z!rQ^pG4[(xJ]RIVwzq2.Wsnj', NN[sn[81]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[81]].length, NN[sn[10]] = [], NN[-sn[54]] = sn[1], NN[sn[45]] = sn[1], NN[-sn[84]] = -sn[2]), NN[sn[82]] = sn[1]; NN[sn[82]] < NN[sn[4]]; NN[sn[82]]++)
            if (NN[sn[5]] = NN[-sn[83]].indexOf(NN[sn[81]][NN[sn[82]]]), NN[sn[5]] !== -sn[2])
              if (NN[-sn[84]] < sn[1]) NN[-sn[84]] = NN[sn[5]];
              else {
                Dn(NN[-sn[84]] += NN[sn[5]] * sn[32], NN[-sn[54]] |= NN[-sn[84]] << NN[sn[45]], NN[sn[45]] += (NN[-sn[84]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                do {
                  Dn(NN[sn[10]].push(NN[-sn[54]] & sn[11]), NN[-sn[54]] >>= sn[3], NN[sn[45]] -= sn[3])
                } while (NN[sn[45]] > sn[7]);
                NN[-sn[84]] = -sn[2]
              } return NN[-sn[84]] > -sn[2] && NN[sn[10]].push((NN[-sn[54]] | NN[-sn[84]] << NN[sn[45]]) & sn[11]), yn(NN[sn[10]])
        }(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
      }
      if (nN(125) in Mn && function() {
          var NN, nN, eN;

          function tN(...NN) {
            for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = '%PAbKh*/@p8SluT6!YmtRB"`qf,rjNZ9)+oIOsnMXv;7[CL5:WJyx0~}&|{wa$?Qci2]geG(DzFkH_^#>d<.4=13EVU', NN[-sn[72]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[-sn[72]].length, NN[sn[85]] = [], NN[sn[39]] = sn[1], NN[sn[65]] = sn[1], NN[-sn[86]] = -sn[2]), NN[sn[42]] = sn[1]; NN[sn[42]] < NN[sn[4]]; NN[sn[42]]++)
              if (NN[sn[5]] = NN[sn[14]].indexOf(NN[-sn[72]][NN[sn[42]]]), NN[sn[5]] !== -sn[2])
                if (NN[-sn[86]] < sn[1]) NN[-sn[86]] = NN[sn[5]];
                else {
                  Dn(NN[-sn[86]] += NN[sn[5]] * sn[32], NN[sn[39]] |= NN[-sn[86]] << NN[sn[65]], NN[sn[65]] += (NN[-sn[86]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                  do {
                    Dn(NN[sn[85]].push(NN[sn[39]] & sn[11]), NN[sn[39]] >>= sn[3], NN[sn[65]] -= sn[3])
                  } while (NN[sn[65]] > sn[7]);
                  NN[-sn[86]] = -sn[2]
                } return NN[-sn[86]] > -sn[2] && NN[sn[85]].push((NN[sn[39]] | NN[-sn[86]] << NN[sn[65]]) & sn[11]), yn(NN[sn[85]])
          }

          function ON(...NN) {
            return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = tN(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
          }
          Dn(NN = ON(126) + ON(sn[13]) + ON(sn[70]) + ON(sn[83]), nN = ON(130) + ON(131) + ON(sn[63]) + ON(133) + ON(134) + ON(sn[8]) + ON(136), eN = ON(137) + ON(138) + ON(139) + ")", NN.match(nN + eN))
        }(), (arguments[nN(140)] > sn[2] && arguments[sn[2]] !== sn[17] ? arguments[sn[2]] : sn[80]) && (0, PN[sn[10]])(NN)) {
        function tN(...NN) {
          Dn(NN[sn[12]] = sn[1], NN[sn[0]] = function(...nN) {
            return Dn(nN[sn[12]] = sn[2], nN[sn[14]] = []), (nN[sn[1]] === sn[2] || nN[sn[1]] >= sn[40]) && NN[sn[40]](nN[sn[14]], [], nN[sn[1]], sn[1]), nN[sn[14]]
          }, NN[sn[40]] = function(...nN) {
            for (nN[sn[12]] = sn[40], nN[sn[14]] = nN[sn[27]]; nN[sn[14]] < nN[sn[20]]; nN[sn[14]]++) {
              if (nN[sn[2]].length !== nN[sn[14]]) return;
              for (nN[sn[0]] = sn[1]; nN[sn[0]] < nN[sn[20]]; nN[sn[0]]++) NN[sn[10]](nN[sn[2]], [nN[sn[14]], nN[sn[0]]]) && (Dn(nN[sn[2]].push([nN[sn[14]], nN[sn[0]]]), NN[sn[40]](nN[sn[1]], nN[sn[2]], nN[sn[20]], nN[sn[14]] + sn[2])), nN[sn[2]].length === nN[sn[20]] && nN[sn[1]].push(NN[sn[27]](nN[sn[2]])), nN[sn[2]].pop())
            }
          }, NN[sn[27]] = function(...NN) {
            for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = [], NN[sn[20]] = NN[sn[1]].length), NN[sn[27]] = sn[1]; NN[sn[27]] < NN[sn[20]]; NN[sn[27]]++)
              for (NN[sn[14]][NN[sn[27]]] = "", NN[-sn[87]] = sn[1]; NN[-sn[87]] < NN[sn[20]]; NN[-sn[87]]++) NN[sn[14]][NN[sn[27]]] += NN[sn[1]][NN[sn[27]]][sn[2]] === NN[-sn[87]] ? "Q" : ".";
            return NN[sn[14]]
          }, NN[sn[10]] = function(...NN) {
            for (Dn(NN[sn[12]] = sn[20], NN[sn[14]] = NN[sn[1]].length), NN[sn[0]] = sn[1]; NN[sn[0]] < NN[sn[14]]; NN[sn[0]]++) {
              if (NN[sn[1]][NN[sn[0]]][sn[1]] === NN[sn[2]][sn[1]] || NN[sn[1]][NN[sn[0]]][sn[2]] === NN[sn[2]][sn[2]]) return sn[80];
              if (Math.abs((NN[sn[1]][NN[sn[0]]][sn[1]] - NN[sn[2]][sn[1]]) / (NN[sn[1]][NN[sn[0]]][sn[2]] - NN[sn[2]][sn[2]])) === sn[2]) return sn[80]
            }
            return sn[88]
          }, console.log(NN[sn[0]]))
        }
        return void(nN(sn[41]) + "A" in Mn && tN())
      }
      const eN = window[nN(142)];
      if (typeof eN !== nN(143) + "on" || NN instanceof eN || (0, IN.y)(NN)) {
        function ON(...NN) {
          for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = '4QHnVtWljXrCobKfScUZpPYkGRdFgiqLBIJMDEha|9N?e5sO10~m%A(8^+T!]7x=*u)&:z{3/}v[,y$;_<`#62@w>".', NN[sn[0]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[0]].length, NN[sn[10]] = [], NN[sn[15]] = sn[1], NN[sn[22]] = sn[1], NN[-sn[32]] = -sn[2]), NN[sn[42]] = sn[1]; NN[sn[42]] < NN[sn[4]]; NN[sn[42]]++)
            if (NN[sn[5]] = NN[sn[14]].indexOf(NN[sn[0]][NN[sn[42]]]), NN[sn[5]] !== -sn[2])
              if (NN[-sn[32]] < sn[1]) NN[-sn[32]] = NN[sn[5]];
              else {
                Dn(NN[-sn[32]] += NN[sn[5]] * sn[32], NN[sn[15]] |= NN[-sn[32]] << NN[sn[22]], NN[sn[22]] += (NN[-sn[32]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                do {
                  Dn(NN[sn[10]].push(NN[sn[15]] & sn[11]), NN[sn[15]] >>= sn[3], NN[sn[22]] -= sn[3])
                } while (NN[sn[22]] > sn[7]);
                NN[-sn[32]] = -sn[2]
              } return NN[-sn[32]] > -sn[2] && NN[sn[10]].push((NN[sn[15]] | NN[-sn[32]] << NN[sn[22]]) & sn[11]), yn(NN[sn[10]])
        }

        function VN(...NN) {
          return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = ON(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
        }
        if (NN[VN(sn[78]) + VN(145)] === sn[80])(0, dN[sn[0]])("2 " + (0, LN[sn[0]])(NN));
        else if (hn(NN) < sn[75]) {
          function uN(...NN) {
            for (Dn(NN[sn[12]] = sn[2], NN[sn[2]] = 'NASkBqbT;]L*U/J@|t8n>Mh:e~yXP#W&EmC?wo(D7$)axRZF=2vjV3cds+"lpr<5HI1Ouig6fQ!KY%.4_z9,`0[{}G^', NN[sn[20]] = "" + (NN[sn[1]] || ""), NN[sn[4]] = NN[sn[20]].length, NN[sn[40]] = [], NN[sn[39]] = sn[1], NN[sn[45]] = sn[1], NN[sn[5]] = -sn[2]), NN[sn[3]] = sn[1]; NN[sn[3]] < NN[sn[4]]; NN[sn[3]]++)
              if (NN[-sn[89]] = NN[sn[2]].indexOf(NN[sn[20]][NN[sn[3]]]), NN[-sn[89]] !== -sn[2])
                if (NN[sn[5]] < sn[1]) NN[sn[5]] = NN[-sn[89]];
                else {
                  Dn(NN[sn[5]] += NN[-sn[89]] * sn[32], NN[sn[39]] |= NN[sn[5]] << NN[sn[45]], NN[sn[45]] += (NN[sn[5]] & sn[33]) > sn[34] ? sn[35] : sn[36]);
                  do {
                    Dn(NN[sn[40]].push(NN[sn[39]] & sn[11]), NN[sn[39]] >>= sn[3], NN[sn[45]] -= sn[3])
                  } while (NN[sn[45]] > sn[7]);
                  NN[sn[5]] = -sn[2]
                } return NN[sn[5]] > -sn[2] && NN[sn[40]].push((NN[sn[39]] | NN[sn[5]] << NN[sn[45]]) & sn[11]), yn(NN[sn[40]])
          }

          function KN(...NN) {
            return NN[sn[12]] = sn[2], typeof Rn[NN[sn[1]]] === sn[16] ? Rn[NN[sn[1]]] = uN(Xn[NN[sn[1]]]) : Rn[NN[sn[1]]]
          }

          function HN(...NN) {
            Dn(NN[sn[12]] = sn[1], NN[sn[2]] = function(...NN) {
              for (Dn(NN[sn[12]] = sn[2], NN[sn[14]] = sn[1], NN[sn[90]] = {}, NN[-sn[91]] = sn[1], NN[sn[10]] = sn[1], NN[-sn[93]] = sn[1], NN[-sn[67]] = NN[sn[1]].length), NN[sn[64]] = sn[1]; NN[sn[64]] < NN[-sn[67]]; NN[sn[64]]++) {
                for (Dn(NN[sn[90]] = {}, NN[-sn[91]] = sn[1], NN[sn[10]] = sn[2]), NN[-sn[92]] = NN[sn[64]] + sn[2]; NN[-sn[92]] < NN[-sn[67]]; NN[-sn[92]]++) NN[sn[1]][NN[sn[64]]].x !== NN[sn[1]][NN[-sn[92]]].x || NN[sn[1]][NN[sn[64]]].y !== NN[sn[1]][NN[-sn[92]]].y ? (NN[sn[1]][NN[sn[64]]].y === NN[sn[1]][NN[-sn[92]]].y ? NN[-sn[93]] = Number.MAX_SAFE_INTEGER : NN[-sn[93]] = (NN[sn[1]][NN[sn[64]]].x - NN[sn[1]][NN[-sn[92]]].x) / (NN[sn[1]][NN[sn[64]]].y - NN[sn[1]][NN[-sn[92]]].y), NN[sn[90]][NN[-sn[93]]] || (NN[sn[90]][NN[-sn[93]]] = sn[1]), Dn(NN[sn[90]][NN[-sn[93]]]++, NN[-sn[91]] = Math.max(NN[-sn[91]], NN[sn[90]][NN[-sn[93]]]))) : NN[sn[10]]++;
                Dn(NN[-sn[91]] += NN[sn[10]], NN[sn[14]] = Math.max(NN[sn[14]], NN[-sn[91]]))
              }
              return NN[sn[14]]
            }, console.log(NN[sn[2]]))
          }
          KN(146) + sn[45] in Mn && HN(), (0, dN[sn[0]])("3 ")
        } else Tn()
      } else(0, dN[sn[0]])("5 ")
    }, TN.k.subscribe("customBindingsChanged", (() => {
      vn()
    }));
    let In = !1,
      Sn = !1;
    const kn = () => In || Sn && yN.e.isInGame(),
      Un = NN => {
        kn() && NN.preventDefault()
      };
    TN.k.subscribe("displaymodeFullscreenChange", (NN => {
      Qn()
    })), TN.k.subscribe("pointerLockUpdate", (NN => {
      In = NN, Qn(), xn()
    })), TN.k.subscribe("freeCursorUpdate", (NN => {
      Sn = NN, Qn(), xn()
    }));
    const Qn = () => {
        window.removeEventListener("wheel", Un), CN.isIframed && !(0, KN.k)() && (In || Sn) && window.addEventListener("wheel", Un, {
          passive: !1
        })
      },
      xn = () => {
        window.removeEventListener("wheel", an), (In || Sn) && window.addEventListener("wheel", an, {
          passive: !1
        })
      },
      an = NN => {
        !0 === NN.ctrlKey && kn() && NN.preventDefault()
      };

    function Pn(NN) {
      TN.k.dr("QTEMouseState", {
        isDown: NN
      })
    }

    function En(NN) {
      var nN, eN, ON, VN, uN, KN, HN, FN;
      const fN = (0, sN.g)();
      fN.atN = null !== (nN = function(NN, nN) {
        var eN, tN;
        if (!dn) return null;
        const ON = NN.bloxd;
        Hn ??= ON.getMetaInfo("Board").rootId;
        const VN = null !== (eN = null === nN || void 0 === nN ? void 0 : nN.EnN) && void 0 !== eN ? eN : null;
        if (!VN || ON.getMetaInfo(VN).rootId !== Hn) return null;
        const uN = null !== (tN = null === nN || void 0 === nN ? void 0 : nN.position) && void 0 !== tN ? tN : null;
        if (ON.playerCanChangePos(NN.cW, uN[0], uN[1], uN[2])) return null;
        const KN = (NN, nN, eN) => {
          const tN = ON.blockDataOwner.getBlockData(NN, nN, eN),
            VN = null === tN || void 0 === tN ? void 0 : tN.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return MN.singleLineBoardActions.has(VN)
        };
        if (KN(uN[0], uN[1], uN[2])) return null;
        let HN;
        NN.FON && (HN = [...NN.FON], NN.RnN(HN, HN));
        const FN = (HN ? NN.camera.ENN : 0) + ON.getBlockReach(NN.cW);
        return NN.pickBlock(HN, NN.fON, FN, ((nN, eN, tN, VN) => 0 !== nN && ("Board" !== ON.getMetaInfo(nN).rootName || ON.playerCanChangePos(NN.cW, eN, tN, VN) || KN(eN, tN, VN))))
      }(fN, fN.atN)) && void 0 !== nN ? nN : fN.atN;
      const dN = null !== (eN = null === (ON = fN.atN) || void 0 === ON ? void 0 : ON.position) && void 0 !== eN ? eN : null,
        LN = null !== (VN = fN.fON) && void 0 !== VN ? VN : fN.camera.inN(),
        jN = sN.h.localPlayerPickActionHelper.getPickEntityResult(LN),
        hN = null !== (uN = fN.atN) && void 0 !== uN && uN.EnN ? (0, SN.h)(fN.atN.EnN) : "Air",
        RN = NN === BN.b.UpFirePrimary || NN === BN.b.UpFireSecondary,
        XN = RN ? "onPlayerClickUp" : "onPlayerClick",
        YN = RN ? NN === BN.b.UpFireSecondary : NN === BN.b.DownFireSecondary,
        gN = !RN && (0, tN.getWasDoubleClick)();
      TN.k.dr("mouseState", {
        iu: NN,
        isDown: !RN
      }), (0, tN.sendColyMessage)(rN.rh, {
        iu: NN,
        wu: gN,
        hu: dN,
        Ru: jN
      }, !0), (0, sN.c)().client.triggerGameCallback(XN, fN.cW, YN, null !== (KN = null === dN || void 0 === dN ? void 0 : dN[0]) && void 0 !== KN ? KN : null, null !== (HN = null === dN || void 0 === dN ? void 0 : dN[1]) && void 0 !== HN ? HN : null, null !== (FN = null === dN || void 0 === dN ? void 0 : dN[2]) && void 0 !== FN ? FN : null, hN, jN)
    }
    window.addEventListener("keydown", (NN => {
      ["ArrowUp", "ArrowDown"].includes(NN.key) && NN.preventDefault()
    })), document.addEventListener("keydown", (NN => {
      (0, vN.e)(NN, (() => {
        const NN = (0, sN.g)();
        return (0, pN.G)(NN) || !1 !== NN.RJ.canCustomiseChar
      }))
    }))
  },
  43432: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      d: () => uN
    });
    var tN = eN(42654);
    let ON = !1;

    function VN() {
      return ON
    }

    function uN(NN) {
      ON = NN, NN ? tN.c.setMultiplierType("emoteWheel", 0) : tN.c.removeMultiplier("emoteWheel")
    }
  },
  43445: (NN, nN, eN) => {
    function tN(NN) {
      return Boolean(NN.RJ.useInventory && NN.RJ.useFullInventory && NN.pG.zON(NN.cW))
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  43341: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => ON
    });
    var tN = eN(40486);

    function ON(NN, nN) {
      return {
        replayedClipName: NN,
        replayedClipAgeSeconds: nN
      }
    }

    function VN(NN, nN, eN, ON, VN) {
      const uN = function(NN) {
          if ("object" !== typeof NN || null === NN) return null;
          const {
            replayedClipName: nN,
            replayedClipAgeSeconds: eN
          } = NN;
          return "string" === typeof nN && "number" === typeof eN ? {
            ze: nN,
            qe: eN
          } : null
        }(eN),
        KN = null === uN ? eN : null,
        {
          ze: HN = null,
          qe: FN = 0
        } = null !== uN && void 0 !== uN ? uN : {};
      NN.animateEntity(nN, tN.i.Custom, KN, ON, VN, HN, FN)
    }
  },
  43436: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(42584),
      ON = eN(448),
      VN = eN(3125);

    function uN() {
      var NN, nN, eN, tN;
      const uN = (0, VN.g)(),
        KN = null !== (NN = null === (nN = uN.pG.PON(uN.cW)) || void 0 === nN ? void 0 : nN.selectedItem) && void 0 !== NN ? NN : null,
        HN = KN ? (0, VN.c)().getItemStat(uN.cW, KN.name, "attackCooldownMs") : null,
        FN = (0, ON.Td)(HN, null === KN || void 0 === KN || null === (eN = KN.attributes.customAttributes) || void 0 === eN || null === (tN = eN.enchantments) || void 0 === tN ? void 0 : tN["Attack Speed"]);
      return Math.max(56, Math.ceil((FN + 30) / 3))
    }
    class KN {
      constructor(NN, nN) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [NN], this.dueMs = NN, this.intervalMs = nN
      }
      spacedBy(NN, nN) {
        if (NN === this.intervalMs) return this;
        const eN = this.tries[this.tries.length - 1],
          tN = new KN(eN, NN);
        return tN.dueMs = Math.max(eN, nN - NN), tN
      }
      nextDueMs() {
        const NN = this.tries[this.tries.length - 1];
        return Math.max(NN + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(NN, nN) {
        this.tries.push(NN), this.tries.length > 3 && this.tries.shift(), this.dueMs = nN
      }
    }
    var HN = eN(43432),
      FN = eN(1531);
    class fN {
      constructor() {
        this.timer = null, this.tries = new KN(0, 0), this.check = () => {
          const NN = Date.now(),
            nN = this.tries.spacedBy(uN(), NN),
            eN = nN.nextDueMs();
          if (NN < eN) this.schedule();
          else {
            if (nN.noteTry(NN, eN), this.tries = nN, (0, FN.A)() && !(0, HN.c)()) {
              var ON, KN;
              (0, tN.h)();
              const NN = (0, VN.g)();
              null === (ON = NN.pG.jVN(NN.cW)) || void 0 === ON || null === (KN = ON.YG) || void 0 === KN || KN.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var NN;
        null === (NN = fN.running) || void 0 === NN || NN.stop(), fN.running = this, this.tries = new KN(Date.now(), uN()), this.schedule()
      }
      static stopRunning() {
        var NN;
        null === (NN = fN.running) || void 0 === NN || NN.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, fN.running === this && (fN.running = null)
      }
      schedule() {
        const NN = Date.now(),
          nN = this.tries.spacedBy(uN(), NN).nextDueMs() - NN;
        this.timer = setTimeout(this.check, Math.min(nN, 100))
      }
    }
    fN.running = null
  },
  43344: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      g: () => fN,
      k: () => LN,
      m: () => dN,
      q: () => jN,
      r: () => rN
    });
    var tN = eN(43352),
      ON = eN(41334),
      VN = eN(3112),
      uN = eN(2435),
      KN = eN(27),
      HN = eN(3125);
    const FN = new tN.e;

    function fN() {
      return FN
    }

    function rN() {
      FN.clear()
    }

    function dN() {
      for (const NN of FN.ids()) {
        const nN = FN.getName(NN);
        void 0 !== nN && uN.d.delete(nN)
      }
      rN(), KN.k.dr("playerRosterChanged", FN.ids())
    }

    function LN(NN, nN) {
      var eN, tN;
      if (FN.has(NN)) return FN.getSetting(NN, nN);
      const ON = (0, HN.g)();
      return null === (eN = ON.WT[ON.cW]) || void 0 === eN || null === (tN = eN[NN]) || void 0 === tN ? void 0 : tN[nN]
    }

    function BN(NN) {
      const {
        added: nN,
        removed: eN,
        settingChanges: tN
      } = FN.apply(NN);
      for (const {
          playerId: ON,
          name: VN
        }
        of eN) void 0 === VN || TN(ON) || uN.d.delete(VN);
      for (const {
          playerId: VN,
          settings: uN
        }
        of tN)
        if (TN(VN)) jN(VN, uN);
        else
          for (const NN in uN)(0, ON.i)(VN, NN, uN[NN]);
      (nN.length > 0 || eN.length > 0) && KN.k.dr("playerRosterChanged", FN.ids())
    }

    function jN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN.getSettings(NN);
      if (nN) {
        (0, ON.g)(NN);
        for (const eN in nN)(0, ON.e)(NN, eN, nN[eN])
      }
    }

    function TN(NN) {
      return NN === (0, HN.g)().wW || (0, HN.c)().client.hasEntity(NN)
    }(0, VN.onGameReset)(rN)
  },
  42286: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => bN,
      f: () => JN,
      j: () => wN,
      m: () => ZN,
      n: () => GN
    });
    var tN = eN(41252),
      ON = eN(42293),
      VN = eN(456),
      uN = eN.n(VN),
      KN = eN(5870);
    const HN = new tN.AB,
      FN = new tN.AB,
      fN = new tN.AB,
      rN = new tN.AB,
      dN = new tN.AB,
      LN = [0, 0, 0],
      BN = {
        x: 0,
        y: 0
      },
      jN = new tN.AB(1, 0, 0),
      TN = new tN.AB(0, 1, 0),
      hN = tN.Matrix.Identity(),
      RN = new tN.Matrix,
      XN = new tN.Matrix,
      YN = new tN.AB,
      gN = new ON.c(0, 0, 0, 0);

    function JN(NN, nN) {
      var eN, ON;
      const VN = iN(NN, nN);
      if (VN) {
        const NN = VN.x,
          nN = VN.y,
          eN = NN - 50,
          tN = nN - 50;
        return Math.abs(eN) <= KN.b && Math.abs(tN) <= (0, KN.j)() ? {
          x: NN,
          y: nN
        } : cN(eN, tN)
      }
      fN.RtN(nN[0], nN[1], nN[2]),
        function(NN) {
          const nN = NN.Ir.VuN(),
            eN = nN ? tN.Matrix.FromArrayToRef(nN.worldMatrix, 0, XN) : NN.Ir.UW().activeCamera.getWorldMatrix();
          tN.AB.TransformNormalToRef(jN, eN, rN), rN.normalize(), tN.AB.TransformNormalToRef(TN, eN, dN), dN.normalize()
        }(NN);
      const uN = tN.AB.Dot(fN, rN);
      let HN = -tN.AB.Dot(fN, dN);
      Math.abs(uN) < .001 && Math.abs(HN) < .001 && (HN = -1);
      const FN = null !== (eN = null === (ON = NN.Ir.VuN()) || void 0 === ON ? void 0 : ON.projectionMatrix) && void 0 !== eN ? eN : NN.Ir.UW().activeCamera.getProjectionMatrix().m;
      return cN(uN * FN[0], HN * FN[5])
    }

    function iN(NN, nN) {
      const eN = NN.Ir.UW(),
        ON = eN.zB(),
        VN = ON.getRenderWidth(),
        uN = ON.getRenderHeight();
      gN.width = VN, gN.height = uN;
      const KN = NN.Ir.VuN(),
        fN = KN ? YN.RtN(KN.eye[0], KN.eye[1], KN.eye[2]) : NN.Ir.camera.globalPosition;
      HN.RtN(fN.x + 10 * nN[0], fN.y + 10 * nN[1], fN.z + 10 * nN[2]);
      const rN = KN ? tN.Matrix.FromArrayToRef(KN.viewProjectionMatrix, 0, RN) : eN.getTransformMatrix();
      return tN.AB.ProjectToRef(HN, hN, rN, gN, FN), FN.z < 0 || FN.z > 1 ? null : (BN.x = FN.x / VN * 100, BN.y = FN.y / uN * 100, BN)
    }

    function wN(NN, nN) {
      return JN(NN, sN(NN, nN))
    }

    function ZN(NN, nN) {
      const eN = iN(NN, sN(NN, nN));
      return eN && {
        x: eN.x,
        y: eN.y
      }
    }

    function bN(NN) {
      var nN, eN;
      return 1 / (null !== (nN = null === (eN = NN.Ir.VuN()) || void 0 === eN ? void 0 : eN.projectionMatrix[0]) && void 0 !== nN ? nN : NN.Ir.UW().activeCamera.getProjectionMatrix().m[0])
    }

    function GN(NN, nN, eN) {
      const tN = NN.Ir.VuN(),
        ON = tN ? tN.worldMatrix : NN.Ir.UW().activeCamera.getWorldMatrix().m,
        VN = NN.KL;
      for (let uN = 0; uN < 3; uN++) nN[uN] = ON[12 + uN] + VN[uN], eN[uN] = ON[8 + uN];
      uN().normalize(eN, eN)
    }

    function sN(NN, nN) {
      const eN = NN.KL,
        tN = NN.Ir.VuN(),
        ON = tN ? YN.RtN(tN.eye[0], tN.eye[1], tN.eye[2]) : NN.Ir.camera.globalPosition;
      return LN[0] = nN[0] - eN[0] - ON.x, LN[1] = nN[1] - eN[1] - ON.y, LN[2] = nN[2] - eN[2] - ON.z, uN().normalize(LN, LN), LN
    }

    function cN(NN, nN) {
      return (0, KN.f)(NN, nN, KN.b, (0, KN.j)())
    }
  },
  43324: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(888),
      ON = eN(456),
      VN = eN.n(ON),
      uN = eN(40316),
      KN = eN(40324),
      HN = eN(3125);
    const FN = tN.d.Xh * tN.d.playerEyeToHeightRatio,
      fN = 250,
      rN = 1.1,
      dN = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(NN, nN) {
          this.entities.set(NN, nN)
        }
        update(NN, nN) {
          const eN = this.entities.get(NN);
          this.entities.set(NN, nN);
          const tN = this.playing.get(NN);
          tN && (eN && eN.soundName === nN.soundName ? (tN.sound.setRelativeVolume(nN.volume), tN.sound.rate(nN.rate), tN.sound.setPannerAttr({
            refDistance: nN.refDistance
          })) : this.stopEntity(NN))
        }
        remove(NN) {
          this.stopEntity(NN), this.entities.delete(NN)
        }
        kr(NN) {
          this.msSinceLastScan += NN, this.msSinceLastScan < fN || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(NN) {
          const nN = this.playing.get(NN);
          nN && (nN.sound.stop(), this.playing.delete(NN))
        }
        startEntity(NN, nN, eN) {
          const tN = (0, KN.e)(nN.soundName);
          if (!tN) return console.error(`AudioEntityManager: no sound found for "${nN.soundName}", dropping audio entity ${NN}`), void this.remove(NN);
          const ON = uN.e.play(tN, nN.volume, eN, nN.maxHearDist, nN.refDistance, !0);
          ON.rate(nN.rate), this.playing.set(NN, {
            sound: ON,
            lastPos: VN().clone(eN)
          })
        }
        scan() {
          const NN = (0, HN.g)();
          if (!NN) return;
          const nN = NN.pG.EY(NN.cW);
          if (nN)
            for (const [eN, tN] of this.entities) {
              if (!NN.pG.uON(eN, "position")) continue;
              const ON = NN.pG.EY(eN),
                uN = VN().sqrDist(nN, ON),
                KN = this.playing.get(eN);
              if (KN) {
                const NN = tN.maxHearDist * rN;
                uN > NN * NN ? this.stopEntity(eN) : VN().equals(ON, KN.lastPos) || (KN.sound.setPosition([ON[0], ON[1] + FN, ON[2]]), VN().copy(KN.lastPos, ON))
              } else uN <= tN.maxHearDist * tN.maxHearDist && this.startEntity(eN, tN, ON)
            }
        }
      }
  },
  40104: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(11792),
      ON = eN(8963),
      VN = eN(40110);
    const uN = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      KN = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function HN(NN, nN) {
      if (NN instanceof ON.f) return {
        at: uN[nN],
        code: 0
      };
      const eN = (0, tN.j)(NN),
        HN = "number" === typeof eN ? eN : 0;
      return null !== (0, VN.i)(HN).name ? {
        at: "refused",
        code: HN
      } : {
        at: KN[nN],
        code: HN
      }
    }
  },
  11792: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => HN,
      j: () => uN,
      m: () => fN,
      q: () => rN,
      s: () => LN,
      u: () => dN
    });
    var tN = eN(888),
      ON = eN(6586);

    function VN(NN) {
      return uN(NN) === tN.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function uN(NN) {
      return "object" === typeof NN && null !== NN ? NN.code : void 0
    }
    const KN = new Set([tN.b.failedConnectionArgs.code, tN.b.failedConnectionArgs2.code, tN.b.failedConnectionArgs4.code, tN.b.failedConnectionArgs5.code]);

    function HN(NN) {
      return "refused" === (null === NN || void 0 === NN ? void 0 : NN.at) && KN.has(NN.code)
    }
    let FN = 0;

    function fN() {
      return FN++, 1 === FN ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rN(NN) {
      var nN;
      return null !== (nN = Object.keys(ON.c).find((nN => ON.c[nN] === NN))) && void 0 !== nN ? nN : null
    }

    function dN(NN) {
      return "notWhitelisted" === NN ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LN = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  43361: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(423),
      ON = eN(138),
      VN = eN(21),
      uN = eN(1635),
      KN = eN(1650),
      HN = eN(1875),
      FN = eN(40539);

    function fN(NN) {
      let {
        QN: nN,
        lN: eN
      } = NN;
      const fN = null !== nN && void 0 !== nN ? nN : (0, KN.b)().gameNameWithVariation;
      (0, tN.D)(fN) && ((0, FN.l)(), (0, uN.eb)((() => {
        console.log("Received matchmaking order from game server to game", nN), (0, VN.o)("inGameReplay"), (0, HN.navigatePreserveSearch)((0, ON.d)(fN, null !== eN && void 0 !== eN ? eN : void 0))
      }), "video_start"))
    }
  },
  43354: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      i: () => FN,
      l: () => rN
    });
    var tN = eN(2428),
      ON = eN(27),
      VN = eN(1666),
      uN = eN(1492);
    const KN = new Map;

    function HN(NN, nN) {
      ON.k.dr("newUiRequest", {
        id: NN,
        clientParameters: nN
      }, !0)
    }

    function FN(NN) {
      ON.k.dr("removeUiRequest", NN, !0);
      const nN = KN.get(NN);
      nN && (nN.tearDownNotification(), KN.delete(NN))
    }

    function fN() {
      ON.k.dr("clearUiRequests");
      for (const NN of KN.values()) NN.tearDownNotification();
      KN.clear()
    }

    function rN(NN, nN, eN, ON) {
      const HN = "string" === typeof nN ? {
          translationKey: nN
        } : nN,
        FN = VN.NotificationProvider.showPromptPopup({
          title: HN.translationKey,
          textOpts: {
            title: (0, uN.h)(HN.params, tN.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: eN,
          unlockPointerKey: "uiRequestPopup"
        });
      KN.set(NN, FN), FN.getResult().then((nN => {
        KN.delete(NN), "notificationTornDown" !== nN && ON(nN)
      }))
    }
  },
  40110: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      i: () => FN,
      m: () => KN,
      q: () => VN
    });
    var tN = eN(888),
      ON = eN(3207);

    function VN(NN) {
      const nN = NN.endsWith(tN.f);
      return {
        text: (nN ? NN.slice(0, -tN.f.length) : NN) || null,
        dropsCache: nN
      }
    }
    const uN = "Either your internet isn't working or this is a bug.";

    function KN(NN, nN) {
      const eN = FN(NN);
      return null !== eN.name && "" === tN.b[eN.name].text && null !== nN ? nN : eN.reason
    }
    const HN = "You were removed from the game.";

    function FN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const VN = null !== (nN = Object.keys(tN.b).find((nN => tN.b[nN].code === NN))) && void 0 !== nN ? nN : null;
      if (null === VN) return {
        code: NN,
        name: VN,
        reason: null !== eN && void 0 !== eN ? eN : `${uN}\nCode: ${NN}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: KN,
        canReconnect: FN = !1
      } = tN.b[VN], fN = NN === tN.b.outdatedVersion.code || NN === tN.b.loadRecaptchaError.code;
      return {
        code: NN,
        name: VN,
        reason: "" !== KN ? KN : null !== eN && void 0 !== eN ? eN : NN === tN.b.gameOrPluginKick.code ? HN : `Code: ${NN}`,
        canReconnect: FN,
        automaticallyReconnect: (0, ON.u)(NN),
        requiresRefresh: fN
      }
    }
  },
  43352: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      constructor() {
        this.members = new Map
      }
      apply(NN) {
        const nN = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tN of NN.WV) {
          let NN = this.members.get(tN.zV);
          if (NN || (NN = {
              name: null,
              settings: {}
            }, this.members.set(tN.zV, NN), nN.added.push(tN.zV)), null !== tN.qV && (NN.name = tN.qV), null !== tN.AV || tN.nu.length > 0) {
            const eN = null === tN.AV ? {} : JSON.parse(tN.AV);
            Object.assign(NN.settings, eN);
            for (const nN of tN.nu) delete NN.settings[nN], eN[nN] = void 0;
            nN.settingChanges.push({
              playerId: tN.zV,
              settings: eN
            })
          }
        }
        for (const tN of NN.eu) {
          const NN = this.members.get(tN);
          var eN;
          if (NN) this.members.delete(tN), nN.removed.push({
            playerId: tN,
            name: null !== (eN = NN.name) && void 0 !== eN ? eN : void 0
          })
        }
        return nN
      }
      has(NN) {
        return this.members.has(NN)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : void 0
      }
      getSettings(NN) {
        var nN;
        return null === (nN = this.members.get(NN)) || void 0 === nN ? void 0 : nN.settings
      }
      getSetting(NN, nN) {
        var eN;
        return null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.settings[nN]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  43381: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      f: () => ON
    });
    const tN = ["description", "label"];

    function ON(NN) {
      const nN = NN.type;
      return {
        type: nN,
        params: NN[nN]
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);