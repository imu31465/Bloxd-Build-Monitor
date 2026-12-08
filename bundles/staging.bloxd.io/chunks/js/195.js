export const id = 195;
export const ids = [195];
export const modules = {
  43161: (PP, JP, RP) => {
    function AP(PP) {
      return !(!PP.lobbyLeaderboardInfo && !PP.lobbyManage)
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  43096: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP
    });
    var AP = RP(23),
      fP = RP(2437);

    function sP(PP) {
      let {
        taskId: JP,
        progress: RP
      } = PP;
      const AP = fP.b.get("_tasks");
      null !== AP && void 0 !== AP && AP[JP] && fP.b.apply({
        _tasks: {
          ...AP,
          [JP]: {
            ...AP[JP],
            progress: RP
          }
        }
      })
    }
    AP.m.subscribe("clientTaskProgress", (PP => {
      sP(PP)
    }))
  },
  43033: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fR,
      d: () => RR,
      g: () => AR
    });
    var AP = RP(3007),
      fP = RP(756),
      sP = RP(898),
      SP = RP(770),
      GP = RP(36),
      lP = RP(3016),
      wP = RP(3127),
      IP = RP(3082),
      gP = RP(433);
    const jP = new WeakMap;
    class vP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          RyP: !0
        };
        this.callbacks = JP, this.options = RP, this.fSP = void 0, this.sessionId = void 0, this.nD = [], this.fyP = !1, this.Yy = !1, this.syP = void 0, this.pD = 0, this.ZC = 0, this.GyP = (PP, JP) => {
          if (this.Yy) return;
          const RP = Number(PP);
          this.fyP ? this.lyP(RP, JP) : this.nD.push({
            id: RP,
            payload: JP
          })
        }, this.dispose = () => {
          this.Yy || (this.Yy = !0, jP.delete(this), this.nD.length = 0, this.syP())
        }, this.fSP = PP, this.sessionId = PP.sessionId, jP.set(this, []), this.syP = this.wyP()
      }
      IyP(PP) {
        this.syP(), this.fSP = PP, this.sessionId = PP.sessionId, this.pD = 0, this.ZC = 0, this.syP = this.wyP()
      }
      get RD() {
        return this.ZC
      }
      wyP() {
        const PP = this.fSP.Up("*", this.GyP);
        return this.options.RyP && this.fSP.uH(this.dispose), PP
      }
      lyP(PP, JP) {
        try {
          (0, wP.uc)(PP) && (JP = (0, wP.c)(PP, IP.Ig.from(JP)));
          const RP = jP.get(this)[PP];
          if ("function" !== typeof RP) {
            if (this.callbacks.gyP) return void this.callbacks.gyP(PP, JP);
            throw new Error(`No onMessage handler registered for message id ${PP}`)
          }
          RP(JP)
        } catch (RP) {
          this.callbacks.jyP(`Error in onMessage ${PP} with payload ${JSON.stringify(JP)}`, RP)
        } finally {
          this.pD++
        }
      }
      vyP() {
        for (const {
            id: PP,
            payload: JP
          }
          of this.nD) {
          if (this.Yy) break;
          this.lyP(PP, JP)
        }
        this.nD.length = 0
      }
      qm() {
        return this.Yy
      }
      yyP() {
        if (this.fyP || this.Yy) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          Up: (PP, JP) => {
            if (this.fyP || this.Yy) throw new Error("Trying to call onMessage after registration finished");
            this.Up(PP, JP)
          },
          finishRegistration: () => {
            if (this.Yy) throw new Error("Cannot finish message registration after disposal");
            this.fyP = !0, this.vyP()
          }
        }
      }
      Up(PP, JP) {
        var RP, AP;
        null === (RP = (AP = this.callbacks).zyP) || void 0 === RP || RP.call(AP);
        const fP = jP.get(this);
        for (; PP > fP.length;) fP[fP.length] = null;
        fP[PP] = JP
      }
      send(PP, JP) {
        this.pyP(), (0, gP.J)(JP) ? this.fSP.fT(PP, JP) : this.fSP.send(PP, JP)
      }
      pyP() {
        var PP, JP;
        (this.ZC++, 5 === yP++) && (!1 !== (null === (PP = (JP = this.callbacks).zyP) || void 0 === PP ? void 0 : PP.call(JP)) && (yP = 0))
      }
      tp() {
        this.dispose(), this.fSP.tp()
      }
      leave() {
        this.dispose(), this.fSP.leave()
      }
    }
    let yP = 0;
    var zP = RP(3023);
    class pP extends vP {
      constructor(PP) {
        super(PP, {
          zyP: () => ((0, GP.p)(!0) && (0, AP.eZ)(), !GP.l),
          jyP: (PP, JP) => {
            var RP;
            null === (RP = (0, lP.h)()) || void 0 === RP || RP.Fz(PP, JP)
          }
        }, {
          RyP: !1
        }), (0, zP.f)(PP)
      }
      mD(PP, JP) {
        return !!(0, zP.m)((0, zP.c)(), this.fSP, PP, JP) && (this.pyP(), !0)
      }
      IyP(PP) {
        this.xyP(), super.IyP(PP), (0, zP.f)(PP)
      }
      tp() {
        super.tp(), this.xyP()
      }
      xyP() {
        this.fSP.dL.Lg.qB = void 0
      }
    }
    var xP = RP(23),
      LP = RP(2437),
      HP = RP(2160),
      ZP = RP(40169),
      nP = RP(43042),
      DP = RP(41973),
      TP = RP(41751),
      hP = RP(766),
      aP = RP(42344);

    function YP(PP, JP, RP) {
      const AP = function(PP) {
          const JP = new Int32Array(PP.length * aP.d);
          return PP.forEach(((PP, RP) => {
            const AP = RP * aP.d;
            if (4 === PP.length) {
              const [RP, fP, sP, SP] = PP;
              JP.set([RP, fP, sP, RP, fP, sP, SP], AP)
            } else {
              const [RP, fP, sP, SP, GP, lP, wP] = PP;
              JP.set([RP, sP, GP, fP, SP, lP, wP], AP)
            }
          })), JP
        }(RP),
        fP = (JP, RP, AP, fP) => {
          PP.setBlockNoMulti(JP, RP, AP, fP, !0)
        };
      PP.client.gameRecorder.isCapturing() ? (0, aP.mb)(AP, (0, aP.lb)(AP), fP) : PP.mj.dg.lN(AP, {
        q4: fP,
        isHookId: JP => PP.blockChangeHasHooks(JP),
        watched: () => function(PP, JP, RP) {
          const AP = [],
            fP = (PP, JP, RP) => {
              AP.push(PP, JP, RP)
            },
            sP = new Set;
          for (let SP = 0; SP < RP.length; SP += aP.d)
            for (let JP = (0, hP.R)(RP[SP]); JP <= (0, hP.R)(RP[SP + 3]); JP++)
              for (let AP = (0, hP.R)(RP[SP + 1]); AP <= (0, hP.R)(RP[SP + 4]); AP++)
                for (let GP = (0, hP.R)(RP[SP + 2]); GP <= (0, hP.R)(RP[SP + 5]); GP++) {
                  const RP = `${JP}|${AP}|${GP}`;
                  sP.has(RP) || (sP.add(RP), PP.blockDataOwner.forEachDataCell(JP, AP, GP, fP))
                }
          return JP.forEachCell(fP), Int32Array.from(AP)
        }(PP, JP, AP)
      }), PP.mj.sfP()
    }

    function iP(PP) {
      PP.UsP = new Set, PP.VsP = new Set, PP.tsP = new Set, PP.EsP = new Set, PP.bsP = [], PP.usP = [], PP.I9 = new Set, PP.XJ = [], PP.i9 = []
    }
    class WP {
      constructor(PP) {
        this.mj = PP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.X, (PP => {
          JP.dg.UsP.add(PP), JP.dg.VsP.delete(PP)
        })), PP.Up(wP.db, (PP => {
          JP.dg.VsP.add(PP), JP.dg.UsP.delete(PP)
        })), PP.Up(wP.oe, (PP => {
          JP.dg.VsP.delete(PP), JP.dg.UsP.delete(PP)
        })), PP.Up(wP.ab, (PP => {
          JP.dg.tsP.add(PP), JP.dg.EsP.delete(PP)
        })), PP.Up(wP.jb, (PP => {
          JP.dg.EsP.add(PP), JP.dg.tsP.delete(PP)
        })), PP.Up(wP.qe, (PP => {
          JP.dg.EsP.delete(PP), JP.dg.tsP.delete(PP)
        })), PP.Up(wP.Y, (PP => {
          (0, gP.qb)(PP, JP.dg.usP), (0, gP.qb)(PP, JP.dg.bsP), JP.dg.bsP.push(PP)
        })), PP.Up(wP.gb, (PP => {
          (0, gP.qb)(PP, JP.dg.bsP), (0, gP.qb)(PP, JP.dg.usP), JP.dg.usP.push(PP)
        })), PP.Up(wP.pe, (PP => {
          (0, gP.qb)(PP, JP.dg.bsP), (0, gP.qb)(PP, JP.dg.usP)
        })), PP.Up(wP.If, (PP => {
          let {
            FJ: RP,
            kJ: AP
          } = PP;
          AP ? JP.dg.I9.delete(RP) : JP.dg.I9.add(RP)
        })), PP.Up(wP.Ff, (PP => {
          let {
            XJ: AP,
            oJ: fP
          } = PP;
          RP.updateWalkThroughRect(JP.gM, AP, fP)
        })), (0, AP.onGameResetOnce)((() => {
          iP(JP.dg)
        })), PP.Up(wP.nc, (PP => {
          DP.d.applyServerUpdate(PP)
        })), PP.Up(wP.ob, (PP => {
          RP.applyServerBlocks((() => {
            ! function(PP, JP) {
              for (const {
                  Ds: RP,
                  Ts: AP
                }
                of JP) {
                const JP = TP.d[AP];
                if (JP) {
                  const {
                    compX: AP,
                    compY: fP,
                    compZ: sP,
                    mainMultiblock: SP
                  } = JP;
                  PP.Vp(RP[0] - AP, RP[1] - fP, RP[2] - sP, SP)
                }
              }
              for (const {
                  Ds: RP,
                  Ts: AP,
                  hs: fP
                }
                of JP) PP.setBlockNoMulti(RP[0], RP[1], RP[2], AP, !0), PP.blockDataOwner.setBlockData(RP[0], RP[1], RP[2], null === fP ? void 0 : JSON.parse(fP)), PP.blockAdded(RP[0], RP[1], RP[2], AP)
            }(RP, PP)
          })), xP.m.lg("changeBlockFail", PP), xP.m.lg("blockChangeRefused"), RP.client.triggerGameCallback("onChangeBlockFail", PP), xP.m.lg("EditBoard", {
            pos: null
          }), xP.m.lg("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const fP = PP => {
          RP.applyServerBlocks((() => {
            YP(RP, DP.d, PP)
          }))
        };
        PP.Up(wP.Rb, fP), PP.Up(wP.dc, fP), PP.Up(wP.Cf, (PP => {
          let {
            PP: JP,
            JP: AP
          } = PP;
          if (RP.pPP(JP[0], JP[1], JP[2])) {
            const PP = (0, lP.d)().JH(JP[0], JP[1], JP[2]);
            (0, lP.d)().updateMailboxContents(JP[0], JP[1], JP[2], PP, AP)
          }
        })), PP.Up(wP.Le, (PP => {
          let {
            pos: JP,
            data: AP
          } = PP;
          RP.blockDataOwner.setBlockData(JP[0], JP[1], JP[2], AP), RP.blockAdded(JP[0], JP[1], JP[2], RP.JH(JP[0], JP[1], JP[2]))
        }))
      }
    }
    var mP = RP(41031),
      OP = RP(40022),
      rP = RP(11063),
      XP = RP(42016),
      oP = RP(41847),
      NP = RP(42027);
    class cP {
      constructor(PP, JP) {
        this.mj = PP, this.setUpQueuedEntity = JP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.V, (PP => {
          let {
            vJ: JP,
            yJ: RP
          } = PP;
          this.setUpQueuedEntity(JP), JP = (0, OP.b)(JP), (0, lP.d)().client.gameRecorder.recordBulletShot(JP, RP), xP.m.lg(`bulletShot|${JP}`, {
            bulletDirections: RP
          })
        })), PP.Up(wP.qc, (PP => {
          let {
            JJ: JP,
            RJ: RP
          } = PP;
          xP.m.lg("damagedByOtherPlayer", {
            JJ: JP,
            direction: RP
          }, !0)
        })), PP.Up(wP.Hd, (PP => {
          xP.m.lg("playerKilled", PP, !0), (0, OP.i)(PP.killerEId) && !(0, OP.i)(PP.deadEId) && xP.m.lg("sessionReplayPlayerKill", {
            killstreak: PP.killstreak
          }), (0, lP.d)().client.gameRecorder.recordPlayerKilled(PP.deadEId, PP.killerEId, PP.withItem, PP.killstreak)
        })), PP.Up(wP.Wb, (PP => {
          xP.m.lg("customKillfeed", PP, !0), (0, lP.d)().client.gameRecorder.recordCustomKillfeed(PP.killer, PP.victim, PP.withItem)
        })), PP.Up(wP.Sd, (PP => {
          let {
            bP: RP,
            EP: AP
          } = PP;
          this.setUpQueuedEntity(RP);
          const fP = JP.pY.hsP(RP);
          null !== fP && void 0 !== fP && fP.isGun() && fP.reload(Date.now(), AP)
        })), PP.Up(wP.Ge, (PP => {
          let {
            NJ: RP,
            cJ: AP
          } = PP;
          const fP = AP ? (0, NP.g)(JP, AP) : void 0;
          xP.m.lg("sendHitmarker", {
            NJ: RP,
            screenPos: fP
          }, !0)
        })), PP.Up(wP.Zc, (PP => {
          let {
            vs: AP,
            ys: fP,
            ps: sP,
            xs: SP,
            Ls: GP,
            Hs: lP,
            Zs: wP
          } = PP;
          this.setUpQueuedEntity(AP), AP = (0, OP.b)(AP);
          const IP = JP.pY.xsP(AP);
          if (IP && (IP.lastHurtTime = performance.now()), (0, XP.playRigHurt)(JP, AP, lP), xP.m.lg("lifeformHurt", {
              eId: AP,
              Zs: wP
            }), fP) {
            const PP = (0, NP.g)(JP, fP.cJ);
            xP.m.lg("yourAttackHit", {
              NJ: SP,
              screenPos: PP,
              hitSelf: AP === JP.gM
            })
          }
          AP === JP.gM && (RP.shakePlayerCamera(AP, GP / 40, 200), xP.m.lg("closeShopOnDamaged", null)), (0, rP.d)(AP, OP.i) && xP.m.lg("damagedByOtherPlayer", {
            JJ: null,
            direction: lP,
            Ls: GP
          }, !0);
          const gP = JP.pY.YH(AP);
          if (gP && (sP || SP)) {
            const PP = [gP[0], gP[1] + 1, gP[2]];
            sP && (0, oP.g)(JP, oP.u, PP, 15), SP && (0, oP.g)(JP, oP.l, PP, 10)
          }
        })), PP.Up(wP.Xc, (PP => {
          let {
            mR: RP,
            rR: AP,
            XR: fP
          } = PP;
          (0, mP.d)(JP).setHealthFrac((0, OP.b)(RP), fP), xP.m.lg("lifeformHealthChanged", {
            eId: (0, OP.b)(RP),
            rR: AP,
            XR: fP
          })
        })), PP.Up(wP.R, (PP => {
          let {
            gJ: RP,
            jJ: AP
          } = PP;
          (0, lP.d)().playerAttacked(JP.gM, RP, AP)
        })), PP.Up(wP.tb, (() => {
          const PP = JP.pY.hsP(JP.gM);
          null !== PP && void 0 !== PP && PP.isChargeable() && PP.finishCharging(!1, Date.now())
        })), PP.Up(wP.$b, (PP => {
          let {
            BJ: JP,
            QJ: RP,
            CJ: AP,
            MJ: fP,
            UJ: sP,
            tJ: SP
          } = PP;
          JP = (0, OP.b)(JP), (0, lP.d)().client.updateEffect(JP, RP, {
            displayName: AP,
            icon: fP,
            duration: sP,
            level: SP
          })
        })), PP.Up(wP.Vd, (PP => {
          let {
            BJ: JP,
            QJ: RP
          } = PP;
          JP = (0, OP.b)(JP), (0, lP.d)().client.removeEffect(JP, RP)
        })), PP.Up(wP.vf, (PP => {
          xP.m.lg("ttbEffectMultiplier", PP)
        }))
      }
    }
    var FP = RP(43060),
      kP = RP(41029),
      qP = RP(3571),
      eP = RP(42042),
      dP = RP(4e4),
      KP = RP(40004),
      BP = RP(40948),
      QP = RP(41059),
      CP = RP(42046),
      MP = RP(43066);
    class UP {
      constructor(PP, JP) {
        this.mj = PP, this.setUpQueuedEntity = JP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.gd, (PP => {
          let {
            eId: RP,
            settings: AP
          } = PP;
          (0, QP.h)(RP);
          for (const JP in AP)(0, QP.e)(RP, JP, AP[JP]);
          if ("canSee" in AP && JP.pY.xfP(RP, "hidingMeshManager")) {
            const PP = JP.pY.getState(RP, "hidingMeshManager");
            PP.canSee = (0, CP.b)("canSee", AP.canSee), PP._forceUpdate = !0
          }
        })), PP.Up(wP.F, (PP => {
          let {
            vP: RP,
            yP: AP,
            animationScript: fP,
            zP: sP,
            pP: SP,
            xP: GP,
            LP: wP
          } = PP;
          RP = (0, OP.b)(RP);
          const IP = null === fP && null !== GP ? (0, FP.e)(GP, wP) : fP;
          (0, lP.d)().client.gameRecorder.recordAnimateEntity(RP, AP, IP, sP, SP), (0, mP.d)(JP).animations.animateEntity(RP, AP, fP, sP, SP, GP, wP), null !== fP || RP === JP.gM && AP === kP.i.Emote && (0, lP.d)().client.cameraController.endTemporaryThirdPerson()
        })), PP.Up(wP.Ce, (PP => {
          (0, MP.b)(PP)
        })), PP.Up(wP.Fd, (PP => {
          for (const JP of PP)(0, eP.w)(JP);
          xP.m.lg("playerCosmeticsUpdated", PP, !0)
        })), PP.Up(wP.N, (PP => {
          for (const RP of PP)(0, BP.h)(JP, RP)
        })), PP.Up(wP.id, (PP => {
          (0, oP.h)(JP, (0, gP.x)(PP))
        })), PP.Up(wP.md, (PP => {
          qP.c[PP.uP] ? (0, oP.h)(JP, {
            ...qP.c[PP.uP],
            pos1: PP.pos1,
            pos2: PP.pos2
          }) : console.error(`Unknown preset id: ${PP.uP}`)
        })), PP.Up(wP.Cd, (PP => {
          var JP, RP;
          let {
            nJ: AP,
            DJ: fP,
            TJ: sP,
            hJ: SP
          } = PP, {
            YJ: GP,
            iJ: wP
          } = null !== SP && void 0 !== SP ? SP : {};
          const {
            aJ: IP
          } = null !== SP && void 0 !== SP ? SP : {};
          GP = null !== (JP = GP) && void 0 !== JP ? JP : void 0, wP = null !== (RP = wP) && void 0 !== RP ? RP : void 0, "string" === typeof IP && this.setUpQueuedEntity(IP), (0, lP.d)().client.gameRecorder.recordPlaySound(AP, fP, sP, SP), dP.d.play((0, KP.h)(AP), fP, IP, GP, wP).rate(sP)
        })), PP.Up(wP.Df, (PP => {
          for (const JP in PP) {
            const AP = PP[JP];
            for (const PP in AP) RP.client.meshCreator.handleParticleSystemUpdate(JP, PP, AP[PP])
          }
        }))
      }
    }
    var tP = RP(41725),
      bP = RP(41678);
    class VP {
      constructor(PP) {
        this.mj = PP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();

        function AP() {
          return JP.pY.AsP(JP.gM)
        }
        PP.Up(wP.Fc, (PP => {
          let {
            bJ: RP,
            VJ: AP,
            EJ: fP,
            uJ: sP,
            PR: SP,
            JR: GP,
            RR: lP,
            AR: wP,
            fR: IP
          } = PP;
          if (!JP.pY.xfP(RP, "itemState")) return void(0, tP.j)(JP, RP, [SP, GP, lP], AP, {
            amount: fP,
            attributes: JSON.parse(sP),
            AR: wP,
            size: IP
          });
          const gP = JP.pY.getState(RP, "itemState");
          gP.amount = fP, gP.AR = wP, gP.creationTime = Date.now(), (0, bP.setServerPosition)(JP.pY.getState(RP, "smoothToServerPos"), SP, GP, lP)
        })), PP.Up(wP.mb, (PP => {
          (0, mP.d)(JP).setCantPickUp(PP, !0), JP.pY.xfP(PP, "itemState") && (JP.pY.getState(PP, "itemState").AR = !0)
        })), PP.Up(wP.ne, (PP => {
          (0, mP.d)(JP).setCantPickUp(PP, !1), JP.pY.xfP(PP, "itemState") && (JP.pY.getState(PP, "itemState").AR = !1)
        })), PP.Up(wP.zd, (PP => {
          let {
            pickUpItems: JP,
            pickUpAckSeq: RP
          } = PP;
          for (const {
              name: fP,
              amount: sP,
              attributes: SP
            }
            of JP) AP().pickUpItem({
            name: fP,
            amount: sP,
            typeObj: tP.x[fP],
            attributes: SP
          });
          (0, lP.d)().client.inventoryPrediction.serverChangeApplied(RP)
        })), PP.Up(wP.af, (PP => {
          let {
            index: RP,
            name: AP,
            amount: fP,
            attributes: sP,
            setSlotAckSeq: SP
          } = PP;
          const GP = JP.pY.ssP(JP.gM);
          (RP < GP.playerInventory.numSlots || GP.Ss || GP.inCreative) && GP.setItemSlot(RP, AP, fP, sP), (0, lP.d)().client.inventoryPrediction.serverChangeApplied(SP)
        })), PP.Up(wP.Bc, (PP => {
          (0, lP.d)().client.inventoryPrediction.acknowledge(PP)
        })), PP.Up(wP.D, (PP => {
          let {
            qR: JP,
            eR: RP,
            dR: AP,
            KR: fP
          } = PP;
          (0, lP.d)().client.itemDropPrediction.onActionItemDrops(JP, RP, AP, fP)
        })), PP.Up(wP.Nb, (PP => {
          AP().clearInventory(), (0, lP.d)().client.inventoryPrediction.serverChangeApplied(PP)
        })), PP.Up(wP.cf, (PP => {
          xP.m.lg("setSelectedInventorySlotI", PP, !0)
        })), PP.Up(wP.Cb, (PP => {
          let {
            qs: RP,
            es: AP,
            ds: fP,
            Ks: sP,
            Bs: SP,
            Qs: GP,
            Cs: wP,
            Ms: IP
          } = PP;
          const gP = JP.pY.ssP(JP.gM);
          if (GP) {
            const {
              ss: PP,
              gs: JP
            } = IP;
            return (0, lP.d)().client.inventoryPrediction.ZAP(JP, (() => {
              gP.chestRefreshed(AP, fP, sP, wP, PP)
            })) && xP.m.lg("chestToggleFromServer", !1, !0), void xP.m.lg("chestRefreshedFromServer")
          }(RP || gP.Ss) && (RP ? (gP.chestOpened(AP, fP, sP, SP, wP), null !== SP && (0, lP.d)().client.ironChestPasskeyCache.onChestOpened(sP, SP)) : gP.chestClosed(), xP.m.lg("chestToggleFromServer", RP, !0))
        })), PP.Up(wP._b, (PP => {
          let {
            craftingRecipeItemName: AP,
            recipesForItem: fP
          } = PP;
          AP ? RP.craftingManager.editRecipesForPlayer(JP.gM, AP, fP) : RP.craftingManager.resetAllPlayerRecipes(JP.gM), xP.m.lg("craftingRecipesEdited", {
            itemName: AP,
            recipesForItem: fP
          })
        })), PP.Up(wP.be, (PP => {
          let {
            LJ: JP,
            HJ: RP,
            ZJ: fP
          } = PP;
          AP().removeItemName(JP, RP), (0, lP.d)().client.inventoryPrediction.serverChangeApplied(fP)
        })), PP.Up(wP.Zd, (PP => {
          let {
            WR: AP
          } = PP;
          RP.craftingManager.removeRecipes(JP.gM, AP), xP.m.lg("craftingRecipesEdited", {
            itemName: AP,
            recipesForItem: []
          })
        }))
      }
    }
    var EP = RP(8524),
      uP = RP(41521),
      PJ = RP(467),
      JJ = RP.n(PJ),
      RJ = RP(6157),
      AJ = RP(41596),
      fJ = RP(42191),
      sJ = RP(41513);
    class SJ {
      constructor(PP, JP) {
        this.mj = PP, this.setUpQueuedEntity = JP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.qf, (PP => {
          let {
            nA: RP,
            DA: fP,
            TA: sP,
            hA: SP
          } = PP;
          const GP = [fP, sP, SP];
          JP.pY.setPosition(JP.gM, GP), (0, AP.sendColyMessage)(wP.ah, {
            Sg: RP,
            Gg: RJ.g
          }), xP.m.lg("localPlayerTeleported", {
            pos: GP,
            isCorrection: !1
          })
        })), PP.Up(wP.vd, (PP => {
          let {
            qJ: JP,
            eJ: RP,
            dJ: AP,
            KJ: fP
          } = PP;
          this.setUpQueuedEntity(JP);
          const sP = [RP, AP, fP];
          xP.m.lg(`otherPlayerTeleported|${JP}`, {
            pos: sP
          })
        })), PP.Up(wP.Kd, (PP => {
          let {
            rP: RP,
            XP: fP,
            oP: sP,
            NP: SP,
            cP: GP,
            FP: lP,
            kP: IP,
            eP: gP,
            qP: jP,
            BP: vP
          } = PP;
          const yP = [fP, sP, SP];
          JP.pY.setPosition(JP.gM, yP);
          const zP = JP.pY.NfP(JP.gM),
            pP = JP.pY.R7(JP.gM);
          JJ().set(pP.q_, 0, 0, 0), JJ().set(pP.e_, 0, 0, 0), JJ().set(pP.Yp, GP, lP, IP), pP.B_(), zP._flying = null !== vP, vP ? (zP.flyAccel.QP = vP.QP, zP.flyAccel.CP = vP.CP) : zP.flyAccel.reset(), gP && zP.movementType === EP.o.GLIDING && (zP.dP = gP.dP, JJ().copy(zP.KP, gP.KP)), (0, AP.sendColyMessage)(wP.ah, {
            Sg: RP,
            Gg: RJ.g
          }), xP.m.lg("localPlayerTeleported", {
            pos: yP,
            isCorrection: !0
          })
        })), PP.Up(wP.df, (PP => {
          let {
            vehicleEId: JP,
            overrides: RP
          } = PP;
          (0, lP.d)().applyRiddenVehicleSettingOverrides(JP, RP)
        })), PP.Up(wP.Ef, (PP => {
          let {
            Ef: RP,
            uf: AP,
            Ps: fP
          } = PP;
          const sP = JP.pY.NfP(JP.gM).physicsState.type === EP.s.SLEEPING && RP === EP.s.DEFAULT;
          (0, lP.d)().updatePositionAndPhysics(JP.gM, {
            type: RP,
            tier: AP
          }, !0, fP), sP && (0, lP.d)().updateHeldVehicleStatus(void 0, !0)
        })), PP.Up(wP.sb, (PP => {
          let {
            BR: RP,
            QR: AP
          } = PP;
          JP.pY.JsP(JP.gM).setPose(RP, AP)
        })), PP.Up(wP.Ne, (PP => {
          const {
            yg: RP,
            NsP: AP
          } = (0, uP.f)([PP[0], PP[1], PP[2]]);
          sJ.e.setLookDirection(JP, RP, AP), (0, AJ.r)(RP, AP);
          const fP = JP.pY.JsP(JP.gM);
          fP && (fP.heading = RP)
        })), PP.Up(wP.Qe, (PP => {
          RP.client.cameraController.setCameraZoom(PP)
        })), PP.Up(wP.kf, (PP => {
          let {
            pA: AP,
            xA: fP
          } = PP;
          RP.shakePlayerCamera(JP.gM, AP, fP)
        })), PP.Up(wP.Nc, (PP => {
          JP.pY.JsP(JP.gM).jumpMultiplier.setMultiplierType("jumpEffectAmount", PP)
        })), (0, AP.onGameResetOnce)((() => {
          JP.pY.JsP(JP.gM).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), PP.Up(wP.J, (PP => {
          JP.pY.R7(JP.gM).applyImpulse(PP)
        })), PP.Up(wP.hf, (PP => {
          const RP = JP.pY.R7(JP.gM);
          JJ().set(RP.q_, 0, 0, 0), JJ().set(RP.e_, 0, 0, 0), JJ().copy(RP.Yp, PP), RP.B_()
        })), (0, AP.onGameResetOnce)((() => {
          (0, fJ.setFloatingYValue)(JP.pY.getState(JP.gM, "physics"), JP.pY.FPP(JP.gM), null)
        })), PP.Up(wP.bc, (PP => {
          let {
            zJ: RP,
            pJ: AP,
            xJ: fP
          } = PP;
          const sP = (0, OP.b)(RP);
          if (sP === JP.gM) {
            const PP = JP.pY.FPP(JP.gM).position;
            fP ??= Math.floor(PP[1]) - 1, (0, fJ.setFloatingYValue)(JP.pY.getState(JP.gM, "physics"), JP.pY.FPP(JP.gM), AP ? fP : null)
          }(0, mP.d)(JP).setFloating(sP, AP, fP);
          const SP = JP.pY.getState(sP, "floating");
          SP && (SP.isFloating = AP, SP.xJ = AP ? fP : null)
        }))
      }
    }

    function GJ(PP, JP, RP, AP, fP) {
      let sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!PP.pY.RsP(PP.gM)) return console.log("Got resync inven but don't have inven component"), void JP.acknowledge(AP);
      sP && console.error("Had to sync inven"), JP.ZAP(AP, fP) && RP.lg("chestToggleFromServer", !1, !0), RP.lg("syncedInvenFromServer")
    }
    var lJ = RP(43079),
      wJ = RP(11301),
      IJ = RP(43083),
      gJ = RP(2442);
    var jJ = RP(6143);

    function vJ(PP) {
      const JP = PP.dg;
      let RP = 0,
        fP = -1,
        SP = -1 / 0,
        GP = null,
        lP = !0;
      const IP = () => {
        if (++RP % 10 !== 0) return;
        const IP = (0, AP.getLastReceivedPacketId)();
        if (IP <= fP) return;
        const [gP, jP, vP] = PP.pY.YH(PP.gM), yP = ! function(PP) {
          var JP;
          let RP = null === (JP = PP.pY.qsP(PP.gM)) || void 0 === JP ? void 0 : JP.Hy;
          if (void 0 === RP) return !1;
          const AP = new Set;
          for (; void 0 !== RP && !AP.has(RP);) {
            var fP;
            AP.add(RP);
            const JP = PP.pY.getState(RP, "smoothToServerPos"),
              sP = Array.isArray(JP) ? null : null === JP || void 0 === JP ? void 0 : JP.serverPosition;
            if (sP) {
              const JP = PP.pY.YH(RP);
              if (Math.abs(JP[0] - sP[0]) > 10 || Math.abs(JP[1] - sP[1]) > 10 || Math.abs(JP[2] - sP[2]) > 10) return !0
            }
            RP = null === (fP = PP.pY.qsP(RP)) || void 0 === fP ? void 0 : fP.Hy
          }
          return !1
        }(PP) && function(PP, JP, RP, AP) {
          const fP = sP.d.hg;
          for (let sP = 0; sP < PP.length; sP++) {
            const SP = PP[sP];
            if (!(0, jJ.h)(JP, RP, AP, SP[0] * fP, SP[1] * fP, SP[2] * fP)) return !1
          }
          return !0
        }(JP.yp.zg, gP, jP, vP), zP = null === GP || Math.abs(gP - GP[0]) > 8 || Math.abs(jP - GP[1]) > 8 || Math.abs(vP - GP[2]) > 8, pP = !lP || zP || performance.now() - SP >= 1e4;
        lP = yP, yP && pP && (fP = IP, SP = performance.now(), GP = [gP, jP, vP], (0, AP.sendColyMessage)(wP.Jg, {
          iI: IP
        }))
      };
      return PP.on("cg", IP), () => {
        PP.off("cg", IP)
      }
    }
    var yJ = RP(43091),
      zJ = RP(1857),
      pJ = RP(4952),
      xJ = RP(2268),
      LJ = RP(5129),
      HJ = RP(6825);
    class ZJ {
      constructor(PP, JP, RP) {
        this.mj = PP, this.gameNameWithVariation = JP, this.connectionResume = RP, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        HJ.e.reset(), (0, lJ.b)()
      }
      startChunkReports() {
        const PP = function(PP) {
            let JP = null,
              RP = -1 / 0,
              fP = null;
            const sP = () => {
                fP = null;
                const sP = Math.ceil(PP.Fq[0]),
                  SP = Math.ceil(PP.Fq[1]);
                JP && JP[0] === sP && JP[1] === SP || (JP = [sP, SP], RP = performance.now(), (0, AP.sendColyMessage)(wP.Ig, {
                  Al: sP,
                  fl: SP
                }))
              },
              SP = () => {
                null === fP && (fP = setTimeout(sP, Math.max(0, RP + 250 - performance.now())))
              };
            return sP(), PP.on("addRemoveDistanceChanged", SP), () => {
              PP.off("addRemoveDistanceChanged", SP), null !== fP && (clearTimeout(fP), fP = null)
            }
          }(this.mj.dg),
          JP = vJ(this.mj);
        this.stopChunkReports = () => {
          PP(), JP()
        }
      }
      restartChunkStreaming() {
        (0, AJ.h)(this.mj, (0, lP.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - yJ.d)), this.startChunkReports()
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.ed, (PP => {
          LP.b.applyNewClientOptions(PP)
        })), PP.Up(wP.Ad, (PP => {
          pJ.e.onReceiveColyseusPing(PP)
        })), PP.Up(wP.Te, (PP => {
          let {
            key: JP,
            value: RP
          } = PP;
          (0, HP.setCookie)(this.gameNameWithVariation, JP, RP)
        })), PP.Up(wP.Ze, (PP => {
          xP.m.lg("setDiscordReportKey", PP)
        })), (0, AP.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), PP.Up(wP.wc, (fP => {
          const {
            Ys: sP,
            Ws: SP
          } = fP;
          if ((0, AP.setAdjustment)(SP), this.connectionResume.onInitialInfo(fP.Os, fP.rs), AP.offlineInputReplay.lD(fP.Xs), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", sP);
            try {
              null === fP.os && (0, lP.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), iP(JP.dg), LP.b.apply({
                shopInfo: null,
                _shopVersion: gJ.b
              });
              const RP = JP.pY.ssP(JP.gM);
              RP.Ss && (RP.chestClosed(), xP.m.lg("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), xP.m.lg("initInfoReceived", PP)
            } finally {
              const PP = null === fP.os ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = PP, this.connectionResume.onResumeInitialInfo(fP.os, (() => {
                PP.endSeq = (0, lP.d)().client.inventoryPrediction.lastActionSeq
              })), null === PP && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", sP), xP.m.lg("sessionReplayJoinTicket", fP.ks), xJ.c.markAdmitted(), (0, AJ.k)(JP), xP.m.lg("loadingScreenState", "loadingPage:loadingWorld"), JP.uC = sP, JP.pY.xfP(JP.gM, JP.pY.names.entityName) && JP.pY.cV(JP.gM, JP.pY.names.entityName), (0, lP.d)().setEntityName(JP.uC, (0, lP.d)().getRawEntityName(JP.gM)), JP.bp[JP.uC] = {}, JP.pY.oV(JP.gM, JP.pY.names.entityName), xP.m.lg("initInfoReceived", PP), this.startChunkReports(), RP.client.onServerConnectionFinalised()
        })), PP.Up(wP.Be, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const PP = this.replayResume;
            if (this.replayResume = null, !PP) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: RP
            } = (0, lP.d)().client, {
              sync: fP
            } = PP, sP = new Set(AP.offlineInputReplay.takeDroppedActions());
            if (fP) {
              var SP;
              const AP = null !== (SP = PP.endSeq) && void 0 !== SP ? SP : RP.lastActionSeq;
              RP.forget((PP => PP > fP.gs && PP <= AP || sP.has(PP))), GJ(JP, RP, xP.m, fP.gs, fP.load)
            } else RP.dropPending(), RP.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), PP.Up(wP.of, (PP => {
          let {
            Rs: RP,
            Is: AP,
            gs: fP
          } = PP;
          const {
            inventoryPrediction: sP
          } = (0, lP.d)().client, SP = () => {
            JP.pY.ssP(JP.gM).loadFromString(RP)
          };
          this.replayResume && (this.replayResume.sync = {
            gs: fP,
            load: SP
          }), GJ(JP, sP, xP.m, fP, SP, AP)
        })), PP.Up(wP.Rd, (PP => {
          let {
            type: JP,
            location1: RP,
            location2: AP,
            location3: fP,
            score: sP
          } = PP;
          (0, LJ.logProgressionEvent)({
            type: JP,
            location1: RP,
            location2: AP,
            location3: fP,
            score: sP
          })
        })), PP.Up(wP.Ae, (PP => {
          let {
            type: JP,
            resourceType: RP,
            amount: AP,
            category: fP,
            itemName: sP
          } = PP;
          (0, LJ.logResourceEvent)({
            type: JP,
            resourceType: RP,
            amount: AP,
            category: fP,
            itemName: sP
          })
        })), PP.Up(wP.Tc, (PP => {
          let {
            leaveEventType: JP,
            category: RP,
            subCategory: AP,
            value: fP
          } = PP;
          (0, LJ.updateLeaveValue)({
            leaveEventType: JP,
            category: RP,
            subCategory: AP,
            value: fP
          })
        })), PP.Up(wP.Ub, (PP => {
          let {
            cat1: JP,
            cat2: RP,
            cat3: AP,
            value: fP
          } = PP;
          (0, LJ.logCustomAnalyticsEvent)({
            cat1: JP,
            cat2: RP,
            cat3: AP,
            value: fP
          })
        })), PP.Up(wP.Qc, (PP => {
          (0, lP.d)().client.leaveGameUnwanted({
            reason: (0, wJ.c)(PP),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, zJ.navigatePreserveSearch)("/")
        })), PP.Up(wP.Ke, (PP => {
          xP.m.lg("serverUpdating", Date.now() + PP, !0)
        })), PP.Up(wP.cd, IJ.e), PP.Up(wP.$c, (PP => {
          console.error(`[logErrorToConsole]: ${PP}`)
        }))
      }
    }
    var nJ = RP(43096),
      DJ = RP(43100),
      TJ = RP(779),
      hJ = RP(40686),
      aJ = RP(3851),
      YJ = RP(4723);
    class iJ {
      constructor(PP, JP) {
        this.mj = PP, this.clientApi = JP
      }
      register(PP) {
        const JP = this.mj,
          RP = (0, lP.d)();
        PP.Up(wP.yb, (PP => {
          let {
            chatMsgId: JP,
            worldCodeLineId: RP,
            content: AP,
            chatterEId: fP,
            chatterObjectsToReplay: sP
          } = PP;
          xP.m.lg("chat", {
            serverChatMsgId: JP,
            worldCodeLineId: RP,
            content: AP,
            chatterEId: fP,
            chatterObjectsToReplay: sP
          }, !0)
        })), PP.Up(wP.xb, (PP => {
          let {
            chatMsgId: JP
          } = PP;
          xP.m.lg("chatRemoved", JP, !0)
        })), PP.Up(wP.uf, (PP => {
          xP.m.lg("TopRightHelper", PP, !0)
        })), PP.Up(wP.pf, (PP => {
          (0, nJ.c)(PP)
        })), PP.Up(wP.Sc, (PP => {
          let {
            category: JP,
            timeframe: RP,
            seeTop: AP,
            data: fP
          } = PP;
          xP.m.lg("leaderboardResponse", {
            category: JP,
            timeframe: RP,
            seeTop: AP,
            data: fP
          })
        })), PP.Up(wP.nf, (() => {
          xP.m.lg("showShopTutorial", null, !0)
        })), PP.Up(wP.Nd, (PP => {
          xP.m.lg("progressBarUpdate", PP, !0)
        })), PP.Up(wP.zc, (PP => {
          xP.m.lg("middleScreenBarInitiate", {
            duration: PP.MP,
            UP: PP.UP,
            horizBarRemOffset: PP.tP
          }, !0)
        })), PP.Up(wP.fe, (() => {
          xP.m.lg("middleScreenBarRemove", !0)
        })), PP.Up(wP.Ve, (PP => {
          let {
            id: JP,
            position: RP,
            style: AP,
            bs: fP,
            Es: sP
          } = PP;
          xP.m.lg("setDirectionArrow", {
            id: JP,
            position: RP,
            style: AP,
            text: (0, wP.p)(fP),
            Es: sP
          }, !0)
        })), PP.Up(wP.Jb, (PP => {
          let {
            id: JP
          } = PP;
          xP.m.lg("clearDirectionArrow", {
            id: JP
          }, !0)
        })), PP.Up(wP.Tb, (PP => {
          (0, YJ.onCosmeticPackGranted)(PP)
        })), PP.Up(wP.qd, (PP => {
          let {
            id: JP,
            Zf: RP
          } = PP;
          const {
            type: fP,
            params: sP
          } = (0, DJ.c)(RP), SP = {
            ...sP
          };
          for (const AP of DJ.b) AP in SP && SP[AP] && (SP[AP] = (0, wP.p)(SP[AP]));
          HJ.e.queueQTE(JP, fP, SP).getResult().then((PP => {
            "boolean" === typeof PP && (0, AP.sendColyMessage)(wP.Li, {
              qteId: JP,
              qteResponse: PP
            })
          }))
        })), PP.Up(wP.he, (PP => {
          HJ.e.cancelQTE(PP)
        })), (0, AP.onGameResetOnce)((() => {
          HJ.e.reset()
        })), PP.Up(wP.rd, (PP => {
          let {
            id: JP,
            clientParameters: RP
          } = PP;
          (0, lJ.d)(JP, RP)
        })), PP.Up(wP.le, (PP => {
          (0, lJ.h)(PP)
        })), PP.Up(wP.zf, (PP => {
          let {
            text: JP,
            id: RP,
            destructive: fP
          } = PP;
          (0, lJ.k)(RP, JP, fP, (PP => {
            (0, AP.sendColyMessage)(wP.dk, {
              hI: RP,
              aI: PP,
              YI: 5
            })
          }))
        })), PP.Up(wP.xd, (PP => {
          let {
            info: JP
          } = PP;
          xP.m.lg("overShopInfo", JP, !0)
        })), PP.Up(wP.ic, (PP => {
          let {
            OJ: RP,
            rJ: AP
          } = PP;
          this.clientApi.openShop(JP.gM, RP, AP)
        })), PP.Up(wP.fc, (PP => {
          let {
            RP: JP,
            sP: RP,
            SP: AP
          } = PP;
          xP.m.lg("flyingMiddleMessage", {
            content: (0, wP.p)(JP),
            sP: RP,
            SP: AP
          }, !0)
        })), PP.Up(wP.Mf, (PP => {
          const JP = PP === TJ.h ? null : {
            message: `Currently loaded as variation: ${PP}`,
            type: "Warning"
          };
          xP.m.lg("showPermanentBottomMessage", JP, !0)
        })), PP.Up(wP.lc, (PP => {
          let {
            messageType: JP,
            data: AP
          } = PP;
          (0, hJ.h)(JP) ? (0, hJ.d)(JP, AP) : ("freeCamPerms" === JP && RP.client.freeCameraController.setPerms(AP.key, AP.value), RP.client.triggerGameCallback("onReceivedMessageFromServer", JP, AP))
        })), PP.Up(wP.Pb, aJ.i)
      }
    }
    class WJ {
      constructor(PP, JP, RP, AP) {
        this.gameNameWithVariation = PP, this.mj = RP, this.connectionResume = AP, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new nP.c(JP, this.mj)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, AP.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      IyP(PP) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new nP.c(PP, this.mj), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(PP, JP) {
        const RP = this.mj,
          AP = PP => {
            this.stateReplicationHandler.setUpIfQueued(PP)
          };
        new ZJ(RP, this.gameNameWithVariation, this.connectionResume).register(PP), new WP(RP).register(PP), new VP(RP).register(PP), new cP(RP, AP).register(PP), new UP(RP, AP).register(PP), new iJ(RP, JP).register(PP), new SJ(RP, AP).register(PP)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var mJ = RP(43109),
      OJ = RP(43114),
      rJ = RP(1070),
      XJ = RP(2216);
    class oJ {
      constructor(PP, JP, RP, AP) {
        this.msgHandler = RP, this.listener = AP, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new mJ.c({
          reconnect: PP,
          isLive: () => AP.isLive(),
          onReconnected: PP => {
            this.resumeOnRoom(PP)
          },
          onGaveUp: (PP, JP) => {
            AP.onGaveUp(PP, JP)
          },
          freeze: JP,
          releaseSeat: JP => {
            PP(JP).then((PP => {
              PP.leave(!0)
            }), (PP => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", PP)
            }))
          }
        })
      }
      onInitialInfo(PP, JP) {
        this.session.onInitialInfo(PP, JP)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(PP, JP) {
        if (this.session.onResuming(), null === PP) {
          try {
            (0, lP.d)().client.itemDropPrediction.reset()
          } catch (RP) {
            console.error("Error dropping the item drop predictions on resuming", RP)
          }
          return AP.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, lP.d)().client.itemDropPrediction.onResumeReplayOffered(), AP.offlineInputReplay.replayFrom(PP.cs, JP)
      }
      onResumed(PP) {
        this.setSuspended(!1), (0, AP.resendBeacons)();
        try {
          PP()
        } catch (JP) {
          console.error("Error completing the resume", JP)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(PP) {
        const JP = (0, rJ.onVisitSessionGameServerConnected)((() => PP.connection.isOpen));
        PP.uH(JP);
        const RP = new OJ.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(PP, "silent"), PP.leave(!1))
        }));
        PP.onStateChange((() => {
          RP.heard()
        }));
        const AP = JP => {
          JP.persisted || PP.leave(!0)
        };
        window.addEventListener("pagehide", AP), PP.uH(((JP, RP) => {
          if (PP === this.attachedRoom && this.listener.isLive()) return (0, sP.f)(JP) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${JP}, reconnecting`), this.listener.onDropped(JP, RP), void this.onConnectionDropped(PP, String(JP))) : void this.listener.onRoomLeft(JP, RP)
        })), this.attachedRoom = PP, this.detachRoomListeners = () => {
          JP(), RP.dispose(), window.removeEventListener("pagehide", AP)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(PP) {
        PP !== this.suspended && (this.suspended = PP, (0, AP.setConnectionSuspended)(PP), (0, lP.d)().client.itemDropPrediction.setSuspended(PP))
      }
      detachRoom() {
        var PP;
        null === (PP = this.detachRoomListeners) || void 0 === PP || PP.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(PP, JP) {
        (0, XJ.reportClientError)("disconnect", "Left room", JP), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), AP.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(PP.reconnectionToken)
      }
      resumeOnRoom(PP) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), PP.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, MP.q)(), AP.offlineInputReplay.onConnectionReplaced(), this.msgHandler.IyP(PP), this.listener.onReconnected(PP), this.attachRoom(PP)
      }
    }
    var NJ = RP(3107),
      cJ = RP(3114),
      FJ = RP(1637),
      kJ = RP(1554),
      qJ = RP(6410),
      eJ = RP(5319),
      dJ = RP(1556),
      KJ = RP(41627),
      BJ = RP(43120),
      QJ = RP(11304),
      CJ = RP(43128),
      MJ = RP(1471),
      UJ = RP(8550),
      tJ = RP(39800),
      bJ = RP(2133),
      VJ = RP(4961),
      EJ = RP(1646),
      uJ = RP(1843);

    function PR(PP) {
      var JP, RP;
      if ("object" !== typeof PP || null === PP) return {
        errType: typeof PP
      };
      const AP = PP;
      return {
        errType: null !== (JP = null === (RP = PP.constructor) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : "",
        errName: "string" === typeof AP.name ? AP.name : "",
        eventType: "string" === typeof AP.type ? AP.type : "",
        errStack: "string" === typeof AP.stack ? AP.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function JR(PP) {
      if ("undefined" !== typeof ProgressEvent && PP instanceof ProgressEvent) return !0;
      if (!(PP instanceof Error)) return !1;
      const JP = PP.code;
      return "ServerError" === PP.name && void 0 === JP || "AbortError" === PP.name || "seat reservation expired." === PP.message || "early_leave" === PP.message
    }(0, zP.p)((PP => {
      (0, XJ.reportClientError)("wasm_net", PP)
    }));
    let RR = !0;

    function AR() {
      RR = !1
    }
    class fR {
      constructor(PP) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.mj = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = PP.gameNameWithVariation, this.lobbyName = PP.lobbyName, this.colyClient = PP.colyClient, this.userContext = PP.userContext
      }
      async connectToServer(PP, JP, RP) {
        LP.b.reset(), PP.bp = {
          [PP.gM]: {}
        }, PP.uC = void 0, (0, MP.q)(), (0, lP.d)().removeAllEntityNames(), (0, lP.d)().setEntityName(PP.gM, this.userContext.getPlayerName()), (0, FJ.r)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, bJ.h)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const SP = performance.now();
        RP.aborted || (0, kJ.D)("wasm_core_ready", SP);
        const GP = (0, CJ.d)(this.userContext, (() => {
          const {
            roomName: AP,
            joinOptions: fP
          } = (0, ZP.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, JP, (PP => eJ.c.isUsingCustomGameTexturePack(PP)));
          return fP.joinAdHold = this.joinAdHold, fP.renderBackend = (0, VJ.e)(PP.og), (0, EJ.n)((() => (0, VJ.e)(PP.og))), (0, BJ.d)((() => this.colyClient.joinOrCreateUntil(RP, AP, fP)), RP)
        }));
        return xP.m.lg("loadingScreenState", "loadingPage:joiningLobby"), await GP.then((JP => {
          if (this.joinedAt = performance.now(), (0, kJ.D)("wasm_joined", this.joinedAt), this.mj = PP, this.joinAdHold) {
            const PP = (0, bJ.p)((() => {
              JP.send(fP.h), (0, kJ.v)(), xJ.c.markJoinAdEnded()
            }));
            JP.uH(PP), (0, AP.onGameResetOnce)(PP)
          }
          const RP = new pP(JP);
          this.connectionResume = new oJ((PP => this.colyClient.reconnect(PP)), (JP => {
            PP.mq(JP)
          }), RP, {
            isLive: () => (0, lP.d)().client.getMsgHandler() === RP,
            onDropped: (PP, JP) => {
              (0, cJ.g)(PP) || this.logUnrecognisedConnectionLoss(PP, void 0, {
                site: "drop",
                closeReason: null !== JP && void 0 !== JP ? JP : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (PP, JP) => {
              this.onRoomLeft(PP, JP)
            },
            onReconnected: PP => {
              this.incomingMsgInitialisor.IyP(PP), this.checkSendPath = (0, KJ.e)(RP, PP, zP.t)
            },
            onGaveUp: (PP, JP) => {
              this.onResumeGaveUp(PP, JP)
            }
          }), this.connectionResume.attachRoom(JP), (0, AP.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const sP = RP.send,
            SP = RP.Up,
            GP = RP.fSP.send,
            wP = RP.fSP.Up,
            IP = RP.lyP;
          this.checkSendPath = (0, KJ.e)(RP, JP, zP.t);
          const gP = setInterval((() => {
            sP === RP.send && SP === RP.Up && GP === RP.fSP.send && wP === RP.fSP.Up && IP === RP.lyP || AR(), this.checkSendPath()
          }), 1e4);
          return (0, AP.onGameResetOnce)((() => {
            clearInterval(gP)
          })), {
            success: !0,
            successDetails: RP
          }
        })).catch((JP => {
          if (RP.aborted && JP === (0, MJ.f)(RP)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (JP instanceof UJ.e) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: JP.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, tJ.d)(JP, JP.leg)
            }
          };
          PP.Fz(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${JP.code}\n`, JP);
          const AP = JP.code;
          return AP !== sP.b.serverUpdating.code || (0, FJ.l)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(AP, JP.message, {
                site: "join",
                sinceJoinStart: (0, cJ.d)(performance.now() - SP),
                ...PR(JP)
              }, JR(JP)),
              rematch: (0, BJ.b)(JP),
              gameRefused: (0, QJ.b)(JP),
              joinFailure: (0, tJ.d)(JP, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: sP.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(PP, JP, RP) {
        xP.m.lg("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new WJ(this.gameNameWithVariation, JP.fSP, PP, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const fP = JP.yyP();
        this.incomingMsgInitialisor.setupOnMessageListeners(fP, RP), (0, AP.onConnectionToServerReady)(fP, JP), this.joinAdHold && xJ.c.markAdmissionAwaited(), fP.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(PP, JP) {
        (0, dJ.kz)(new Error("Reconnect failed"), {
          ...(0, NJ.p)(JP),
          game: this.gameNameWithVariation
        }), (0, XJ.reportClientError)("disconnect", "Reconnect failed", JP.reason), (0, lP.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !PP,
          canPlayAgain: PP,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, zJ.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, cJ.d)(performance.now() - this.joinedAt)
      }
      onRoomLeft(PP, JP) {
        var RP;
        if (PP === sP.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${PP}`), PP === sP.b.serverUpdating.code && !(0, FJ.l)()) return (0, XJ.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, lP.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.mj.Fz(`Kicked from server with code ${PP}`, new Error);
        const AP = Object.keys(sP.b).find((JP => sP.b[JP].code === PP));
        (0, XJ.reportClientError)("disconnect", "Left room", null !== AP && void 0 !== AP ? AP : String(PP)), uJ.e.leftGame(this.gameNameWithVariation, PP);
        const fP = this.onConnectionToServerLost(PP, void 0, {
          site: "leave",
          closeReason: null !== JP && void 0 !== JP ? JP : "",
          sinceJoined: this.sinceJoined()
        });
        (0, lP.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${fP.reason}`,
          canReconnect: fP.canReconnect,
          requiresRefresh: fP.requiresRefresh,
          automaticallyReconnect: null !== (RP = fP.automaticallyReconnect) && void 0 !== RP && RP,
          leaveCode: PP
        }), (0, zJ.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, qJ.v)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, zJ.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(PP, JP, RP) {
        var AP;
        let fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (AP = JP) && void 0 !== AP && AP.endsWith(sP.j) && (this.userContext.invalidateTrafficCode(), JP = JP.replace(sP.j, "")), PP === sP.b.outdatedVersion.code) return console.error("Outdated client with version ", SP.c, ", refreshing page"), (0, HP.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (PP === sP.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, HP.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const SP in sP.b) {
          const {
            code: RP,
            text: AP,
            canReconnect: fP
          } = sP.b[SP];
          if (RP === PP) {
            console.log("matched known error", PP, "leaving game");
            return {
              reason: "" !== AP ? AP : JP || `Code: ${PP}`,
              requiresRefresh: !1,
              canReconnect: fP,
              automaticallyReconnect: (0, NJ.n)(RP)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, cJ.f)(PP) || fP ? console.warn("Connection lost", PP, JP) : this.logUnrecognisedConnectionLoss(PP, JP, RP), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${PP}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: fP ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(PP, JP, RP) {
        (0, dJ.kz)(new Error("Unrecognised connection loss"), {
          code: String(PP),
          cause: null !== JP && void 0 !== JP ? JP : "",
          ...RP,
          game: this.gameNameWithVariation,
          ...(0, cJ.k)()
        })
      }
    }
  },
  43042: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => MR,
      g: () => uR
    });
    var AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, CP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ, DJ, TJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ = RP(23),
      uJ = RP(41031),
      PR = RP(43052),
      JR = RP(43054),
      RR = RP(11543),
      AR = RP(762),
      fR = RP(759),
      sR = RP(40074);
    let SR = (AP = (0, RR.type)("number"), fP = (0, RR.type)("number"), sP = (0, RR.type)("number"), SP = (0, RR.type)("number"), GP = (0, RR.type)("number"), lP = (0, RR.type)("number"), wP = (0, RR.type)("string"), IP = class extends RR.Schema {
        constructor() {
          super(...arguments), (0, PR.c)(this, "id", gP, this), (0, PR.c)(this, "amount", jP, this), (0, PR.c)(this, "x", vP, this), (0, PR.c)(this, "y", yP, this), (0, PR.c)(this, "z", zP, this), (0, PR.c)(this, "size", pP, this), (0, PR.c)(this, "attributes", xP, this)
        }
      }, gP = (0, JR.e)(IP.prototype, "id", [AP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), jP = (0, JR.e)(IP.prototype, "amount", [fP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vP = (0, JR.e)(IP.prototype, "x", [sP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yP = (0, JR.e)(IP.prototype, "y", [SP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zP = (0, JR.e)(IP.prototype, "z", [GP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), pP = (0, JR.e)(IP.prototype, "size", [lP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), xP = (0, JR.e)(IP.prototype, "attributes", [wP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), IP),
      GR = (LP = (0, RR.type)("string"), HP = (0, RR.type)("string"), ZP = class extends RR.Schema {
        constructor() {
          super(...arguments), (0, PR.c)(this, "itemName", nP, this), (0, PR.c)(this, "enchantmentTier", DP, this)
        }
      }, nP = (0, JR.e)(ZP.prototype, "itemName", [LP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), DP = (0, JR.e)(ZP.prototype, "enchantmentTier", [HP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ZP),
      lR = (TP = (0, RR.type)("string"), hP = (0, RR.type)("string"), aP = (0, RR.type)("number"), YP = (0, RR.type)("number"), iP = (0, RR.type)("number"), WP = (0, RR.type)("float32"), mP = (0, RR.type)("float32"), OP = (0, RR.type)("float32"), rP = (0, RR.type)("string"), XP = (0, RR.type)(["number"]), oP = (0, RR.type)("boolean"), NP = class extends RR.Schema {
        constructor() {
          super(...arguments), (0, PR.c)(this, "type", cP, this), (0, PR.c)(this, "name", FP, this), (0, PR.c)(this, "x", kP, this), (0, PR.c)(this, "y", qP, this), (0, PR.c)(this, "z", eP, this), (0, PR.c)(this, "xRotation", dP, this), (0, PR.c)(this, "yRotation", KP, this), (0, PR.c)(this, "zRotation", BP, this), (0, PR.c)(this, "followingEId", QP, this), (0, PR.c)(this, "followingOffset", CP, this), (0, PR.c)(this, "shouldMatchFollowingEntityRotation", MP, this)
        }
      }, cP = (0, JR.e)(NP.prototype, "type", [TP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), FP = (0, JR.e)(NP.prototype, "name", [hP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), kP = (0, JR.e)(NP.prototype, "x", [aP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qP = (0, JR.e)(NP.prototype, "y", [YP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), eP = (0, JR.e)(NP.prototype, "z", [iP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), dP = (0, JR.e)(NP.prototype, "xRotation", [WP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), KP = (0, JR.e)(NP.prototype, "yRotation", [mP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BP = (0, JR.e)(NP.prototype, "zRotation", [OP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), QP = (0, JR.e)(NP.prototype, "followingEId", [rP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), CP = (0, JR.e)(NP.prototype, "followingOffset", [XP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new RR.ArraySchema(0, 0, 0)
        }
      }), MP = (0, JR.e)(NP.prototype, "shouldMatchFollowingEntityRotation", [oP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), NP),
      wR = (UP = (0, RR.type)("float32"), tP = (0, RR.type)("float32"), bP = (0, RR.type)("boolean"), VP = (0, RR.type)("boolean"), EP = (0, RR.type)("float32"), uP = (0, RR.type)("boolean"), PJ = (0, RR.type)("string"), JJ = (0, RR.type)("string"), RJ = (0, RR.type)("string"), AJ = (0, RR.type)("string"), fJ = (0, RR.type)(["number"]), sJ = (0, RR.type)("number"), SJ = (0, RR.type)({
        map: GR
      }), GJ = class extends lR {
        constructor() {
          super(...arguments), (0, PR.c)(this, "scale", lJ, this), (0, PR.c)(this, "speed", wJ, this), (0, PR.c)(this, "jumping", IJ, this), (0, PR.c)(this, "crouching", gJ, this), (0, PR.c)(this, "cameraPitch", jJ, this), (0, PR.c)(this, "armSwinging", vJ, this), (0, PR.c)(this, "heldItemName", yJ, this), (0, PR.c)(this, "heldItemEnchantmentTier", zJ, this), (0, PR.c)(this, "pose", pJ, this), (0, PR.c)(this, "ridingVehicleEId", xJ, this), (0, PR.c)(this, "meshOffset", LJ, this), (0, PR.c)(this, "baseRenderHeading", HJ, this), (0, PR.c)(this, "armour", ZJ, this)
        }
      }, lJ = (0, JR.e)(GJ.prototype, "scale", [UP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), wJ = (0, JR.e)(GJ.prototype, "speed", [tP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), IJ = (0, JR.e)(GJ.prototype, "jumping", [bP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), gJ = (0, JR.e)(GJ.prototype, "crouching", [VP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), jJ = (0, JR.e)(GJ.prototype, "cameraPitch", [EP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vJ = (0, JR.e)(GJ.prototype, "armSwinging", [uP], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), yJ = (0, JR.e)(GJ.prototype, "heldItemName", [PJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), zJ = (0, JR.e)(GJ.prototype, "heldItemEnchantmentTier", [JJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), pJ = (0, JR.e)(GJ.prototype, "pose", [RJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), xJ = (0, JR.e)(GJ.prototype, "ridingVehicleEId", [AJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), LJ = (0, JR.e)(GJ.prototype, "meshOffset", [fJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new RR.ArraySchema(0, 0, 0)
        }
      }), HJ = (0, JR.e)(GJ.prototype, "baseRenderHeading", [sJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ZJ = (0, JR.e)(GJ.prototype, "armour", [SJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new RR.MapSchema
        }
      }), GJ),
      IR = (nJ = (0, RR.type)("string"), DJ = (0, RR.type)("string"), TJ = (0, RR.type)("string"), hJ = (0, RR.type)("uint8"), aJ = class extends wR {
        constructor() {
          super(...arguments), (0, PR.c)(this, "variation", YJ, this), (0, PR.c)(this, "ownerDbId", iJ, this), (0, PR.c)(this, "metaInfo", WJ, this), (0, PR.c)(this, "aiState", mJ, this)
        }
      }, YJ = (0, JR.e)(aJ.prototype, "variation", [nJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), iJ = (0, JR.e)(aJ.prototype, "ownerDbId", [DJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), WJ = (0, JR.e)(aJ.prototype, "metaInfo", [TJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), mJ = (0, JR.e)(aJ.prototype, "aiState", [hJ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), aJ);
    OJ = (0, RR.type)("string"), rJ = (0, RR.type)("string"), XJ = (0, RR.type)("string"), oJ = (0, RR.type)("string"), NJ = class extends lR {
      constructor() {
        super(...arguments), (0, PR.c)(this, "meshKind", cJ, this), (0, PR.c)(this, "meshOpts", FJ, this), (0, PR.c)(this, "pose", kJ, this), (0, PR.c)(this, "leaderboardTop", qJ, this)
      }
    }, cJ = (0, JR.e)(NJ.prototype, "meshKind", [OJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), FJ = (0, JR.e)(NJ.prototype, "meshOpts", [rJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), kJ = (0, JR.e)(NJ.prototype, "pose", [XJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), qJ = (0, JR.e)(NJ.prototype, "leaderboardTop", [oJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function gR(PP) {
      return Object.keys(RR.Metadata.getFields(PP))
    }
    const jR = gR(IR);
    for (const PA of AR.r)
      if (!jR.includes(PA)) throw new Error(`Mob Schema is missing a networked property: "${PA}"`);
    const vR = gR((eJ = (0, RR.type)("string"), dJ = (0, RR.type)("float32"), KJ = (0, RR.type)("float32"), BJ = (0, RR.type)("float32"), QJ = (0, RR.type)("float32"), CJ = class extends lR {
      constructor() {
        super(...arguments), (0, PR.c)(this, "soundName", MJ, this), (0, PR.c)(this, "volume", UJ, this), (0, PR.c)(this, "refDistance", tJ, this), (0, PR.c)(this, "maxHearDist", bJ, this), (0, PR.c)(this, "rate", VJ, this)
      }
    }, MJ = (0, JR.e)(CJ.prototype, "soundName", [eJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), UJ = (0, JR.e)(CJ.prototype, "volume", [dJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), tJ = (0, JR.e)(CJ.prototype, "refDistance", [KJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return sR.f
      }
    }), bJ = (0, JR.e)(CJ.prototype, "maxHearDist", [BJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return sR.b
      }
    }), VJ = (0, JR.e)(CJ.prototype, "rate", [QJ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), CJ));
    for (const PA of fR.e)
      if (!vR.includes(PA)) throw new Error(`AudioEntity Schema is missing a replicated property: "${PA}"`);
    var yR = RP(42369),
      zR = RP(795),
      pR = RP(766),
      xR = RP(42150),
      LR = RP(3587),
      HR = RP(457),
      ZR = RP(41084),
      nR = RP(42042),
      DR = RP(2951),
      TR = RP(41059),
      hR = RP(42393),
      aR = RP(41503),
      YR = RP(467),
      iR = RP.n(YR),
      WR = RP(41878),
      mR = RP(40957),
      OR = RP(42018),
      rR = RP(42057);
    class XR {
      constructor(PP, JP) {
        this.bloxd = PP, this.eId = JP, this.mj = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.Yy = !1, this.mj = PP.mj
      }
      initClient(PP) {
        var JP, RP, AP;
        this.colyseusEntity = PP, this.meshKind = PP.meshKind, this.meshOpts = PP.meshOpts, this.leaderboardTop = PP.leaderboardTop, this.mj.pY.add([PP.x, PP.y, PP.z], 1, 1, null, null, !1, !1, this.eId), this.mj.pY.oV(this.eId, "smoothToServerPos");
        const fP = "Person" === this.meshKind;
        this.mj.pY.oV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...fP ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: fP ? [{
            nodeName: "HeadMesh",
            softTolerance: hR.h,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = EJ.m.subscribe(`otherEntitySettings|${this.eId}|canSee`, (PP => {
          this.updateHidingMeshMgr()
        }));
        const sP = () => {
          const PP = this.mj.pY.tfP(this.eId);
          if (!PP) return;
          const JP = (0, aR.i)(this.eId);
          if ("number" === typeof PP.WU) {
            var RP, AP, fP, sP;
            const SP = null === (RP = (0, DR.j)("head", null === (fP = this.getSpec()) || void 0 === fP || null === (sP = fP.opts.textures) || void 0 === sP ? void 0 : sP.head)) || void 0 === RP || null === (AP = RP.personModel) || void 0 === AP ? void 0 : AP.fullBody;
            return this.mj.og.aU.setPickable(PP.WU, JP && !SP), void(0, mR.updatePersonAttachmentPickability)(this.mj, this.eId, JP)
          }
          const SP = PP.mesh;
          if (SP)
            for (const GP of [SP, ...SP.getChildMeshes(!1)]) "sp" in GP && !GP.name.startsWith("Cape|") && (GP.sp = JP)
        };
        this.canAttackSub = EJ.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, sP), this.interactableSub = EJ.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, sP), this.overlayColourSub = EJ.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (PP => {
          this.updateOverlayColour(PP)
        })), this.opacitySub = EJ.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (PP => {
          this.updateOpacity(PP)
        })), this.zIndexSub = EJ.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (PP => {
          this.updateZIndex(PP)
        }));
        const SP = this.mj.bp[this.mj.gM][this.eId];
        this.updateOverlayColour(null !== (JP = null === SP || void 0 === SP ? void 0 : SP.overlayColour) && void 0 !== JP ? JP : null), this.updateOpacity(null !== (RP = null === SP || void 0 === SP ? void 0 : SP.opacity) && void 0 !== RP ? RP : 1), this.updateZIndex(null !== (AP = null === SP || void 0 === SP ? void 0 : SP.zIndex) && void 0 !== AP ? AP : 0), this.multilineTextBoxSub = (0, TR.r)(this.mj, this.eId)
      }
      onChangeClient(PP, JP) {
        if ("xRotation" === PP || "yRotation" === PP || "zRotation" === PP)(0, TR.t)(this.mj, this.eId, PP, JP);
        else if ("pose" === PP) {
          const PP = this.mj.pY.JsP(this.eId);
          PP && (PP.pose = JP || "standing")
        } else "meshKind" === PP || "meshOpts" === PP ? (this[PP] = JP, this.queueMeshRebuild()) : "name" === PP && "" !== JP ? this.updateHidingMeshMgr() : "leaderboardTop" === PP && (this.leaderboardTop = JP, EJ.m.lg(`leaderboardTop|${this.eId}`, JP))
      }
      disposeClient() {
        this.Yy = !0, this.mj.pY.deleteEntity(this.eId), EJ.m.unsubscribe(this.canSeeSub), EJ.m.unsubscribe(this.canAttackSub), EJ.m.unsubscribe(this.interactableSub), EJ.m.unsubscribe(this.overlayColourSub), EJ.m.unsubscribe(this.opacitySub), EJ.m.unsubscribe(this.zIndexSub), EJ.m.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var PP, JP;
        return {
          canSee: null !== (PP = null === (JP = this.mj.bp[this.mj.gM][this.eId]) || void 0 === JP ? void 0 : JP.canSee) && void 0 !== PP && PP,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var PP, JP, RP;
        const {
          mj: AP
        } = this, {
          pY: fP
        } = AP, sP = this.getCurrentHidingMeshMgrState();
        if ((0, HR.Fe)(this.previousHidingMeshManagerState, sP)) return;
        if (this.previousHidingMeshManagerState = sP, fP.cV(this.eId, "hidingMeshManager"), null === (PP = AP.bp[AP.gM][this.eId]) || void 0 === PP || !PP.canSee) return;
        const SP = this.getSpec();
        if (!SP) return;
        const {
          type: GP,
          opts: lP
        } = SP;
        "Person" === GP && (lP.textures = (0, DR.t)(lP.textures)), lP.eId = this.eId, fP.oV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var PP, JP, RP;
            "Leaderboard" === GP && (lP.leaderboardTop = this.leaderboardTop);
            const sP = this.bloxd.client.meshCreator.getEntityMesh(GP, lP, (PP => {
              var JP, RP;
              if ("number" === typeof PP) {
                var fP, sP, SP;
                const JP = AP.og.aU;
                JP.setEntityId(PP, this.eId);
                const RP = "Person" === GP && (null === (fP = (0, DR.j)("head", null === (SP = lP.textures) || void 0 === SP ? void 0 : SP.head)) || void 0 === fP || null === (sP = fP.personModel) || void 0 === sP ? void 0 : sP.fullBody);
                return void JP.setPickable(PP, (0, aR.i)(this.eId) && !RP)
              }
              const wP = PP;
              for (const GP of [wP, ...wP.getChildMeshes(!1)]) void 0 === GP.sp || GP.name.startsWith("Cape|") || (GP.sp = (0, aR.i)(this.eId), GP.metadata ??= new AP.og.Sp, GP.metadata.eId = this.eId);
              this.updateOpacity(null !== (JP = null === (RP = AP.bp[AP.gM][this.eId]) || void 0 === RP ? void 0 : RP.opacity) && void 0 !== JP ? JP : 1)
            }));
            if (!sP) return;
            const {
              WU: SP,
              mesh: wP,
              meshOffset: IP,
              nameYOffset: gP,
              modelLoaded: jP
            } = sP;
            null === jP || void 0 === jP || jP.then((() => {
              var PP;
              (null === (PP = fP.tfP(this.eId)) || void 0 === PP ? void 0 : PP.mesh) === wP && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const vP = null === SP ? null : AP.og.aU.hSP(SP, 0);
            if (fP.oV(this.eId, fP.names.mesh, {
                WU: SP,
                ISP: vP,
                mesh: wP,
                TgP: !1,
                hgP: "Leaderboard" !== GP,
                offset: IP.slice(),
                DgP: "ParticleEmitter" === GP && lP.followTargetMeshOffset ? PP => {
                  var JP;
                  iR().copy(PP, IP);
                  const RP = null === (JP = fP.qsP(this.eId)) || void 0 === JP ? void 0 : JP.Hy,
                    AP = void 0 === RP ? null : fP.JsP(RP);
                  if (AP) {
                    var sP, SP;
                    const JP = this.bloxd.getEntityHeading(null !== (sP = AP.ridingVehicleEId) && void 0 !== sP ? sP : RP, !0),
                      fP = Math.sin(JP),
                      GP = Math.cos(JP);
                    PP[0] += AP.meshOffset[0] * GP + AP.meshOffset[2] * fP, PP[1] += AP.meshOffset[1], PP[2] += AP.meshOffset[2] * GP - AP.meshOffset[0] * fP;
                    const lP = null !== (SP = AP.ridingVehicleEId) && void 0 !== SP ? SP : null;
                    null !== lP && (0, rR.e)(this.mj, lP, PP)
                  }
                } : null
              }), "Person" === GP) {
              var yP, zP, pP, xP;
              fP.oV(this.eId, fP.names.meshAttachments, {
                personFullBody: null !== (yP = null === (zP = (0, DR.j)("head", null === (xP = lP.textures) || void 0 === xP ? void 0 : xP.head)) || void 0 === zP || null === (pP = zP.personModel) || void 0 === pP ? void 0 : pP.fullBody) && void 0 !== yP && yP
              });
              for (const PP of zR.p) {
                var LP, HP, ZP;
                const JP = null === (LP = lP.textures) || void 0 === LP ? void 0 : LP[PP];
                JP && null !== (HP = (0, DR.j)(PP, JP)) && void 0 !== HP && null !== (ZP = HP.attachments) && void 0 !== ZP && ZP.length && nR.c.Player.meshApi.updatePlayerCosmetic(this.eId, SP, PP, JP)
              }
              fP.oV(this.eId, fP.names.moveState), fP.oV(this.eId, "updateWalkingState", {
                WU: SP,
                ISP: vP,
                walkingLegSwingDuration: hR.o
              }), fP.oV(this.eId, "humanoidMesh", {
                WU: SP,
                ISP: vP,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), fP.oV(this.eId, "animator", {
                WU: SP,
                ISP: vP,
                modelLifeformType: "Player"
              }), OR.f.hasAnimation("Person") && fP.oV(this.eId, "rigAnimation", {
                target: "Person",
                WU: SP
              }), fP.JsP(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === GP && null !== SP) {
              fP.oV(this.eId, "animator", {
                WU: SP,
                ISP: vP,
                modelLifeformType: null
              });
              const PP = (0, xR.s)(lP.blockName);
              null !== PP && fP.oV(this.eId, "rigAnimation", {
                target: PP,
                WU: SP
              })
            }
            fP.tgP(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: gP
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === lP.autoRotate && (fP.cV(this.eId, "meshRotation"), fP.oV(this.eId, "autoRotate"));
            const {
              lineToEId: nP
            } = lP;
            (0, pR.J)(nP) || fP.oV(this.eId, "lineToEntity", {
              lineToEId: nP
            });
            const DP = AP.bp[AP.gM][this.eId];
            this.updateOverlayColour(null !== (PP = null === DP || void 0 === DP ? void 0 : DP.overlayColour) && void 0 !== PP ? PP : null), this.updateOpacity(null !== (JP = null === DP || void 0 === DP ? void 0 : DP.opacity) && void 0 !== JP ? JP : 1), this.updateZIndex(null !== (RP = null === DP || void 0 === DP ? void 0 : DP.zIndex) && void 0 !== RP ? RP : 0)
          },
          removeMeshComponent: () => {
            "Person" !== GP && "BloxdBlock" !== GP || fP.cV(this.eId, "rigAnimation"), fP.cV(this.eId, fP.names.mesh), fP.xfP(this.eId, fP.names.meshAttachments) && fP.cV(this.eId, fP.names.meshAttachments), fP.cV(this.eId, "entityName"), fP.cV(this.eId, "autoRotate"), fP.cV(this.eId, "lineToEntity"), "Person" === GP ? (fP.cV(this.eId, fP.names.moveState), fP.cV(this.eId, "updateWalkingState"), fP.cV(this.eId, "humanoidMesh"), fP.cV(this.eId, "animator")) : "BloxdBlock" === GP && fP.cV(this.eId, "animator")
          },
          hideDist: null !== (JP = lP.hideDist) && void 0 !== JP ? JP : 80,
          movingHideDist: null !== (RP = lP.hideDist) && void 0 !== RP ? RP : 120,
          displayOutsideLoadedChunk: lP.hideDist > 100,
          immediatelyUpdate: !0,
          IG: "BloxdBlock" === GP ? lP.blockName : GP
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.Yy || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, LR.j)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(PP) {
        var JP, RP;
        if ("Person" !== this.meshKind) return;
        let AP = new ZR.c(0, 0, 0, 0);
        if (null !== PP) {
          const JP = (0, HR._)(PP);
          AP = new ZR.c(JP[0] / 255, JP[1] / 255, JP[2] / 255, .5)
        }
        const fP = null !== (JP = null === (RP = this.mj.pY.tfP(this.eId)) || void 0 === RP ? void 0 : RP.WU) && void 0 !== JP ? JP : null;
        null !== fP && nR.c.Player.meshApi.updateMeshOverlayColour(fP, AP)
      }
      updateZIndex(PP) {
        var JP;
        if ("Person" !== this.meshKind) return;
        const RP = null === (JP = this.mj.pY.tfP(this.eId)) || void 0 === JP ? void 0 : JP.WU;
        "number" === typeof RP && this.mj.og.aU.setRenderingGroupId(RP, PP)
      }
      updateOpacity(PP) {
        const JP = this.mj.pY.tfP(this.eId);
        JP && ("number" !== typeof JP.WU ? JP.mesh && "ParticleEmitter" !== this.meshKind && (0, WR.g)(JP.mesh, PP) : nR.c.Player.meshApi.updateMeshOpacity(JP.WU, PP))
      }
    }
    var oR = RP(43050);
    class NR {
      constructor(PP, JP) {
        this.eId = JP, this.mj = void 0, this.schema = void 0, this.mj = PP.mj
      }
      initClient(PP) {
        this.schema = PP, this.mj.pY.add([PP.x, PP.y, PP.z], .1, .1, null, null, !1, !1, this.eId), this.mj.pY.oV(this.eId, "smoothToServerPos"), oR.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(PP) {
        fR.e.includes(PP) && oR.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        oR.e.remove(this.eId), this.mj.pY.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: PP,
          volume: JP,
          refDistance: RP,
          maxHearDist: AP,
          rate: fP
        } = this.schema;
        return {
          soundName: PP,
          volume: JP,
          refDistance: RP,
          maxHearDist: AP,
          rate: fP
        }
      }
    }
    var cR = RP(3007),
      FR = RP(40022),
      kR = RP(8524),
      qR = RP(41725),
      eR = RP(3016),
      dR = RP(42087),
      KR = RP(11499),
      BR = RP(42405),
      QR = RP(41678),
      CR = RP(2216);
    class MR {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.fSP = PP, this.mj = JP, this.setupBudgetMs = RP, this.now = AP, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.Yy = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.nH = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const PP of this.promotedSetups) {
            this.promotedSetups.delete(PP);
            const JP = this.queuedSetups.get(PP);
            JP && (this.queuedSetups.delete(PP), this.timedSetup(JP, PP))
          }
        }, this.createStateCallbacks = (0, KR.getStateCallbacks)(PP), this.roomStateCallbacks = this.createStateCallbacks(PP.state), this.roomState = PP.state, this.setupBudgetLeftMs = RP, this.lastRefillMs = AP()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.fSP.onStateChange(this.setUpPromoted), this.mj.on("beforeInputs", this.onFrame), this.mj.on("cg", this.nH)
      }
      setUpQueuedEntities(PP) {
        var JP;
        if ((null === (JP = (0, eR.d)().client.getMsgHandler()) || void 0 === JP ? void 0 : JP.fSP) !== this.fSP) return this.mj.off("beforeInputs", this.onFrame), this.mj.off("cg", this.nH), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (PP && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (iR().copy(UR, this.mj.pY.YH(this.mj.gM)); this.setupBudgetLeftMs > 0;) {
            const PP = this.nearestQueued(UR);
            if (null === PP) return;
            this.setUpIfQueued(PP), this.setUpPromoted()
          }
      }
      nearestQueued(PP) {
        let JP = null,
          RP = 1 / 0;
        return this.queuedSetups.forEach(((AP, fP) => {
          const sP = function(PP, JP) {
            return (JP.x - PP[0]) ** 2 + (JP.y - PP[1]) ** 2 + (JP.z - PP[2]) ** 2
          }(PP, AP);
          (null === JP || sP < RP) && (JP = fP, RP = sP)
        })), JP
      }
      setUpOrQueue(PP, JP) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(PP, JP) ? this.timedSetup(PP, JP) : this.queuedSetups.set(JP, PP)
      }
      mustSetUpNow(PP, JP) {
        const RP = this.mj.uC;
        if (JP === RP) return !0;
        const AP = this.roomState.entities.get(RP);
        return !(!AP || AP.ridingVehicleEId !== JP && AP.followingEId !== JP) || (tR(PP.type) === yR.c || (0, eR.d)().getFollowingEntities(JP).length > 0)
      }
      setUpIfQueued(PP) {
        const JP = this.queuedSetups.get(PP);
        JP && (this.queuedSetups.delete(PP), this.timedSetup(JP, PP))
      }
      promoteIfQueued(PP) {
        null !== PP && this.queuedSetups.has(PP) && this.promotedSetups.add(PP)
      }
      timedSetup(PP, JP) {
        const RP = this.now();
        this.setupEntity(PP, JP), this.setupBudgetLeftMs -= this.now() - RP
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.RY(((PP, JP) => {
          this.mj.uC ? this.setUpOrQueue(PP, JP) : this.deferEntitySetupUntilInitInfo(PP, JP)
        })), this.roomStateCallbacks.entities.WK(((PP, JP) => {
          const RP = this.deferredSetups.get(JP);
          RP && (EJ.m.unsubscribe(RP), this.deferredSetups.delete(JP)), this.queuedSetups.delete(JP), this.detach(JP), (0, eR.d)().client.disposeEntity(JP)
        }))
      }
      deferEntitySetupUntilInitInfo(PP, JP) {
        const RP = EJ.m.YL("initInfoReceived", (() => {
          this.deferredSetups.delete(JP), this.setUpOrQueue(PP, JP)
        }));
        this.deferredSetups.set(JP, RP), (0, cR.onGameResetOnce)((() => {
          this.deferredSetups.get(JP) === RP && (EJ.m.unsubscribe(RP), this.deferredSetups.delete(JP)), (0, eR.d)().updatePositionAndPhysics(this.mj.gM, {
            type: kR.s.DEFAULT,
            tier: null
          }, !0), (0, eR.d)().takeHeldPlayerBodySize(this.mj.gM);
          const PP = this.mj.pY.NfP(this.mj.gM);
          PP && (PP.movementType = kR.o.NORMAL)
        }))
      }
      setupEntity(PP, JP) {
        const RP = JP === this.mj.uC;
        if (RP)(0, eR.d)().client.cPP(this.mj.gM, null, null);
        else {
          const {
            type: RP
          } = PP, AP = tR(RP);
          if (void 0 === AP) return void
          function(PP, JP) {
            const RP = String(PP);
            if (bR.has(RP)) return;
            bR.add(RP);
            const AP = RP.length > 80 ? `${RP.slice(0,80)}...` : RP,
              fP = `No client handler for entity type ${JSON.stringify(AP)}, so entity ${JP} is not set up`;
            console.warn(fP), (0, CR.reportClientError)("uncaught", fP, "unknown_entity_type")
          }(RP, JP);
          (0, eR.d)().client.cPP(JP, PP, new AP((0, eR.d)(), JP, RP))
        }
        const AP = this.createStateCallbacks(PP);
        if (RP) return this.setupMapSchemaCallbacks(JP, PP, AP, "armour"), this.setupScalarField(JP, PP, AP, "scale"), this.setupScalarField(JP, PP, AP, "ridingVehicleEId"), this.setupScalarField(JP, PP, AP, "followingEId"), this.setupScalarField(JP, PP, AP, "followingOffset"), void this.setupScalarField(JP, PP, AP, "shouldMatchFollowingEntityRotation");
        for (const fP of gR(PP.constructor)) PP[fP] instanceof RR.MapSchema ? this.setupMapSchemaCallbacks(JP, PP, AP, fP) : this.setupScalarField(JP, PP, AP, fP)
      }
      setupMapSchemaCallbacks(PP, JP, RP, AP) {
        const fP = RP[AP],
          sP = new Map;
        fP.RY(((RP, fP) => {
          if (this.onEntityFieldChange(PP, JP, AP, {
              key: fP,
              value: RP
            }), !(RP instanceof RR.Schema)) return;
          const SP = this.createStateCallbacks(RP),
            GP = [];
          for (const sP of gR(RP.constructor)) GP.push(this.listenForFutureChanges(SP, sP, (() => {
            this.onEntityFieldChange(PP, JP, AP, {
              key: fP,
              value: RP
            })
          })));
          sP.set(fP, (() => {
            for (const PP of GP) PP()
          }))
        })), fP.WK(((RP, fP) => {
          var SP;
          null === (SP = sP.get(fP)) || void 0 === SP || SP(), sP.delete(fP), this.onEntityFieldChange(PP, JP, AP, {
            key: fP,
            value: null
          })
        })), this.addDetacher(PP, (() => {
          for (const PP of sP.values()) PP();
          sP.clear()
        }))
      }
      setupScalarField(PP, JP, RP, AP) {
        this.onEntityFieldChange(PP, JP, AP, JP[AP]);
        const fP = this.listenForFutureChanges(RP, AP, (RP => {
          this.onEntityFieldChange(PP, JP, AP, RP)
        }));
        this.addDetacher(PP, fP)
      }
      addDetacher(PP, JP) {
        let RP = this.detachers.get(PP);
        RP || (RP = [], this.detachers.set(PP, RP)), RP.push(JP)
      }
      detach(PP) {
        for (const RP of null !== (JP = this.detachers.get(PP)) && void 0 !== JP ? JP : []) {
          var JP;
          RP()
        }
        this.detachers.delete(PP)
      }
      listenForFutureChanges(PP, JP, RP) {
        return PP.listen(JP, RP, !1)
      }
      onEntityFieldChange(PP, JP, RP, AP) {
        switch (RP) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(AP);
            const JP = this.mj.pY.JsP((0, FR.b)(PP));
            JP && (JP.ridingVehicleEId = AP);
            break
          }
          case "armour":
            this.handleArmourChange(PP, AP);
            break;
          case "followingEId":
            this.promoteIfQueued(AP), this.handleFollowingEIdChange(PP, JP, AP);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(PP, RP, AP);
            break;
          case "scale":
            this.handleScaleChange(PP, AP);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(PP, AP);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(PP, AP);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(PP, AP);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(PP, RP, AP)
        }(0, eR.d)().client.updateEntityField(PP, RP, AP)
      }
      handleArmourChange(PP, JP) {
        var RP, AP;
        const {
          key: fP,
          value: sP
        } = JP;
        (0, nR.v)(PP, fP, null !== (RP = null === sP || void 0 === sP ? void 0 : sP.itemName) && void 0 !== RP ? RP : null, null !== (AP = null === sP || void 0 === sP ? void 0 : sP.enchantmentTier) && void 0 !== AP ? AP : null)
      }
      handleFollowingEIdChange(PP, JP, RP) {
        const AP = (0, FR.b)(PP),
          fP = AP === this.mj.gM;
        if (this.mj.pY.cV(AP, this.mj.pY.names.eT), RP) this.mj.pY.cV(AP, "smoothToServerPos"), this.mj.pY.oV(AP, this.mj.pY.names.eT, {
          Hy: (0, FR.b)(RP),
          offset: Array.from(JP.followingOffset),
          esP: JP.shouldMatchFollowingEntityRotation,
          QsP: !0,
          CsP: (PP, AP) => {
            if (iR().copy(PP, JP.followingOffset), JP.ridingVehicleEId === RP) {
              const JP = (0, FR.b)(RP),
                fP = (0, eR.d)().getEntityHeading(JP, AP);
              iR().gp(PP, PP, iR().ZERO, fP)
            }
          }
        });
        else if (!fP) {
          this.mj.pY.xfP(AP, "smoothToServerPos") || this.mj.pY.oV(AP, "smoothToServerPos");
          const PP = this.mj.pY.getState(AP, "smoothToServerPos"),
            JP = this.mj.pY.FPP(AP).position;
          (0, QR.setServerPosition)(PP, JP[0], JP[1], JP[2])
        }
      }
      handleRotationChange(PP, JP, RP) {
        const AP = "xRotation" === JP ? 0 : "yRotation" === JP ? 1 : 2;
        for (const fP of (0, eR.d)().getFollowingEntities(PP)) {
          const PP = this.mj.pY.getState(fP, "meshRotation"),
            JP = this.mj.pY.qsP(fP);
          PP && JP.esP && (PP.serverSetRotation[AP] = RP)
        }
      }
      handleScaleChange(PP, JP) {
        const RP = (0, FR.b)(PP);
        if (EJ.m.lg(`entityScale|${RP}`, JP), RP === this.mj.gM) {
          var AP;
          (0, eR.d)().removeFromEyeHeightCache(RP);
          const PP = this.mj.pY.NfP(this.mj.gM),
            JP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.physicsState) && void 0 !== AP ? AP : {
              type: kR.s.DEFAULT,
              tier: null
            };
          return void(0, eR.d)().updatePositionAndPhysics(this.mj.gM, JP, !1)
        }
        const fP = (0, eR.d)().getLifeformType(RP);
        if (null === fP) return;
        const {
          physicsBodyWidth: sP,
          physicsBodyHeight: SP
        } = (0, BR.d)(JP, fP);
        this.mj.pY.FsP(RP, sP, SP, sP)
      }
      handleBaseRenderHeadingChange(PP, JP) {
        const RP = this.mj.pY.getState(PP, "meshRotation");
        RP && (RP.baseRenderRotation[1] = JP);
        for (const AP of (0, eR.d)().getFollowingEntities(PP)) {
          const PP = this.mj.pY.getState(AP, "meshRotation"),
            RP = this.mj.pY.qsP(AP);
          PP && RP.esP && (PP.baseRenderRotation[1] = JP)
        }
      }
      handleFollowingOffsetChange(PP, JP) {
        const RP = this.mj.pY.qsP((0, FR.b)(PP));
        if (RP && RP.offset) {
          const PP = JP ? Array.from(JP) : iR().ZERO;
          RP.offset[0] = PP[0], RP.offset[1] = PP[1], RP.offset[2] = PP[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(PP, JP) {
        const RP = this.mj.pY.qsP((0, FR.b)(PP));
        RP && (RP.esP = null === JP || void 0 === JP || JP)
      }
      handlePositionChange(PP, JP, RP) {
        if (this.mj.pY.xfP(PP, "smoothToServerPos")) {
          const AP = this.mj.pY.getState(PP, "smoothToServerPos");
          (0, QR.setServerPositionAxis)(AP, VR[JP], RP)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.RY(((PP, JP) => {
          this.allItems[JP] = PP, (0, qR.j)(this.mj, JP, [PP.x, PP.y, PP.z], PP.id, {
            amount: PP.amount,
            attributes: JSON.parse(PP.attributes),
            AR: (0, uJ.d)(this.mj).cantPickUpItem(JP),
            size: PP.size,
            predictedAt: (0, eR.d)().client.itemDropPrediction.onServerItemAdded(JP)
          });
          const RP = this.createStateCallbacks(PP);
          for (const AP of gR(SR)) this.onItemFieldChange(JP, AP, PP[AP]), this.addDetacher(JP, this.listenForFutureChanges(RP, AP, (PP => {
            this.onItemFieldChange(JP, AP, PP)
          })))
        })), this.roomStateCallbacks.items.WK(((PP, JP) => {
          delete this.allItems[JP], this.detach(JP), (0, eR.d)().client.itemDropPrediction.onServerItemRemoved(JP), this.mj.pY.xfP(JP, this.mj.pY.names.itemState) && this.mj.pY.deleteEntity(JP), (0, uJ.d)(this.mj).disposeEntity(JP)
        }))
      }
      onItemFieldChange(PP, JP, RP) {
        if (JP in VR) {
          if (this.mj.pY.xfP(PP, "itemState")) {
            const AP = this.mj.pY.getState(PP, "smoothToServerPos");
            (0, QR.setServerPositionAxis)(AP, VR[JP], RP), (0, eR.d)().client.itemDropPrediction.onServerItemMoved(PP)
          }
          return
        }
        if (!this.mj.pY.xfP(PP, "itemState")) return;
        const AP = this.mj.pY.getState(PP, "itemState");
        "amount" === JP && RP !== AP.amount && (AP.creationTime = Date.now()), AP[JP] = "attributes" === JP ? JSON.parse(RP) : RP
      }
      dispose() {
        if (!this.Yy) {
          this.Yy = !0, this.mj.off("beforeInputs", this.onFrame), this.mj.off("cg", this.nH), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const PP of this.deferredSetups.values()) EJ.m.unsubscribe(PP);
          this.deferredSetups.clear(), this.mj.pY.cV(this.mj.gM, this.mj.pY.names.eT);
          for (const PP in this.allItems) this.mj.pY.deleteEntity(PP), delete this.allItems[PP];
          for (const PP of [...this.detachers.keys()]) this.detach(PP);
          (0, uJ.d)(this.mj).clear();
          for (const PP of (0, eR.d)().client.iterateEntityIds())(0, eR.d)().client.disposeEntity(PP)
        }
      }
    }
    const UR = [0, 0, 0];

    function tR(PP) {
      if ("string" !== typeof PP) return;
      const JP = PP.indexOf("|"),
        RP = -1 === JP ? PP : PP.slice(0, JP),
        AP = uR();
      return Object.hasOwn(AP, RP) ? AP[RP] : void 0
    }
    const bR = new Set;
    const VR = {
      x: 0,
      y: 1,
      z: 2
    };
    let ER = null;

    function uR() {
      return null !== ER || (ER = {
        ...Object.fromEntries(fR.f.map((PP => {
          const {
            IG: JP
          } = (0, dR.b)(PP);
          return [PP, JP]
        }))),
        Pebble: yR.c,
        Snowball: yR.c,
        "Snowball Launcher": yR.c,
        "Reinforced Pebble": yR.c,
        Bullet: yR.c,
        "Reinforced Ball": yR.c,
        Ball: yR.c,
        Mango: yR.c,
        "Moonstone Orb": yR.c,
        ...Object.fromEntries(AR.s.map((PP => [(0, HR.pc)(PP), yR.c]))),
        Arrow: yR.c,
        "Arrow of Speed": yR.c,
        "Arrow of Poison": yR.c,
        "Arrow of Slowness": yR.c,
        "Arrow of Weakness": yR.c,
        "Arrow of Knockback": yR.c,
        "Arrow of Strength": yR.c,
        "Arrow of Invisibility": yR.c,
        "Arrow of Jumping": yR.c,
        "Arrow of Defense": yR.c,
        "Arrow of Instant Healing": yR.c,
        "Arrow of Instant Damage": yR.c,
        "Arrow of Regeneration": yR.c,
        "Arrow of Haste": yR.c,
        "Arrow of Shield": yR.c,
        "Arrow of Double Jump": yR.c,
        "Arrow of Heat Resistance": yR.c,
        "Arrow of X-Ray Vision": yR.c,
        "Arrow of Mining Yield": yR.c,
        "Arrow of Brain Rot": yR.c,
        "Arrow of Milk": yR.c,
        Fireball: yR.c,
        "Bouncy Bomb": yR.c,
        RPG: yR.c,
        "Obby RPG": yR.c,
        "Super RPG": yR.c,
        "Grenade Launcher": yR.c,
        Iceball: yR.c,
        Coconut: yR.c,
        "Splash Speed Potion": yR.c,
        "Splash Defense Potion": yR.c,
        "Splash Strength Potion": yR.c,
        "Splash Invisibility Potion": yR.c,
        "Splash Jump Potion": yR.c,
        "Splash Knockback Potion": yR.c,
        "Splash Poison Potion": yR.c,
        "Splash Speed Potion II": yR.c,
        "Splash Defense Potion II": yR.c,
        "Splash Strength Potion II": yR.c,
        "Splash Jump Potion II": yR.c,
        "Splash Knockback Potion II": yR.c,
        "Splash Poison Potion II": yR.c,
        "Splash Slowness Potion": yR.c,
        "Splash Slowness Potion II": yR.c,
        "Splash Weakness Potion": yR.c,
        "Splash Weakness Potion II": yR.c,
        "Splash Milk Potion": yR.c,
        "Splash Instant Damage Potion": yR.c,
        "Splash Instant Damage Potion II": yR.c,
        "Splash Instant Healing Potion": yR.c,
        "Splash Instant Healing Potion II": yR.c,
        "Splash Regeneration Potion": yR.c,
        "Splash Regeneration Potion II": yR.c,
        "Splash Haste Potion": yR.c,
        "Splash Haste Potion II": yR.c,
        "Splash Shield Potion": yR.c,
        "Splash Shield Potion II": yR.c,
        "Splash Double Jump Potion": yR.c,
        "Splash Heat Resistance Potion": yR.c,
        "Splash X-Ray Vision Potion": yR.c,
        "Splash Mining Yield Potion": yR.c,
        "Splash Mining Yield Potion II": yR.c,
        "Splash Brain Rot Potion": yR.c,
        "Yellow Paintball Gun": yR.c,
        "White Paintball Gun": yR.c,
        "Red Paintball Gun": yR.c,
        "Purple Paintball Gun": yR.c,
        "Pink Paintball Gun": yR.c,
        "Orange Paintball Gun": yR.c,
        "Magenta Paintball Gun": yR.c,
        "Lime Paintball Gun": yR.c,
        "Light Gray Paintball Gun": yR.c,
        "Light Blue Paintball Gun": yR.c,
        "Green Paintball Gun": yR.c,
        "Gray Paintball Gun": yR.c,
        "Cyan Paintball Gun": yR.c,
        "Brown Paintball Gun": yR.c,
        "Blue Paintball Gun": yR.c,
        "Black Paintball Gun": yR.c,
        "Yellow Heavy Paintball Gun": yR.c,
        "White Heavy Paintball Gun": yR.c,
        "Red Heavy Paintball Gun": yR.c,
        "Purple Heavy Paintball Gun": yR.c,
        "Pink Heavy Paintball Gun": yR.c,
        "Orange Heavy Paintball Gun": yR.c,
        "Magenta Heavy Paintball Gun": yR.c,
        "Lime Heavy Paintball Gun": yR.c,
        "Light Gray Heavy Paintball Gun": yR.c,
        "Light Blue Heavy Paintball Gun": yR.c,
        "Green Heavy Paintball Gun": yR.c,
        "Gray Heavy Paintball Gun": yR.c,
        "Cyan Heavy Paintball Gun": yR.c,
        "Brown Heavy Paintball Gun": yR.c,
        "Blue Heavy Paintball Gun": yR.c,
        "Black Heavy Paintball Gun": yR.c,
        "Toxin Ball": yR.c,
        "Splash Aura XP Potion": yR.c,
        "Splash Aura XP Potion II": yR.c,
        "Arrow of Aura XP": yR.c,
        Firecracker: yR.c,
        "Rainbow Firecracker": yR.c,
        "White Firecracker": yR.c,
        "Orange Firecracker": yR.c,
        "Magenta Firecracker": yR.c,
        "Light Blue Firecracker": yR.c,
        "Yellow Firecracker": yR.c,
        "Lime Firecracker": yR.c,
        "Pink Firecracker": yR.c,
        "Gray Firecracker": yR.c,
        "Light Gray Firecracker": yR.c,
        "Cyan Firecracker": yR.c,
        "Purple Firecracker": yR.c,
        "Blue Firecracker": yR.c,
        "Brown Firecracker": yR.c,
        "Green Firecracker": yR.c,
        "Red Firecracker": yR.c,
        "Black Firecracker": yR.c,
        "Firecracker Pebble": yR.c,
        "Rainbow Firecracker Pebble": yR.c,
        "White Firecracker Pebble": yR.c,
        "Orange Firecracker Pebble": yR.c,
        "Magenta Firecracker Pebble": yR.c,
        "Light Blue Firecracker Pebble": yR.c,
        "Yellow Firecracker Pebble": yR.c,
        "Lime Firecracker Pebble": yR.c,
        "Pink Firecracker Pebble": yR.c,
        "Gray Firecracker Pebble": yR.c,
        "Light Gray Firecracker Pebble": yR.c,
        "Cyan Firecracker Pebble": yR.c,
        "Purple Firecracker Pebble": yR.c,
        "Blue Firecracker Pebble": yR.c,
        "Brown Firecracker Pebble": yR.c,
        "Green Firecracker Pebble": yR.c,
        "Red Firecracker Pebble": yR.c,
        "Black Firecracker Pebble": yR.c,
        "Blinding Pebble": yR.c,
        Poop: yR.c,
        "Wood Boomerang": yR.c,
        "Stone Boomerang": yR.c,
        "Iron Boomerang": yR.c,
        "Gold Boomerang": yR.c,
        "Diamond Boomerang": yR.c,
        "Amethite Boomerang": yR.c,
        "Magmasteel Boomerang": yR.c,
        "Rubellite Boomerang": yR.c,
        "Serpentite Boomerang": yR.c,
        "Moonstone Boomerang": yR.c,
        "67 Base Projectile": yR.c,
        "67 Boosted Projectile": yR.c,
        "Capitano Grenade": yR.c,
        "Scatter Pellet": yR.c,
        "Lucky Bomb": yR.c,
        "Unlucky Bomb": yR.c,
        "Swap Orb": yR.c,
        Mesh: XR,
        AudioEntity: NR
      }), ER
    }
  },
  43091: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP
    });
    var AP = RP(766),
      fP = RP(41654);
    const sP = 4e4;
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = PP, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(PP, JP, RP) {
        const sP = (0, AP.R)(PP),
          SP = (0, AP.R)(JP),
          GP = (0, AP.R)(RP),
          lP = this.now();
        if (sP !== this.lastChunkX || SP !== this.lastChunkY || GP !== this.lastChunkZ) {
          this.lastChunkX = sP, this.lastChunkY = SP, this.lastChunkZ = GP, this.lastChunkId = (0, fP.d)(sP, SP, GP), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, lP);
          for (const [PP, JP] of this.editedAt) {
            if (JP >= lP - 3e5) break;
            this.editedAt.delete(PP)
          }
        } else this.editedAt.set(this.lastChunkId, lP)
      }
      chunksEditedSince(PP) {
        const JP = [];
        for (const [RP, AP] of this.editedAt) AP >= PP && JP.push(RP);
        return JP
      }
    }
  },
  43137: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yJ,
      d: () => dJ,
      h: () => rJ,
      i: () => KJ
    });
    var AP = RP(3007),
      fP = RP(11114),
      sP = RP(40539),
      SP = RP(40545),
      GP = RP(1771),
      lP = RP(4e4),
      wP = RP(43050),
      IP = RP(43033),
      gP = RP(3127),
      jP = RP(41794),
      vP = RP(43143),
      yP = RP(795),
      zP = RP(445),
      pP = RP(23),
      xP = RP(2437),
      LP = RP(3910),
      HP = RP(36),
      ZP = RP(2378),
      nP = RP(2356),
      DP = RP(5224);
    class TP {
      constructor(PP) {
        this.storeForMs = PP, this.clicks = new DP.b
      }
      click() {
        this.clicks.enqueue(Date.now());
        const PP = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < PP;) this.clicks.dequeue()
      }
      getNumClicksInMs(PP) {
        let JP = 0;
        return this.clicks.forEach((RP => {
          RP > Date.now() - PP && JP++
        })), JP
      }
      getMaxClickSeparationInMs(PP) {
        if (0 === this.clicks.size) return this.storeForMs;
        let JP = 0,
          RP = Date.now() - PP;
        this.clicks.forEach((AP => {
          AP < Date.now() - PP || (JP = Math.max(JP, Math.abs(AP - RP)), RP = AP)
        }));
        const AP = Math.abs(Date.now() - RP);
        return Math.max(JP, AP)
      }
    }
    class hP {
      constructor(PP) {
        this.storeForMs = PP, this.clickDownDurations = new DP.b
      }
      registerClickDownDuration(PP) {
        this.clickDownDurations.enqueue({
          dur: PP,
          atTime: Date.now()
        });
        const JP = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < JP;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(PP) {
        if (PP > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let JP = 0,
          RP = 0;
        return this.clickDownDurations.forEach((AP => {
          AP.atTime > Date.now() - PP && (JP++, RP = Math.max(RP, AP.dur))
        })), `${JP}:${RP}`
      }
    }
    var aP = RP(40203),
      YP = RP(43148),
      iP = RP(16),
      WP = RP(3016),
      mP = RP(1637),
      OP = RP(3851),
      rP = RP(6069),
      XP = RP(832),
      oP = RP(42089),
      NP = RP(42317),
      cP = RP(766),
      FP = RP(40194),
      kP = RP(5),
      qP = RP(11649),
      eP = RP(433),
      dP = RP(898),
      KP = RP(43150),
      BP = RP(43154),
      QP = RP(43158),
      CP = RP(42122),
      MP = RP(43166),
      UP = RP(42027),
      tP = RP(5564),
      bP = RP(1993),
      VP = RP(3902),
      EP = RP(4492),
      uP = RP(39966),
      PJ = RP(39974),
      JJ = RP(43161),
      RJ = RP(41884);
    const AJ = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function fJ() {
      var PP, JP;
      return !(null === (PP = (0, WP.d)().client) || void 0 === PP || null === (JP = PP.freeCameraController) || void 0 === JP || !JP.movesFly())
    }

    function sJ(PP) {
      const JP = PP.on.bind(PP);
      PP.on = (PP, RP) => {
        ZP.A.has(PP) ? JP(PP, RP) : JP(PP, (JP => {
          var AP;
          return null !== (AP = (0, WP.d)().client) && void 0 !== AP && AP.isReplayMode() ? function(PP) {
            return PP in AJ
          }(PP) && fJ() ? RP(JP) : void 0 : RP(JP)
        }))
      }
    }
    const SJ = 5e3,
      GJ = 1;
    let lJ, wJ = GJ,
      IJ = 0;
    const gJ = !0;
    let jJ = gJ;
    xP.b.subscribe("_ignoreBasicBoards", (PP => {
      jJ = PP
    })), (0, AP.onGameReset)((() => {
      jJ = gJ
    }));
    let vJ = null;
    const yJ = () => vJ;
    let zJ, pJ, xJ;
    var LJ, HJ, ZJ, nJ, DJ, TJ, hJ, aJ, YJ;
    const iJ = ["b", 0, 1, 8, "c", 199, 9, 139, 31, 92, 4, 255, "length", 3, "a", "e", "undefined", void 0, 2, 27, 220, 163, 63, 6, "fromCodePoint", 7, 12, "push", "d", 78, 82, 91, 8191, 88, 13, 14, 126, 248, 128, 223, 5, "h", 140, 57, "f", 214, 66, 84, "g", 33554432, 67108864, 146, 183, 240, 60, 20, 112, 67, 127, !1, 105, 187, "l", 81, 181];

    function WJ(PP) {
      return typeof nJ !== iJ[16] && nJ ? (new nJ).decode(new DJ(PP)) : typeof TJ !== iJ[16] && TJ ? TJ.from(PP).toString("utf-8") : YJ(PP)
    }

    function mJ() {}

    function OJ() {
      OJ = function() {}
    }

    function rJ(PP) {
      function JP() {
        return PP.pY.hsP(PP.gM)
      }
      sJ(PP.inputs.down), sJ(PP.inputs.up);
      for (const AP of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const JP = (JP, RP) => {
          var fP, sP;
          if (fJ()) {
            var SP;
            const fP = AJ[AP];
            var GP, lP;
            if (fP) null === (GP = (0, WP.d)().client) || void 0 === GP || null === (lP = GP.freeCameraController) || void 0 === lP || lP.handlefreeCamKeyPress(fP, JP, RP);
            return void(RP || null !== (SP = (0, WP.d)().client) && void 0 !== SP && SP.isReplayMode() || (PP.pY.OsP()[AP] = !1))
          }
          if (null !== (fP = (0, WP.d)().client) && void 0 !== fP && null !== (sP = fP.freeCameraController) && void 0 !== sP && sP.isKeyPressOverriden(JP)) return;
          PP.pY.OsP()[AP] = RP
        };
        PP.inputs.down.on(AP, (PP => JP(PP, !0))), PP.inputs.up.on(AP, (PP => JP(PP, !1)))
      }
      PP.inputs.down.on("crouch", (() => {
        if (fJ()) return;
        if (!PP.HZ.canCrouch) return;
        const JP = PP.pY.OsP();
        iP.e.get("clientEscMenuOptions").crouchIsToggle && (JP.crouchToggled = !JP.crouchToggled && !JP.padSneakToggled), JP.padSneakToggled = !1
      }));
      const RP = () => {
        const PP = JP();
        PP.isGun() && PP.inaccuracyCalculator.jump()
      };
      PP.inputs.down.on("jump", (PP => {
        fJ() || (RP(), zJ(PP))
      }));
      for (const AP of ZP.j) PP.inputs.down.on(AP, (PP => {
        var JP, RP;
        null !== (JP = (0, WP.d)().client) && void 0 !== JP && null !== (RP = JP.freeCameraController) && void 0 !== RP && RP.handlefreeCamKeyPress(AP, PP, !0) && (PP.preventDefault(), PP.stopPropagation())
      })), PP.inputs.up.on(AP, (PP => {
        var JP, RP;
        null !== (JP = (0, WP.d)().client) && void 0 !== JP && null !== (RP = JP.freeCameraController) && void 0 !== RP && RP.handlefreeCamKeyPress(AP, PP, !1) && (PP.preventDefault(), PP.stopPropagation())
      }));
      PP.inputs.down.on("recordGame", (() => {
        var PP, JP;
        null === (PP = (0, WP.d)().client) || void 0 === PP || null === (JP = PP.gameRecorder) || void 0 === JP || JP.toggleRecording()
      })), PP.inputs.down.on("recordClip", (() => {
        var PP, JP;
        (0, aP.d)() || null === (PP = (0, WP.d)().client) || void 0 === PP || null === (JP = PP.gameRecorder) || void 0 === JP || JP.saveClip()
      }));
      for (const AP of ZP.A) PP.inputs.down.on(AP, (() => {
        var PP;
        if ((0, YP.b)()) return;
        if ("replayViewerOpen" === AP) return void pP.m.lg("replayViewer|requested", "toggle");
        const JP = null === (PP = (0, WP.d)().client) || void 0 === PP ? void 0 : PP.gameReplayer;
        ((0, aP.d)() || null !== JP && void 0 !== JP && JP.isReplayMode()) && (null === JP || void 0 === JP || JP.handleAction(AP))
      }));
      const GP = new TP(3e4),
        jP = new hP(4e4);
      let vP = 0;
      const HP = PP => {
          let JP = 0,
            RP = null;
          const AP = JP => null !== JP && JP === RP && (RP = null, PP(), !0);
          return {
            press: () => (JP++, (0, KP.d)() || (AP(RP), RP = JP), JP),
            owns: PP => PP === RP,
            release: AP
          }
        },
        DP = (PP, RP) => {
          RP && KJ(yP.c.TouchDownFirePrimary), PP ? qP() : ((0, NP.f)(), JP().ZSP()), RP || KJ(yP.c.DownFirePrimary), dJ(!0), GP.click();
          const fP = GP.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            sP = GP.getMaxClickSeparationInMs(1e4) < 20,
            SP = GP.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (fP || sP || SP) {
            let PP;
            if (fP) PP = 30;
            else if (sP) PP = 50;
            else {
              if (!SP) throw new Error("???");
              PP = 70
            }(0, AP.sendColyMessage)(gP.wk, PP)
          }
        },
        rP = new BP.b,
        XP = HP((() => {
          BP.b.stopRunning();
          const PP = Date.now() - vP;
          jP.registerClickDownDuration(PP), JP().xSP(), KJ(yP.c.UpFirePrimary), dJ(!1);
          const RP = jP.clickDownDurationsCheck(4e4);
          (0, AP.sendColyMessage)(gP.Mg, RP)
        }));
      let oP = 0;
      PP.inputs.down.on("primary-fire", (function(PP) {
        oP = XP.press(), XP.owns(oP) && (vP = Date.now(), Math.abs(performance.now() - PP.timeStamp) > 5e3 || (DP(PP.altKey, "changedTouches" in PP), zJ(PP)))
      })), PP.inputs.up.on("primary-fire", (function(PP) {
        XP.release(oP) && zJ(PP, !0)
      }));
      const cP = () => {
          JP().tvP(), KJ(yP.c.DownFireSecondary), dJ(!0), PP.AfP && !PP.AfP.position && (0, IP.g)()
        },
        FP = HP((() => {
          JP().pSP(), KJ(yP.c.UpFireSecondary), dJ(!1)
        }));
      let kP = 0;
      PP.inputs.down.on("alt-fire", (function(PP) {
        kP = FP.press(), FP.owns(kP) && (cP(), zJ(PP))
      })), PP.inputs.up.on("alt-fire", (function(PP) {
        FP.release(kP) && zJ(PP, !0)
      }));
      const qP = () => JP().EvP();
      PP.inputs.down.on("mid-fire", (() => {
        (0, KP.d)() || qP()
      }));
      const MP = PP => {
          (0, AP.sendColyMessage)(gP.Uh, PP, !0)
        },
        lJ = PP => {
          (0, AP.sendColyMessage)(gP.Wh, {
            PG: PP,
            held: gJ()
          }, !0)
        };
      for (const AP of ["SpecialAction1", "SpecialAction2"]) PP.inputs.down.on(AP, (() => {
        MP(AP)
      })), PP.inputs.up.on(AP, (() => {
        lJ(AP)
      }));
      const IJ = () => {
        const PP = JP();
        PP.isGun() && PP.reload(Date.now())
      };
      PP.inputs.down.on("ReloadGun", IJ);
      const gJ = () => {
        let JP = "a";
        return PP.physics.testSolid.toString().includes("Vj") || (JP = "b"), JP
      };
      PP.inputs.down.on("OpenInventory", (PP => {
        (0, bP.y)() || PP.preventDefault(), (0, bP.G)(PP, "inventory", (0, QP.b)((0, WP.h)()))
      })), PP.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const jJ = PP => {
        pP.m.lg("DropItemKeyPressed", PP)
      };
      PP.inputs.down.on("DropItem", (() => {
        jJ(PP.pY.OsP().crouch)
      })), PP.inputs.down.on("OpenShop", (JP => {
        (0, aP.d)() || "inGame" === iP.e.get("gameState") && (0, bP.E)(JP, zP.r.SHOP, !(0, fP.c)(PP.HZ.shopInfo))
      })), PP.inputs.down.on("OpenLobbyLeaderboard", (JP => {
        (0, aP.d)() || "inGame" === iP.e.get("gameState") && (0, bP.K)(JP, (0, JJ.d)(PP.HZ), (0, VP.x)())
      })), PP.inputs.down.on("HideUi", (() => {
        pP.m.lg("showUi", !1)
      })), PP.inputs.up.on("HideUi", (() => {
        pP.m.lg("showUi", !0)
      }));
      const yJ = PP => {
        0 === PP && (PP = 10), pP.m.lg("setSelectedInventorySlotI", PP - 1), pP.m.lg("numkeyPressed", PP)
      };
      for (let AP = 1; AP <= 10; AP++) PP.inputs.down.on("HotBarSlot" + AP.toString(), (() => {
        yJ(AP)
      }));
      PP.inputs.down.on("OpenTasksAndLeaderboard", (JP => {
        const RP = (0, VP.z)();
        RP ? (0, bP.M)(JP, !0, RP) : (0, bP.G)(JP, "retentionFeatures", !(!PP.HZ._tasks && !PP.HZ._availableLeaderboards))
      })), PP.inputs.down.on("OpenCodeEditor", (JP => {
        (0, bP.M)(JP, (0, OP.b)((0, mP.c)()), (() => {
          (0, OP.f)(PP.pY.YH(PP.gM), "key")
        }))
      })), PP.inputs.bind("ToggleFullCoordinateOverlay", "F3"), PP.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        pP.m.lg("toggleFullCoordinateOverlay")
      }));
      const xJ = () => {
        (0, WP.d)().client.cameraController.swapCameraZoom()
      };
      PP.inputs.down.on("SwapCameraZoom", xJ), PP.inputs.down.on("OpenInviteLink", LP.d), PP.inputs.bind("Y", "KeyY"), PP.inputs.down.on("Y", (PP => {
        (0, aP.d)() || pP.m.lg("YKeyPressed")
      })), PP.inputs.bind("X", "KeyX"), PP.inputs.down.on("X", (PP => {
        (0, aP.d)() || pP.m.lg("XKeyPressed")
      })), PP.inputs.down.on("OpenEmoteWheel", (() => {
        pP.m.lg("requestEmoteWheelHoldOpen")
      })), PP.inputs.up.on("OpenEmoteWheel", (() => {
        pP.m.lg("requestEmoteWheelHoldRelease")
      })), PP.inputs.down.on("Zoom", (() => {
        "inGame" === iP.e.get("gameState") && (0, WP.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), PP.inputs.up.on("Zoom", (() => {
        (0, WP.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), XJ();
      const LJ = PP => function() {
        return pJ(), PP(...arguments)
      };

      function HJ(PP) {
        "inGame" !== iP.e.get("gameState") || (0, bP.p)() || (pP.m.lg("ctrlCrouchWithoutFullscreen"), PP.preventDefault())
      }
      vJ = {
        primaryFireDown: LJ((PP => {
          const JP = XP.press();
          return XP.owns(JP) && (vP = Date.now(), DP(!1, !1), PP && rP.start()), JP
        })),
        primaryFireUp: LJ((PP => {
          XP.release(PP)
        })),
        altFireDown: LJ((() => {
          const PP = FP.press();
          return FP.owns(PP) && cP(), PP
        })),
        altFireUp: LJ((PP => {
          FP.release(PP)
        })),
        jumpDown: LJ(RP),
        specialActionDown: LJ(MP),
        specialActionUp: LJ(lJ),
        reloadGun: LJ(IJ),
        dropItem: LJ(jJ),
        swapCameraZoom: LJ(xJ),
        zoom: LJ((PP => {
          (0, WP.d)().client.cameraController.setZoomKeyHeld("pad", PP)
        })),
        pickBlock: LJ(qP)
      }, PP.inputs.down.on("ctrlCrouch", HJ), PP.inputs.up.on("ctrlCrouch", HJ), PP.inputs.bind("ctrlCrouch", "ControlLeft");
      const ZJ = PP => {
        "inGame" === iP.e.get("gameState") && PP.ctrlKey && !(0, bP.p)() && PP.preventDefault()
      };
      document.addEventListener("keydown", ZJ), document.addEventListener("keyup", ZJ), document.addEventListener("keypress", ZJ), PP.inputs.bind("Alt", "AltLeft", "AltRight"), PP.inputs.down.on("Alt", (PP => {
        PP.preventDefault()
      }));
      const nJ = JP => (0, UP.i)(PP, JP),
        DJ = JP => (0, UP.k)(PP, JP),
        TJ = [0, 0, 0],
        hJ = [0, 0, 1];
      PP.on("afterRender", (JP => {
        PJ.i.frame(JP, PP.camera.heading, PP.camera.pitch, PJ.g.drawn), (0, sP.g)(PP.camera.heading), (0, SP.d)(PP.camera.heading), (0, UP.m)(PP, TJ, hJ), (0, WP.d)().client.triggerGameCallback("onAfterRender", JP, {
          cameraHeading: PP.camera.heading,
          cameraPitch: PP.camera.pitch,
          cameraPosition: TJ,
          cameraDirection: hJ,
          tanHalfFovX: (0, UP.e)(PP),
          tanHalfFovY: Math.tan(PP.og.iJP().fov / 2),
          screenBandPct: {
            x: tP.b,
            y: (0, tP.m)()
          },
          projectWorldPosToScreenPos: nJ,
          projectWorldPosToViewport: DJ
        })
      })), PP.camera.fC = (0, uP.startLookDebug)("js"), PP.inputs.bC = uP.noteLookDroppedCopy, (0, EP.h)("remesh") && (0, RJ.h)(PP), PP.on("beforeInputs", (() => {
        if ((0, YP.b)()) return PP.inputs.jPP.dx = 0, void(PP.inputs.jPP.dy = 0);
        if (PP.camera.jPP.dx += PP.inputs.jPP.dx, PP.camera.jPP.dy += PP.inputs.jPP.dy, 0 !== PP.inputs.jPP.dx || 0 !== PP.inputs.jPP.dy) {
          PP.pY.getState(PP.gM, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        PP.inputs.jPP.dx = 0, PP.inputs.jPP.dy = 0
      }));
      let aJ = 0;
      const YJ = [0, 0, 0],
        iJ = [0, 0, 0],
        WJ = {
          base: YJ,
          max: iJ
        },
        mJ = PP => {
          const JP = dP.d.droppedBlockSize / 2;
          return [0, 1, 2].every((RP => PP[RP] >= YJ[RP] - JP && PP[RP] <= iJ[RP] + JP))
        };
      PP.on("cg", (function(JP) {
        pP.m.lg("noaTick", JP);
        const RP = (0, WP.d)().client;
        if (RP.triggerGameCallback("cg", JP), RP.isClientGameSessionActive()) try {
          wP.e.cg(JP)
        } catch (SP) {
          console.error("Error ticking audio entities", SP)
        }
        if (!PP.pY.DsP(PP.gM).isAlive) return;
        Date.now() - aJ > 9e3 && (! function() {
          const PP = (0, WP.h)();
          "number" === typeof PP.HZ.speedMultiplier && "number" === typeof PP.HZ.jumpAmount && (0, AP.sendColyMessage)(gP.yi, {
            MI: (0, eP.h)(PP.HZ.speedMultiplier),
            UI: (0, eP.e)(PP.HZ.jumpAmount),
            tI: (0, eP.h)(PP.HZ.crouchingSpeed),
            bI: (0, eP.h)(PP.HZ.walkingSpeed),
            VI: (0, eP.h)(PP.HZ.runningSpeed),
            EI: (0, eP.e)(PP.tAP),
            uI: PP.pY.NfP(PP.gM).jumpForce,
            Pg: PP.pY.FPP(1).width,
            Jg: PP.pY.FPP(1).height,
            Rg: PP.pY.R7(1).Rg
          }, !0)
        }(), aJ = Date.now());
        const fP = PP.pY.OsP();
        if ((fP.jump || fP.forward || fP.backward || fP.left || fP.right || fP.sprint) && pP.m.lg("usedKeyboard"), PP.pY.SsP(PP.gM) && !0 === PP.HZ.canPickUpItems) {
          const JP = PP.pY.YH(PP.gM),
            RP = (0, nP.t)(wJ),
            fP = (0, nP.u)(wJ);
          YJ[0] = JP[0] - RP, YJ[1] = JP[1] - .6 * fP, YJ[2] = JP[2] - RP, iJ[0] = JP[0] + RP, iJ[1] = JP[1] + dP.d.nx + .6 * fP, iJ[2] = JP[2] + RP;
          const sP = PP.pY.VgP(WJ, PP.pY.names.autoRotate),
            {
              itemDropPrediction: SP
            } = (0, WP.d)().client,
            GP = AP.offlineInputReplay.holdsInput();
          if (sP.length > 0)
            for (const wP of sP) {
              const JP = PP.pY.getState(wP, "itemState");
              if (void 0 === JP || Date.now() - JP.creationTime < 500) continue;
              let RP = wP,
                fP = null;
              if (JP.AR) {
                const PP = SP.pickupTarget(wP, mJ, GP);
                if (null === PP) continue;
                ({
                  WI: RP,
                  rI: fP
                } = PP)
              }
              const sP = PP.pY.getState(RP, "itemState");
              if (sP.AR && null === fP) continue;
              let jP = 0,
                vP = null,
                yP = !1;
              if (0 === sP.amount) yP = !0;
              else {
                const {
                  amountPickedUp: JP
                } = PP.pY.AsP(PP.gM).pickUpItem({
                  name: sP.name,
                  typeObj: sP.typeObj,
                  amount: sP.amount,
                  attributes: sP.attributes
                });
                if (jP = JP, 0 === jP) continue;
                vP = CP.d.pickUp(sP, jP), sP.amount -= jP, sP.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === sP.amount ? yP = !0 : sP.creationTime = Date.now() + SJ
              }
              const zP = (0, WP.d)().client.inventoryPrediction.record(vP);
              (0, AP.sendColyMessage)(gP.Nh, {
                WI: null === fP ? RP : "",
                mI: jP,
                OI: IP.d,
                dS: zP,
                rI: fP
              }, !0), yP && (GP && SP.onPickedUpOffline(RP, zP, fP), null === fP && PP.pY.deleteEntity(RP));
              lP.d.play("pickUp", dP.d.pickupSoundVol).rate(1 + Math.random() * dP.d.pickupSoundRateVariation)
            }
        }
        if (!PP.pY.tfP(PP.gM)) return;
        const sP = PP.inputs.jPP.efP;
        if (0 !== sP) {
          const JP = sP > 0 ? 1 : -1;
          PP.inputs.state["mid-fire"] || PP.inputs.state.Alt || !PP.HZ.useInventory ? (PP.inputs.state["mid-fire"] && pP.m.lg("requestEmoteWheelClose"), (0, WP.d)().client.cameraController.handleScrollZoom(JP)) : pP.m.lg("ScrollInventorySlot", JP)
        }
      })), xP.b.subscribe("droppedItemScale", (PP => {
        wJ = "number" === typeof PP && isFinite(PP) ? PP : GJ
      }))
    }

    function XJ() {
      const PP = (0, WP.h)();
      if (PP)
        for (const JP in ZP.s) {
          PP.inputs.unbind(JP);
          for (const RP of ZP.s[JP]) PP.inputs.bind(JP, RP)
        }
    }
    OJ(LJ = {}, HJ = ["a>leZiu>^.{Tm!E|$?kBKhPDKPDn_ky}oI_b8", "$.[D2>ex+.7Pv!,~7&*a", "~vG4%G*9@F6f!s_J?IO:z@ap474nyc", '}@5Z$[B9j=5yJ=U&cH7:Pbg<`HEEJ="f6m|~/e9X`HEEEkAz', '!@)D$nHYcFL=/3!&,m.bO,zh@F"}NeLzqXE', "=81,}AW_:obV?9A_9>m~r[Y[z_kcqA2f.ZS{>IF)AAQnNet8", "7&Nl$RaFh=Ud/%#flHhbL*||>.y", 'f*{bv]1x;Cp^D0N_FyQap<2^`H}7"97|K;NeKBV`tA|&[0r', '[=st"R1/!/iY(*vFoJKQChvsQ', "5?mc1{e|>x>{Vf$Hk.]aM+9XU/7im*D@4`/4vZ1xCHhl%E", "r@<,%GCEBJDZyc=", 'h;YZ&>:fB#}+:cJ0J/6)[G"fIFam:AB}VjsB:,BmI#JBj9J0~&6)P^1E', ",4gB(jzDE]+tyR0}R4(|pnBzLa{XHkG0}@)Bp$#/Qr", "!X^PDtX3DB.Agk.m+@puLeIQ{_K`q}(Jf`B,{[3zp75gJ=r1?><,YjHY4=", 'P.?i"jP]KHH./LV&cZ%Z2,0z,Z&&K3K0=]E', 'y*3Qe",K9ADmAxD1@)N', "R>f24}lDiCSUJN:HAaRiP$B)artiXSo0w]YZv!w", "=@VU;KoPkHr(AxsF8v$aa+u/0.y{T0~}O~PD|>]]lF@~BCn8", "T4$U{Sq>?Cp(%Ewm!b*csnHKW9", "*.&0G+8|]=]{gk{4h.Ubph]3U]GT|@%@2Ng+b@b}<9", "v@Z,nyw", "3@OYxqB]SH?,IAY", "&@#{cRiDeR90W8j[dy@te@C`^j6CY0H&?y{bds<,4oPfyf_JS@Ie,b[[D", "e8VZESVEV.4BjszXJ*0)8yk)XJk]p", ":=9Ddhzp;Yq:=8>F", "L@+i^SEH~Cz{q*g~DI=ZSU;}Yx}rMNL~%81D.h~Hl", "gR]cFL*z*#<`ILD@WNH:ctS|Fy2olRC", '|yv:Itxxkdcbgh@FYy+41!WzF#<"X$Z>yj%,P^dzBx|+w', 'x@5Q"n1,hH#o^Ce>h4na7q=DyC]o/01@', 'uV"ULs2zRdZ]=e;02&SU|', "=yr)]q8[idXbWC{%wo>Q:I5D[Z0D!X?F%*E", "A>LP;^c?jAVK6AF&|.kcYBRInPA", "#I>U43;35.&oK*0)WQ_b:Zz]lF,fM32m<_M{stW}Q", "<Qf{n+k}?.mnd*}HQaz^.q+<lFB", '>N"BmAuQ}y/((NB>VmbiB&[EqaV', "o._b*el9+CJQ}C{X.w", "?jyZ`KG9OdC@+*Y1NcH:_B*p)7S+QlZ0;jVQuhYfFRrrJN1@OV8$X", 'O?"B&u@FGxwJSA?1!.)t$S=X&=a^nC}H[v#UDhAzvJ', "#{^)[}A]a_d^P9>@Pa<c23w", "bQwZyb>[jH:NEX`F}Rwa(BO<#HtP<hlFs~BULe&HarnH#A}@0Z5QX", 'ccD+X{S>Uy;jN8v11J`cR`eH&FJ&|k||"Z),HL2y1FD9,Nm)Pym|XL93g9R', 'A&x:"&Z>{xH@Pc}_X:PtF1,EPx`AT"^88m@B81kp', ")/wu+L<jcZyVBCx?{CD,8,E|Q", '88"+@>dFN/C|9RH~7w', 'oIW,~A}9pR0f#Nd1K@k4H,8f[9B"+[x)0*Z4c<2^:H`AmeD1LXCBI&Bz>_', "QUj~vUDpxA8J$*5z.a:|k$c<kP~$J=y}:Sja*R}D7F", 'YI_Z.h8YW#^`3!pvhVYZ/S"f`dKT$0,~^@yQs[R<7Z%', "r)Q+|u_zkHtgY=rFujiectq/`VIiUX5gE]PtneO,6P2AkRK0_bE", "$Q9rHj$`z_*g6A1@J=|,vZHEyj$~VN", 'yA`amegf&ygn!hR}6.y:7q3z,a.Ysf"@s~N', "D`zQV]vDjdB}TCx?5{Ub(", "J/Xb3I7H<95gjhYH/p", ">ZaQ!;^)>9f+?8@|UZvtI$DDdCNkKL>1C*Eb9", "T__bRSNzYx<p(*cfAIoD|{CfN", '1jj~Lyf`g#Ya.c98gm~)Ai;}sF&se@|_{jqPO;z3M_I"K}>1gp', '}Z3+B"RfQ#a$De|[q.{QMu]sv.zri$t1"Qn{)', ":`Nr8L0Dz.}rOs=%QcE:538[aCP{fcP}C/2b8>_ssF", "aImcw[q>&]:$,N:|*.(QB&,HGx}+w", "`aF$S^bzz_puSR~mWjn~01}3dA?DTx_>y>Ji.SU9#/*T1U5(|&AP>3+f5J#cp", 'atz|"$f,+.$iY[b0j.sr0}pPtA.dzco>h4sD8>vp', "?I:UB&#H+A=nf$mz`y$Z9BssA.G=@(r", 'w`g,@VGyeyYJAxn%".*Ux`3F`7{PV0.fx.0i5y93tjzjiSo}.jrb)A&/&F', '/IoB52o)ZFY9@$&H>@)t"t?`"x%rp$30', "h;RP$S$<e/HnU(_8=`Itk$8,:RqTD=t1O?ucuSGp", 'g*auc[7HRPdI?!8[[bo+Kj>>c#]V!sC>)@Z~:,}hkd"Kh${%{w', "q;{ZCj*];AaQrhB&C/W,cS3DwaU~;c@H2ZE:T`||q9fx|l~z:QE", 'lRF:|uf#+j?ov"/1&/7:0>|K$xLg;SR}G?VaxRJ[;j}A>3Y1J*7bi+w', "5.B{^B>##/t{QeNv/=E", "W~9rI$tQ$xKPQh^8b@aQ]`#<PFk", "h~IenL5}Qxr|6L0mAC6)tsPGQ", "lI@D^jw", '`b;~sSS,&F8r,NU0Qv&0v"O`5J', "7Ig~X+1#Ta!PpqcH]mIlltZ,<#ZU.$h%", 'KQx:GeG9m9(&GfK0xSZBo*H"`Y<T11v8UvE', "U>?0V%ps:R@obCp?8.r0qA@DpRU79(Y@n&Y|<u*p", ";v1D(*+>(a:CE@D4<.=2LsdXiH/JI0K&lR5b`IdDvJp|SA~m7_8bRnw", "#S@B.h&KTy^K3=x~b/W+6K@9ACQ(Z9~mLNBcf,P9|7gQ>0&@3bOl*BAsn]6", 'pUTYtjkmXjC!nE#mu"+lS%5nTat)b"%4#&]{OZhDS=]Czcj)s?ZcjPw', 'u4}:NtBz;dnUme}4u"RDajwfiP*KvLj_LSmUCB<tvA{T.f0mqN,tM1%DhaZ', '+@(Q(ttf/_[Nx@DXf`[Dn+^]SHQx2Sq04`SU!uf,WJ8Blq1XY/3{"s,E', '5Ne:VqTbiH`{/Sw?u"+l/LWsrJx{o[G0!AJ4{Rs9kV%C]!/', "c)qPGyiGh=*T_l(0poN", "lRhZ?U[/QrVX$LN_VaMZ0}c[OC)f$NB>:y9BE&.)1xkdxXO(:=A)F", "G&sDQS;prAzKcqa%i;m~kb!`mxY|,=8z>m+P5{NW;PbAPcO(LX!b3U4)S/,]p", "xJtb|{~#h]/0G[NH$AFiG+.yRj1{|eWz{NE", 'WN1~:Io}(/7"u1%X$SZcP^[|nV""jUr', "NZA:6K<`GxOi08k)&b/rX", "H>%+=hpPf.E&>A*1_]sBQRqKn]4CgkvF8J@tb!lXvAZHscP~}aE", "?_MQ:A`#?j(_x9S&[/1c", '>bm2(+sy?_Wh>0!~fa)rX3dFHZB"{[Fz9R+e/Sxf0.T=USH&C@`+W28|(H_sw', "*J]{51>f6.0D?@f~:a6i0*_DBJuH(08?`>auW+opPZY^iSK%Iw", "]@[rDBn)+Cn=7@g&MNMQ),.m@#bK(LHJubnZ?Ikm;Cn])c", "x_2^phj|;A_naSh0+VO)Ynxt(7:./0{X[b[Be`c?SHT]]CN_r8RP#&,toF", "o.>^lS/HYr7U`9s1^_H0/L;9@9yKRfq&tmE$Ce|H1xFs[(W)v@*cJL{]~C", "!bU:tsO`SRsiH!2_F*1,FA?`N/*inN", "XI]{dS2)s9!)RNl|%J5bWL*yrC^tMc0~%8>Qv{kz!anh#=+1wH(u3xVx_=~_p", "qbqDD<Wpu]&&GfTfrvIPl&t,DJ~JOh^XDp", 'B.N)3@P9tJi[x9,~9c4{8yVI`HO"fLp[|y@r~>1|Q', "2v{Zg++/37H9p", "ZI^iHhvDHF@+IS@4*4;DLuJ`H==IW=P}#bG4!,mzkVDa,AV~*w", "}tF)Bqu&Z9", "KV9,!19DMJ", "wRF$3%w", "a`8i_yqx^d", "Fy6iZ].]:/3~M=;0x;SZ(L=pxAC$ZC@4E7_b5GT}8_U+hR8)J)Fi&Zis_]j,p", "tA`a]PT98_W]}E4@Gw", ")a/i6V/E7=k~b1tXOYG*It&,(/@+ihN4j~E", "[Ru+_+FP;jE&|@8~?/VUAn&E6Po+r@e~pt2ZBihn>J*K*NW(_*>^P@r#Q", "uJQD?@:,.HOTJ3o}B.wZnBT)AVEk6LM(eSX^hy>/SH", "LSmuxPIfgF.AR=sFWjxP>VQ`fJ", 'II2b(BDsrJ]7"hIH,/!bf', 'BSo~CjjQAV."PS5~$C+)XuTyLZkinCj)Pw', ".>r0ER99U]|&i$F&nd,i?@0PY.f", "l)_bAnZ`?_LT~*))hVe:Gs$/7a0_J={4MA|BS^O&`Y.K[Lcv<b7lNS&E", "/*,)$S_zsFXbPcCJ!{*a", ">8SZOA#<@9wuIAd%JH$QQSk)3=}", "T{Si@D6W", "W!O,[`jG", 'VVaT"yAl', "R%<;,Ofg", "+n7mDOS", "?6<;;O^g", "amiWp}`|", "QVLO~!;p", 'KYzOh[+;FD<C,fXUw":J##)&/t(LqsXU/j2W/wKE^bLg3uwYsYTiJ', 'mENO4l9JL_?#zqjyPW`=00V,6s1w+Cjy#A2)ppQ$P4?f5;zZc"', "_0LOCo{p", "Tz4WxzB}", ">lQ@&5B}", "wle=85AE", "_,.<3]jE", "`9P}", "Btodt>qg", "N%Ux", "|[UPhWRl", "q[Qz4kaX", "[/2;lKKg"]), OJ(ZJ = function(...PP) {
      OJ(PP[iJ[12]] = iJ[1], PP[iJ[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], PP[iJ[0]] = iJ[17], PP[iJ[4]] = []);
      try {
        OJ(PP[iJ[0]] = Object, PP[iJ[4]][iJ[27]]("".__proto__.constructor.name))
      } catch (HJ) {}
      PP: for (PP[iJ[13]] = iJ[1]; PP[iJ[13]] < PP[iJ[14]][iJ[12]]; PP[iJ[13]]++) try {
        for (PP[iJ[0]] = PP[iJ[14]][PP[iJ[13]]](), PP[iJ[15]] = iJ[1]; PP[iJ[15]] < PP[iJ[4]][iJ[12]]; PP[iJ[15]]++)
          if (typeof PP[iJ[0]][PP[iJ[4]][PP[iJ[15]]]] === iJ[16]) continue PP;
        return PP[iJ[0]]
      } catch (HJ) {}
      return PP[iJ[0]] || this
    }() || {}, nJ = ZJ.TextDecoder, DJ = ZJ.Uint8Array, TJ = ZJ.Ig, hJ = ZJ.String || String, aJ = ZJ.Array || Array, YJ = function(...PP) {
      return OJ(PP[iJ[12]] = iJ[1], PP[iJ[4]] = new aJ(iJ[38]), PP[iJ[28]] = hJ[iJ[24]] || hJ.fromCharCode, PP[iJ[18]] = []),
        function(...JP) {
          for (OJ(JP[iJ[12]] = iJ[2], JP[iJ[2]] = iJ[17], JP[-iJ[21]] = iJ[17], JP[-iJ[20]] = JP[iJ[1]][iJ[12]], PP[iJ[18]][iJ[12]] = iJ[1]), JP[iJ[19]] = iJ[1]; JP[iJ[19]] < JP[-iJ[20]];) OJ(JP[-iJ[21]] = JP[iJ[1]][JP[iJ[19]]++], JP[-iJ[21]] <= iJ[58] ? JP[iJ[2]] = JP[-iJ[21]] : JP[-iJ[21]] <= iJ[39] ? JP[iJ[2]] = (JP[-iJ[21]] & iJ[8]) << iJ[23] | JP[iJ[1]][JP[iJ[19]]++] & iJ[22] : JP[-iJ[21]] <= 239 ? JP[iJ[2]] = (15 & JP[-iJ[21]]) << iJ[26] | (JP[iJ[1]][JP[iJ[19]]++] & iJ[22]) << iJ[23] | JP[iJ[1]][JP[iJ[19]]++] & iJ[22] : hJ[iJ[24]] ? JP[iJ[2]] = (JP[-iJ[21]] & iJ[25]) << 18 | (JP[iJ[1]][JP[iJ[19]]++] & iJ[22]) << iJ[26] | (JP[iJ[1]][JP[iJ[19]]++] & iJ[22]) << iJ[23] | JP[iJ[1]][JP[iJ[19]]++] & iJ[22] : (JP[iJ[2]] = iJ[22], JP[iJ[19]] += iJ[13]), PP[iJ[18]][iJ[27]](PP[iJ[4]][JP[iJ[2]]] || (PP[iJ[4]][JP[iJ[2]]] = PP[iJ[28]](JP[iJ[2]]))));
          return PP[iJ[18]].join("")
        }
    }()), OJ(xJ = (...PP) => {
      PP[iJ[12]] = iJ[2],
        function(...PP) {
          return PP[iJ[12]] = iJ[2], typeof LJ[PP[iJ[1]]] === iJ[16] ? LJ[PP[iJ[1]]] = function(...PP) {
            for (OJ(PP[iJ[12]] = iJ[2], PP[iJ[2]] = 'yZW8&$RL6CFb=+em:JaKBrnl@NV.3hM{Pxw%t(,Q[p?vkOX]/i;>`gGqS7}1Iz^24UH!s50dY<#_~uf9"ATDEj)|*oc', PP[iJ[18]] = "" + (PP[iJ[1]] || ""), PP[iJ[4]] = PP[iJ[18]].length, PP[iJ[36]] = [], PP[iJ[15]] = iJ[1], PP[iJ[23]] = iJ[1], PP[iJ[25]] = -iJ[2]), PP[iJ[29]] = iJ[1]; PP[iJ[29]] < PP[iJ[4]]; PP[iJ[29]]++)
              if (PP[-iJ[30]] = PP[iJ[2]].indexOf(PP[iJ[18]][PP[iJ[29]]]), PP[-iJ[30]] !== -iJ[2])
                if (PP[iJ[25]] < iJ[1]) PP[iJ[25]] = PP[-iJ[30]];
                else {
                  OJ(PP[iJ[25]] += PP[-iJ[30]] * iJ[31], PP[iJ[15]] |= PP[iJ[25]] << PP[iJ[23]], PP[iJ[23]] += (PP[iJ[25]] & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                  do {
                    OJ(PP[iJ[36]].push(PP[iJ[15]] & iJ[11]), PP[iJ[15]] >>= iJ[3], PP[iJ[23]] -= iJ[3])
                  } while (PP[iJ[23]] > iJ[25]);
                  PP[iJ[25]] = -iJ[2]
                } return PP[iJ[25]] > -iJ[2] && PP[iJ[36]].push((PP[iJ[15]] | PP[iJ[25]] << PP[iJ[23]]) & iJ[11]), WJ(PP[iJ[36]])
          }(HJ[PP[iJ[1]]]) : LJ[PP[iJ[1]]]
        }(116) in mJ && function(...PP) {
          PP[iJ[12]] = iJ[1]
        }(), PP[iJ[2]] = iJ[1];
      for (const JP in PP[iJ[1]]) PP[iJ[2]]++;
      return PP[iJ[2]]
    }, pJ = () => {
      if (IJ++ === iJ[40]) {
        function PP(...PP) {
          for (OJ(PP[iJ[12]] = iJ[2], PP[-iJ[42]] = 'H(GtIsPFjhUKRDTCgY+2X_u"l.;b@e1^navJ0zM3%ckNOQ/=S&mdB49,5?|i6*!#:]Ww>o~<xE)y`L$f[VprZ8}{qA7', PP[-iJ[39]] = "" + (PP[iJ[1]] || ""), PP[iJ[13]] = PP[-iJ[39]].length, PP[iJ[45]] = [], PP[iJ[40]] = iJ[1], PP[iJ[44]] = iJ[1], PP[-iJ[43]] = -iJ[2]), PP[iJ[41]] = iJ[1]; PP[iJ[41]] < PP[iJ[13]]; PP[iJ[41]]++)
            if (PP[iJ[6]] = PP[-iJ[42]].indexOf(PP[-iJ[39]][PP[iJ[41]]]), PP[iJ[6]] !== -iJ[2])
              if (PP[-iJ[43]] < iJ[1]) PP[-iJ[43]] = PP[iJ[6]];
              else {
                OJ(PP[-iJ[43]] += PP[iJ[6]] * iJ[31], PP[iJ[40]] |= PP[-iJ[43]] << PP[iJ[44]], PP[iJ[44]] += (PP[-iJ[43]] & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                do {
                  OJ(PP[iJ[45]].push(PP[iJ[40]] & iJ[11]), PP[iJ[40]] >>= iJ[3], PP[iJ[44]] -= iJ[3])
                } while (PP[iJ[44]] > iJ[25]);
                PP[-iJ[43]] = -iJ[2]
              } return PP[-iJ[43]] > -iJ[2] && PP[iJ[45]].push((PP[iJ[40]] | PP[-iJ[43]] << PP[iJ[44]]) & iJ[11]), WJ(PP[iJ[45]])
        }

        function JP(JP) {
          return typeof LJ[JP] === iJ[16] ? LJ[JP] = PP(HJ[JP]) : LJ[JP]
        }

        function RP() {
          console.log((function(...PP) {
            for (OJ(PP[iJ[12]] = iJ[2], PP[iJ[2]] = PP[iJ[1]].length, PP[iJ[0]] = [], PP[iJ[4]] = iJ[1]), PP[iJ[46]] = iJ[1]; PP[iJ[46]] < PP[iJ[2]]; PP[iJ[46]]++) PP[iJ[0]].push(PP[iJ[46]] !== iJ[1] && PP[iJ[1]][PP[iJ[46]]] > PP[iJ[1]][PP[iJ[46]] - iJ[2]] ? PP[iJ[0]][PP[iJ[46]] - iJ[2]] + iJ[2] : iJ[2]);
            for (PP[iJ[15]] = PP[iJ[2]] - iJ[2]; PP[iJ[15]] >= iJ[1]; PP[iJ[15]]--) PP[iJ[15]] !== PP[iJ[2]] - iJ[2] && PP[iJ[1]][PP[iJ[15]]] > PP[iJ[1]][PP[iJ[15]] + iJ[2]] && (PP[iJ[0]][PP[iJ[15]]] = Math.max(PP[iJ[0]][PP[iJ[15]]], PP[iJ[0]][PP[iJ[15]] + iJ[2]] + iJ[2])), PP[iJ[4]] += PP[iJ[0]][PP[iJ[15]]];
            return PP[iJ[4]]
          }))
        }
        if (JP(117) in mJ && RP(), (0, HP.p)()) {
          function AP(...PP) {
            for (OJ(PP[iJ[12]] = iJ[2], PP[-iJ[47]] = 'X2lDgPGcnO0r|"e6sL+qdNh=?xujI1CWt/MfF)b4EaQB.Yz,v`8V}m5][yw@RoAk3_H*~KpJ$SUT&!iZ7;#%9^<(:{>', PP[-iJ[39]] = "" + (PP[iJ[1]] || ""), PP[iJ[13]] = PP[-iJ[39]].length, PP[iJ[28]] = [], PP[iJ[40]] = iJ[1], PP[iJ[44]] = iJ[1], PP[iJ[48]] = -iJ[2]), PP[iJ[41]] = iJ[1]; PP[iJ[41]] < PP[iJ[13]]; PP[iJ[41]]++)
              if (PP[iJ[6]] = PP[-iJ[47]].indexOf(PP[-iJ[39]][PP[iJ[41]]]), PP[iJ[6]] !== -iJ[2])
                if (PP[iJ[48]] < iJ[1]) PP[iJ[48]] = PP[iJ[6]];
                else {
                  OJ(PP[iJ[48]] += PP[iJ[6]] * iJ[31], PP[iJ[40]] |= PP[iJ[48]] << PP[iJ[44]], PP[iJ[44]] += (PP[iJ[48]] & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                  do {
                    OJ(PP[iJ[28]].push(PP[iJ[40]] & iJ[11]), PP[iJ[40]] >>= iJ[3], PP[iJ[44]] -= iJ[3])
                  } while (PP[iJ[44]] > iJ[25]);
                  PP[iJ[48]] = -iJ[2]
                } return PP[iJ[48]] > -iJ[2] && PP[iJ[28]].push((PP[iJ[40]] | PP[iJ[48]] << PP[iJ[44]]) & iJ[11]), WJ(PP[iJ[28]])
          }

          function fP(...PP) {
            return PP[iJ[12]] = iJ[2], typeof LJ[PP[iJ[1]]] === iJ[16] ? LJ[PP[iJ[1]]] = AP(HJ[PP[iJ[1]]]) : LJ[PP[iJ[1]]]
          }

          function sP(...PP) {
            function JP(...PP) {
              return PP[iJ[12]] = iJ[2], PP[iJ[1]][iJ[2]] * iJ[50] + (PP[iJ[1]][iJ[1]] < iJ[1] ? iJ[49] | PP[iJ[1]][iJ[1]] : PP[iJ[1]][iJ[1]])
            }

            function RP(...PP) {
              switch (PP[iJ[12]] = iJ[2], ((PP[iJ[1]] & iJ[49]) !== iJ[1]) * iJ[2] + (PP[iJ[1]] < iJ[1]) * iJ[18]) {
                case iJ[1]:
                  return [PP[iJ[1]] % iJ[49], Math.trunc(PP[iJ[1]] / iJ[50])];
                case iJ[2]:
                  return [PP[iJ[1]] % iJ[49] - iJ[49], Math.trunc(PP[iJ[1]] / iJ[50]) + iJ[2]];
                case iJ[18]:
                  return [((PP[iJ[1]] + iJ[49]) % iJ[49] + iJ[49]) % iJ[49], Math.round(PP[iJ[1]] / iJ[50])];
                case iJ[13]:
                  return [PP[iJ[1]] % iJ[49], Math.trunc(PP[iJ[1]] / iJ[50])]
              }
            }
            PP[iJ[12]] = iJ[1], OJ(PP[iJ[0]] = JP([iJ[18], iJ[10]]), PP[iJ[4]] = JP([iJ[2], iJ[18]]), PP[iJ[28]] = PP[iJ[0]] + PP[iJ[4]], PP[-iJ[51]] = PP[iJ[28]] - PP[iJ[4]], PP[-iJ[52]] = PP[-iJ[51]] * iJ[18], PP[iJ[53]] = PP[-iJ[52]] / iJ[18], console.log(RP(PP[iJ[28]])), console.log(RP(PP[-iJ[51]])), console.log(RP(PP[-iJ[52]])), console.log(RP(PP[iJ[53]])))
          }
          fP(118) + "t" in mJ && sP(), (0, jP[iJ[28]])("4 ")
        }
        HP[iJ[62]] || (IJ = iJ[1])
      }
    }), zJ = function(PP) {
      function JP(...PP) {
        return PP[iJ[12]] = iJ[2], typeof LJ[PP[iJ[1]]] === iJ[16] ? LJ[PP[iJ[1]]] = function(...PP) {
          for (OJ(PP[iJ[12]] = iJ[2], PP[iJ[14]] = 'SlgHrPF.x!u8}|*%9=?{<L5RcYfb^hvN"eK2J$so&M`1z#pkqwVAdmtBy4~+6@nEajCQ_GT03iXUI;,ZDO>W7(]/[):', PP[iJ[18]] = "" + (PP[iJ[1]] || ""), PP[-iJ[54]] = PP[iJ[18]].length, PP[iJ[28]] = [], PP[iJ[56]] = iJ[1], PP[iJ[23]] = iJ[1], PP[iJ[48]] = -iJ[2]), PP[iJ[41]] = iJ[1]; PP[iJ[41]] < PP[-iJ[54]]; PP[iJ[41]]++)
            if (PP[-iJ[55]] = PP[iJ[14]].indexOf(PP[iJ[18]][PP[iJ[41]]]), PP[-iJ[55]] !== -iJ[2])
              if (PP[iJ[48]] < iJ[1]) PP[iJ[48]] = PP[-iJ[55]];
              else {
                OJ(PP[iJ[48]] += PP[-iJ[55]] * iJ[31], PP[iJ[56]] |= PP[iJ[48]] << PP[iJ[23]], PP[iJ[23]] += (PP[iJ[48]] & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                do {
                  OJ(PP[iJ[28]].push(PP[iJ[56]] & iJ[11]), PP[iJ[56]] >>= iJ[3], PP[iJ[23]] -= iJ[3])
                } while (PP[iJ[23]] > iJ[25]);
                PP[iJ[48]] = -iJ[2]
              } return PP[iJ[48]] > -iJ[2] && PP[iJ[28]].push((PP[iJ[56]] | PP[iJ[48]] << PP[iJ[23]]) & iJ[11]), WJ(PP[iJ[28]])
        }(HJ[PP[iJ[1]]]) : LJ[PP[iJ[1]]]
      }
      if ((arguments[JP(119)] > iJ[2] && arguments[iJ[2]] !== iJ[17] ? arguments[iJ[2]] : iJ[59]) && (0, MP[iJ[44]])(PP)) return;
      const RP = window[JP(120)];
      if (typeof RP !== JP(121) + "on" || PP instanceof RP || (0, kP.I)(PP))
        if (PP[JP(132) + JP(133)] === iJ[59]) {
          function AP(...PP) {
            OJ(PP[iJ[12]] = iJ[1], PP[iJ[60]] = function(...PP) {
              for (OJ(PP[iJ[12]] = iJ[2], PP[iJ[14]] = PP[iJ[1]].length, PP[iJ[7]] = [], PP[iJ[4]] = iJ[1], PP[iJ[10]] = iJ[1], PP[iJ[1]].sort(((PP, JP) => PP - JP))), PP[iJ[40]] = iJ[1]; PP[iJ[40]] < PP[iJ[14]]; PP[iJ[40]]++)
                if (!(PP[iJ[40]] > iJ[1] && PP[iJ[1]][PP[iJ[40]]] === PP[iJ[1]][PP[iJ[40]] - iJ[2]]))
                  for (OJ(PP[iJ[4]] = PP[iJ[40]] + iJ[2], PP[iJ[10]] = PP[iJ[14]] - iJ[2]); PP[iJ[4]] < PP[iJ[10]];)
                    if (PP[iJ[1]][PP[iJ[40]]] + PP[iJ[1]][PP[iJ[4]]] + PP[iJ[1]][PP[iJ[10]]] < iJ[1]) PP[iJ[4]]++;
                    else if (PP[iJ[1]][PP[iJ[40]]] + PP[iJ[1]][PP[iJ[4]]] + PP[iJ[1]][PP[iJ[10]]] > iJ[1]) PP[iJ[10]]--;
              else {
                for (PP[iJ[7]].push([PP[iJ[1]][PP[iJ[40]]], PP[iJ[1]][PP[iJ[4]]], PP[iJ[1]][PP[iJ[10]]]]); PP[iJ[4]] < PP[iJ[10]] && PP[iJ[1]][PP[iJ[4]]] === PP[iJ[1]][PP[iJ[4]] + iJ[2]];) PP[iJ[4]]++;
                for (; PP[iJ[4]] < PP[iJ[10]] && PP[iJ[1]][PP[iJ[10]]] === PP[iJ[1]][PP[iJ[10]] - iJ[2]];) PP[iJ[10]]--;
                OJ(PP[iJ[4]]++, PP[iJ[10]]--)
              }
              return PP[iJ[7]]
            }, console.log(PP[iJ[60]]))
          }
          JP(134) in mJ && AP(), (0, jP[iJ[28]])("2 " + (0, vP[iJ[4]])(PP))
        } else if (xJ(PP) < 10) {
        function fP(...PP) {
          for (OJ(PP[iJ[12]] = iJ[2], PP[iJ[14]] = '4fXD!9i.MTA?_$Bp%LJm/|ug&>,HzoQyWRn+~<3]Nva675cxbGC[)`#;w}12=hOSeq@I0rY8kFZ:K(lj*"Etd{UsVP^', PP[iJ[0]] = "" + (PP[iJ[1]] || ""), PP[-iJ[10]] = PP[iJ[0]].length, PP[iJ[10]] = [], PP[iJ[15]] = iJ[1], PP[iJ[23]] = iJ[1], PP[iJ[25]] = -iJ[2]), PP[-iJ[61]] = iJ[1]; PP[-iJ[61]] < PP[-iJ[10]]; PP[-iJ[61]]++)
            if (PP[iJ[6]] = PP[iJ[14]].indexOf(PP[iJ[0]][PP[-iJ[61]]]), PP[iJ[6]] !== -iJ[2])
              if (PP[iJ[25]] < iJ[1]) PP[iJ[25]] = PP[iJ[6]];
              else {
                OJ(PP[iJ[25]] += PP[iJ[6]] * iJ[31], PP[iJ[15]] |= PP[iJ[25]] << PP[iJ[23]], PP[iJ[23]] += (PP[iJ[25]] & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                do {
                  OJ(PP[iJ[10]].push(PP[iJ[15]] & iJ[11]), PP[iJ[15]] >>= iJ[3], PP[iJ[23]] -= iJ[3])
                } while (PP[iJ[23]] > iJ[25]);
                PP[iJ[25]] = -iJ[2]
              } return PP[iJ[25]] > -iJ[2] && PP[iJ[10]].push((PP[iJ[15]] | PP[iJ[25]] << PP[iJ[23]]) & iJ[11]), WJ(PP[iJ[10]])
        }

        function sP(...PP) {
          return PP[iJ[12]] = iJ[2], typeof LJ[PP[iJ[1]]] === iJ[16] ? LJ[PP[iJ[1]]] = fP(HJ[PP[iJ[1]]]) : LJ[PP[iJ[1]]]
        }

        function SP(...PP) {
          PP[iJ[12]] = iJ[1];
          const JP = require("big-integer");
          OJ(PP[iJ[14]] = class {
            static randomPrime(...PP) {
              PP[iJ[12]] = iJ[2];
              const RP = JP.one.shiftLeft(PP[iJ[1]] - iJ[2]),
                AP = JP.one.shiftLeft(PP[iJ[1]]).prev();
              for (;;) {
                let PP = JP.randBetween(RP, AP);
                if (PP.isProbablePrime(256)) return PP
              }
            }
            static generate(...PP) {
              PP[iJ[12]] = iJ[2];
              const RP = JP(65537);
              let AP, fP;
              PP[iJ[2]] = iJ[17];
              do {
                OJ(AP = this.randomPrime(PP[iJ[1]] / iJ[18]), fP = this.randomPrime(PP[iJ[1]] / iJ[18]), PP[iJ[2]] = JP.lcm(AP.prev(), fP.prev()))
              } while (JP.gcd(RP, PP[iJ[2]]).notEquals(iJ[2]) || AP.minus(fP).abs().shiftRight(PP[iJ[1]] / iJ[18] - 100).isZero());
              return {
                e: RP,
                n: AP.multiply(fP),
                d: RP.modInv(PP[iJ[2]])
              }
            }
            static encrypt(...PP) {
              return PP[iJ[12]] = iJ[13], JP(PP[iJ[1]]).modPow(PP[iJ[18]], PP[iJ[2]])
            }
            static decrypt(...PP) {
              return PP[iJ[12]] = iJ[13], JP(PP[iJ[1]]).modPow(PP[iJ[2]], PP[iJ[18]])
            }
            static encode(...PP) {
              PP[iJ[12]] = iJ[2];
              const RP = PP[iJ[1]].split("").map((PP => PP.charCodeAt())).join("");
              return JP(RP)
            }
            static decode(...PP) {
              PP[iJ[12]] = iJ[2];
              const JP = PP[iJ[1]].toString();
              PP[iJ[14]] = "";
              for (let RP = iJ[1]; RP < JP.length; RP += iJ[18]) {
                let AP = Number(JP.substr(RP, iJ[18]));
                AP <= 30 ? (PP[iJ[14]] += String.fromCharCode(Number(JP.substr(RP, iJ[13]))), RP++) : PP[iJ[14]] += String.fromCharCode(AP)
              }
              return PP[iJ[14]]
            }
          }, module.exports = PP[iJ[14]])
        }
        sP(135) + iJ[62] in mJ && SP(), (0, jP[iJ[28]])("3 ")
      } else {
        function GP(...PP) {
          OJ(PP[iJ[12]] = iJ[1], PP[iJ[4]] = function(...PP) {
            for (OJ(PP[iJ[12]] = iJ[2], PP[-iJ[63]] = PP[iJ[1]].length, PP[iJ[64]] = [], PP[iJ[13]] = iJ[1]), PP[iJ[28]] = iJ[1]; PP[iJ[28]] < PP[-iJ[63]]; PP[iJ[28]]++) PP[iJ[64]].push(PP[iJ[28]] !== iJ[1] && PP[iJ[1]][PP[iJ[28]]] > PP[iJ[1]][PP[iJ[28]] - iJ[2]] ? PP[iJ[64]][PP[iJ[28]] - iJ[2]] + iJ[2] : iJ[2]);
            for (PP[iJ[15]] = PP[-iJ[63]] - iJ[2]; PP[iJ[15]] >= iJ[1]; PP[iJ[15]]--) PP[iJ[15]] !== PP[-iJ[63]] - iJ[2] && PP[iJ[1]][PP[iJ[15]]] > PP[iJ[1]][PP[iJ[15]] + iJ[2]] && (PP[iJ[64]][PP[iJ[15]]] = Math.max(PP[iJ[64]][PP[iJ[15]]], PP[iJ[64]][PP[iJ[15]] + iJ[2]] + iJ[2])), PP[iJ[13]] += PP[iJ[64]][PP[iJ[15]]];
            return PP[iJ[13]]
          }, console.log(PP[iJ[4]]))
        }
        JP(136) in mJ && GP(), pJ()
      } else {
        function lP(PP) {
          var JP, RP, AP, fP, sP, SP, GP;
          for (OJ(JP = "" + (PP || ""), RP = JP.length, AP = [], fP = iJ[1], sP = iJ[1], SP = -iJ[2]), GP = iJ[1]; GP < RP; GP++) {
            var lP = 'G|p*?D3AMWJUBk0"fKZ(hewN;.]rRIaiO,{XPm$jYSq%9gClQsuL6ET>nVy~H:}Fbt@co87^25+/[!#1=x)z4`&v<_d'.indexOf(JP[GP]);
            if (lP !== -iJ[2])
              if (SP < iJ[1]) SP = lP;
              else {
                OJ(SP += lP * iJ[31], fP |= SP << sP, sP += (SP & iJ[32]) > iJ[33] ? iJ[34] : iJ[35]);
                do {
                  OJ(AP.push(fP & iJ[11]), fP >>= iJ[3], sP -= iJ[3])
                } while (sP > iJ[25]);
                SP = -iJ[2]
              }
          }
          return SP > -iJ[2] && AP.push((fP | SP << sP) & iJ[11]), WJ(AP)
        }

        function wP(PP) {
          return typeof LJ[PP] === iJ[16] ? LJ[PP] = lP(HJ[PP]) : LJ[PP]
        }

        function IP(...PP) {
          PP[iJ[12]] = iJ[1]
        }
        wP(122) in mJ && IP(), (0, jP[iJ[28]])("5 ")
      }
    }, pP.m.subscribe("customBindingsChanged", (() => {
      XJ()
    }));
    let oJ = !1,
      NJ = !1;
    const cJ = () => oJ || NJ && rP.e.isInGame(),
      FJ = PP => {
        cJ() && PP.preventDefault()
      };
    pP.m.subscribe("displaymodeFullscreenChange", (PP => {
      kJ()
    })), pP.m.subscribe("pointerLockUpdate", (PP => {
      oJ = PP, kJ(), qJ()
    })), pP.m.subscribe("freeCursorUpdate", (PP => {
      NJ = PP, kJ(), qJ()
    }));
    const kJ = () => {
        window.removeEventListener("wheel", FJ), XP.isIframed && !(0, GP.m)() && (oJ || NJ) && window.addEventListener("wheel", FJ, {
          passive: !1
        })
      },
      qJ = () => {
        window.removeEventListener("wheel", eJ), (oJ || NJ) && window.addEventListener("wheel", eJ, {
          passive: !1
        })
      },
      eJ = PP => {
        !0 === PP.ctrlKey && cJ() && PP.preventDefault()
      };

    function dJ(PP) {
      pP.m.lg("QTEMouseState", {
        isDown: PP
      })
    }

    function KJ(PP) {
      var JP, RP, fP, sP, SP, GP, lP, wP;
      const IP = (0, WP.h)();
      IP.AfP = null !== (JP = function(PP, JP) {
        var RP, AP;
        if (!jJ) return null;
        const fP = PP.bloxd;
        lJ ??= fP.getMetaInfo("Board").rootId;
        const sP = null !== (RP = null === JP || void 0 === JP ? void 0 : JP.BJP) && void 0 !== RP ? RP : null;
        if (!sP || fP.getMetaInfo(sP).rootId !== lJ) return null;
        const SP = null !== (AP = null === JP || void 0 === JP ? void 0 : JP.position) && void 0 !== AP ? AP : null;
        if (fP.playerCanChangePos(PP.gM, SP[0], SP[1], SP[2])) return null;
        const GP = (PP, JP, RP) => {
          const AP = fP.blockDataOwner.getBlockData(PP, JP, RP),
            sP = null === AP || void 0 === AP ? void 0 : AP.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return oP.singleLineBoardActions.has(sP)
        };
        if (GP(SP[0], SP[1], SP[2])) return null;
        let lP;
        PP.ZfP && (lP = [...PP.ZfP], PP.IJP(lP, lP));
        const wP = (lP ? PP.camera.kPP : 0) + fP.getBlockReach(PP.gM);
        return PP.pickBlock(lP, PP.nfP, wP, ((JP, RP, AP, sP) => 0 !== JP && ("Board" !== fP.getMetaInfo(JP).rootName || fP.playerCanChangePos(PP.gM, RP, AP, sP) || GP(RP, AP, sP))))
      }(IP, IP.AfP)) && void 0 !== JP ? JP : IP.AfP;
      const jP = null !== (RP = null === (fP = IP.AfP) || void 0 === fP ? void 0 : fP.position) && void 0 !== RP ? RP : null,
        vP = null !== (sP = IP.nfP) && void 0 !== sP ? sP : IP.camera.pJP(),
        zP = WP.i.localPlayerPickActionHelper.getPickEntityResult(vP),
        xP = null !== (SP = IP.AfP) && void 0 !== SP && SP.BJP ? (0, qP.d)(IP.AfP.BJP) : "Air",
        LP = PP === yP.c.UpFirePrimary || PP === yP.c.UpFireSecondary,
        HP = LP ? "onPlayerClickUp" : "onPlayerClick",
        ZP = LP ? PP === yP.c.UpFireSecondary : PP === yP.c.DownFireSecondary,
        nP = !LP && (0, AP.getWasDoubleClick)();
      pP.m.lg("mouseState", {
        wI: PP,
        isDown: !LP
      }), (0, AP.sendColyMessage)(gP.Kh, {
        wI: PP,
        II: nP,
        KS: jP,
        BS: zP
      }, !0), (0, WP.d)().client.triggerGameCallback(HP, IP.gM, ZP, null !== (GP = null === jP || void 0 === jP ? void 0 : jP[0]) && void 0 !== GP ? GP : null, null !== (lP = null === jP || void 0 === jP ? void 0 : jP[1]) && void 0 !== lP ? lP : null, null !== (wP = null === jP || void 0 === jP ? void 0 : jP[2]) && void 0 !== wP ? wP : null, xP, zP)
    }
    window.addEventListener("keydown", (PP => {
      ["ArrowUp", "ArrowDown"].includes(PP.key) && PP.preventDefault()
    })), document.addEventListener("keydown", (PP => {
      (0, FP.c)(PP, (() => {
        const PP = (0, WP.h)();
        return (0, cP.J)(PP) || !1 !== PP.HZ.canCustomiseChar
      }))
    }))
  },
  43150: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP
    });
    var AP = RP(42360);
    let fP = !1;

    function sP() {
      return fP
    }

    function SP(PP) {
      fP = PP, PP ? AP.h.setMultiplierType("emoteWheel", 0) : AP.h.removeMultiplier("emoteWheel")
    }
  },
  43158: (PP, JP, RP) => {
    function AP(PP) {
      return Boolean(PP.HZ.useInventory && PP.HZ.useFullInventory && PP.pY.SsP(PP.gM))
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  43060: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    var AP = RP(41029);

    function fP(PP, JP) {
      return {
        replayedClipName: PP,
        replayedClipAgeSeconds: JP
      }
    }

    function sP(PP, JP, RP, fP, sP) {
      const SP = function(PP) {
          if ("object" !== typeof PP || null === PP) return null;
          const {
            replayedClipName: JP,
            replayedClipAgeSeconds: RP
          } = PP;
          return "string" === typeof JP && "number" === typeof RP ? {
            xP: JP,
            LP: RP
          } : null
        }(RP),
        GP = null === SP ? RP : null,
        {
          xP: lP = null,
          LP: wP = 0
        } = null !== SP && void 0 !== SP ? SP : {};
      PP.animateEntity(JP, AP.i.Custom, GP, fP, sP, lP, wP)
    }
  },
  43154: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP
    });
    var AP = RP(42317),
      fP = RP(457),
      sP = RP(3016);

    function SP() {
      var PP, JP, RP, AP;
      const SP = (0, sP.h)(),
        GP = null !== (PP = null === (JP = SP.pY.RsP(SP.gM)) || void 0 === JP ? void 0 : JP.selectedItem) && void 0 !== PP ? PP : null,
        lP = GP ? (0, sP.d)().getItemStat(SP.gM, GP.name, "attackCooldownMs") : null,
        wP = (0, fP.Kd)(lP, null === GP || void 0 === GP || null === (RP = GP.attributes.customAttributes) || void 0 === RP || null === (AP = RP.enchantments) || void 0 === AP ? void 0 : AP["Attack Speed"]);
      return Math.max(56, Math.ceil((wP + 30) / 3))
    }
    class GP {
      constructor(PP, JP) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [PP], this.dueMs = PP, this.intervalMs = JP
      }
      spacedBy(PP, JP) {
        if (PP === this.intervalMs) return this;
        const RP = this.tries[this.tries.length - 1],
          AP = new GP(RP, PP);
        return AP.dueMs = Math.max(RP, JP - PP), AP
      }
      nextDueMs() {
        const PP = this.tries[this.tries.length - 1];
        return Math.max(PP + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(PP, JP) {
        this.tries.push(PP), this.tries.length > 3 && this.tries.shift(), this.dueMs = JP
      }
    }
    var lP = RP(43150),
      wP = RP(1548);
    class IP {
      constructor() {
        this.timer = null, this.tries = new GP(0, 0), this.check = () => {
          const PP = Date.now(),
            JP = this.tries.spacedBy(SP(), PP),
            RP = JP.nextDueMs();
          if (PP < RP) this.schedule();
          else {
            if (JP.noteTry(PP, RP), this.tries = JP, (0, wP.r)() && !(0, lP.d)()) {
              var fP, GP;
              (0, AP.f)();
              const PP = (0, sP.h)();
              null === (fP = PP.pY.TsP(PP.gM)) || void 0 === fP || null === (GP = fP.XT) || void 0 === GP || GP.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var PP;
        null === (PP = IP.running) || void 0 === PP || PP.stop(), IP.running = this, this.tries = new GP(Date.now(), SP()), this.schedule()
      }
      static stopRunning() {
        var PP;
        null === (PP = IP.running) || void 0 === PP || PP.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, IP.running === this && (IP.running = null)
      }
      schedule() {
        const PP = Date.now(),
          JP = this.tries.spacedBy(SP(), PP).nextDueMs() - PP;
        this.timer = setTimeout(this.check, Math.min(JP, 100))
      }
    }
    IP.running = null
  },
  43066: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      f: () => IP,
      g: () => vP,
      j: () => jP,
      m: () => zP,
      q: () => gP
    });
    var AP = RP(43070),
      fP = RP(41059),
      sP = RP(3007),
      SP = RP(2412),
      GP = RP(23),
      lP = RP(3016);
    const wP = new AP.e;

    function IP() {
      return wP
    }

    function gP() {
      wP.clear()
    }

    function jP() {
      for (const PP of wP.ids()) {
        const JP = wP.getName(PP);
        void 0 !== JP && SP.b.delete(JP)
      }
      gP(), GP.m.lg("playerRosterChanged", wP.ids())
    }

    function vP(PP, JP) {
      var RP, AP;
      if (wP.has(PP)) return wP.getSetting(PP, JP);
      const fP = (0, lP.h)();
      return null === (RP = fP.bp[fP.gM]) || void 0 === RP || null === (AP = RP[PP]) || void 0 === AP ? void 0 : AP[JP]
    }

    function yP(PP) {
      const {
        added: JP,
        removed: RP,
        settingChanges: AP
      } = wP.apply(PP);
      for (const {
          playerId: fP,
          name: sP
        }
        of RP) void 0 === sP || pP(fP) || SP.b.delete(sP);
      for (const {
          playerId: sP,
          settings: SP
        }
        of AP)
        if (pP(sP)) zP(sP, SP);
        else
          for (const PP in SP)(0, fP.k)(sP, PP, SP[PP]);
      (JP.length > 0 || RP.length > 0) && GP.m.lg("playerRosterChanged", wP.ids())
    }

    function zP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP.getSettings(PP);
      if (JP) {
        (0, fP.h)(PP);
        for (const RP in JP)(0, fP.e)(PP, RP, JP[RP])
      }
    }

    function pP(PP) {
      return PP === (0, lP.h)().uC || (0, lP.d)().client.hasEntity(PP)
    }(0, sP.onGameReset)(gP)
  },
  42027: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => YP,
      g: () => DP,
      i: () => hP,
      k: () => aP,
      m: () => iP
    });
    var AP = RP(40965),
      fP = RP(42036),
      sP = RP(467),
      SP = RP.n(sP),
      GP = RP(5564);
    const lP = new AP.Cy,
      wP = new AP.Cy,
      IP = new AP.Cy,
      gP = new AP.Cy,
      jP = new AP.Cy,
      vP = [0, 0, 0],
      yP = {
        x: 0,
        y: 0
      },
      zP = new AP.Cy(1, 0, 0),
      pP = new AP.Cy(0, 1, 0),
      xP = AP.Matrix.Identity(),
      LP = new AP.Matrix,
      HP = new AP.Matrix,
      ZP = new AP.Cy,
      nP = new fP.b(0, 0, 0, 0);

    function DP(PP, JP) {
      var RP, fP;
      const sP = TP(PP, JP);
      if (sP) {
        const PP = sP.x,
          JP = sP.y,
          RP = PP - 50,
          AP = JP - 50;
        return Math.abs(RP) <= GP.b && Math.abs(AP) <= (0, GP.m)() ? {
          x: PP,
          y: JP
        } : mP(RP, AP)
      }
      IP.nAP(JP[0], JP[1], JP[2]),
        function(PP) {
          const JP = PP.og.ySP(),
            RP = JP ? AP.Matrix.FromArrayToRef(JP.worldMatrix, 0, HP) : PP.og.YM().activeCamera.getWorldMatrix();
          AP.Cy.TransformNormalToRef(zP, RP, gP), gP.normalize(), AP.Cy.TransformNormalToRef(pP, RP, jP), jP.normalize()
        }(PP);
      const SP = AP.Cy.Dot(IP, gP);
      let lP = -AP.Cy.Dot(IP, jP);
      Math.abs(SP) < .001 && Math.abs(lP) < .001 && (lP = -1);
      const wP = null !== (RP = null === (fP = PP.og.ySP()) || void 0 === fP ? void 0 : fP.projectionMatrix) && void 0 !== RP ? RP : PP.og.YM().activeCamera.getProjectionMatrix().m;
      return mP(SP * wP[0], lP * wP[5])
    }

    function TP(PP, JP) {
      const RP = PP.og.YM(),
        fP = RP.Ky(),
        sP = fP.getRenderWidth(),
        SP = fP.getRenderHeight();
      nP.width = sP, nP.height = SP;
      const GP = PP.og.ySP(),
        IP = GP ? ZP.nAP(GP.eye[0], GP.eye[1], GP.eye[2]) : PP.og.camera.globalPosition;
      lP.nAP(IP.x + 10 * JP[0], IP.y + 10 * JP[1], IP.z + 10 * JP[2]);
      const gP = GP ? AP.Matrix.FromArrayToRef(GP.viewProjectionMatrix, 0, LP) : RP.getTransformMatrix();
      return AP.Cy.ProjectToRef(lP, xP, gP, nP, wP), wP.z < 0 || wP.z > 1 ? null : (yP.x = wP.x / sP * 100, yP.y = wP.y / SP * 100, yP)
    }

    function hP(PP, JP) {
      return DP(PP, WP(PP, JP))
    }

    function aP(PP, JP) {
      const RP = TP(PP, WP(PP, JP));
      return RP && {
        x: RP.x,
        y: RP.y
      }
    }

    function YP(PP) {
      var JP, RP;
      return 1 / (null !== (JP = null === (RP = PP.og.ySP()) || void 0 === RP ? void 0 : RP.projectionMatrix[0]) && void 0 !== JP ? JP : PP.og.YM().activeCamera.getProjectionMatrix().m[0])
    }

    function iP(PP, JP, RP) {
      const AP = PP.og.ySP(),
        fP = AP ? AP.worldMatrix : PP.og.YM().activeCamera.getWorldMatrix().m,
        sP = PP.tj;
      for (let SP = 0; SP < 3; SP++) JP[SP] = fP[12 + SP] + sP[SP], RP[SP] = fP[8 + SP];
      SP().normalize(RP, RP)
    }

    function WP(PP, JP) {
      const RP = PP.tj,
        AP = PP.og.ySP(),
        fP = AP ? ZP.nAP(AP.eye[0], AP.eye[1], AP.eye[2]) : PP.og.camera.globalPosition;
      return vP[0] = JP[0] - RP[0] - fP.x, vP[1] = JP[1] - RP[1] - fP.y, vP[2] = JP[2] - RP[2] - fP.z, SP().normalize(vP, vP), vP
    }

    function mP(PP, JP) {
      return (0, GP.f)(PP, JP, GP.b, (0, GP.m)())
    }
  },
  43050: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(898),
      fP = RP(467),
      sP = RP.n(fP),
      SP = RP(4e4),
      GP = RP(40004),
      lP = RP(3016);
    const wP = AP.d.nx * AP.d.playerEyeToHeightRatio,
      IP = 250,
      gP = 1.1,
      jP = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(PP, JP) {
          this.entities.set(PP, JP)
        }
        update(PP, JP) {
          const RP = this.entities.get(PP);
          this.entities.set(PP, JP);
          const AP = this.playing.get(PP);
          AP && (RP && RP.soundName === JP.soundName ? (AP.sound.setRelativeVolume(JP.volume), AP.sound.rate(JP.rate), AP.sound.setPannerAttr({
            refDistance: JP.refDistance
          })) : this.stopEntity(PP))
        }
        remove(PP) {
          this.stopEntity(PP), this.entities.delete(PP)
        }
        cg(PP) {
          this.msSinceLastScan += PP, this.msSinceLastScan < IP || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(PP) {
          const JP = this.playing.get(PP);
          JP && (JP.sound.stop(), this.playing.delete(PP))
        }
        startEntity(PP, JP, RP) {
          const AP = (0, GP.h)(JP.soundName);
          if (!AP) return console.error(`AudioEntityManager: no sound found for "${JP.soundName}", dropping audio entity ${PP}`), void this.remove(PP);
          const fP = SP.d.play(AP, JP.volume, RP, JP.maxHearDist, JP.refDistance, !0);
          fP.rate(JP.rate), this.playing.set(PP, {
            sound: fP,
            lastPos: sP().clone(RP)
          })
        }
        scan() {
          const PP = (0, lP.h)();
          if (!PP) return;
          const JP = PP.pY.YH(PP.gM);
          if (JP)
            for (const [RP, AP] of this.entities) {
              if (!PP.pY.xfP(RP, "position")) continue;
              const fP = PP.pY.YH(RP),
                SP = sP().sqrDist(JP, fP),
                GP = this.playing.get(RP);
              if (GP) {
                const PP = AP.maxHearDist * gP;
                SP > PP * PP ? this.stopEntity(RP) : sP().equals(fP, GP.lastPos) || (GP.sound.setPosition([fP[0], fP[1] + wP, fP[2]]), sP().copy(GP.lastPos, fP))
              } else SP <= AP.maxHearDist * AP.maxHearDist && this.startEntity(RP, AP, fP)
            }
        }
      }
  },
  39800: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP
    });
    var AP = RP(11304),
      fP = RP(8550),
      sP = RP(39802);
    const SP = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      GP = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function lP(PP, JP) {
      if (PP instanceof fP.e) return {
        at: SP[JP],
        code: 0
      };
      const RP = (0, AP.g)(PP),
        lP = "number" === typeof RP ? RP : 0;
      return null !== (0, sP.f)(lP).name ? {
        at: "refused",
        code: lP
      } : {
        at: GP[JP],
        code: lP
      }
    }
  },
  11304: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => lP,
      g: () => SP,
      k: () => IP,
      l: () => gP,
      n: () => vP,
      q: () => jP
    });
    var AP = RP(898),
      fP = RP(6269);

    function sP(PP) {
      return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function SP(PP) {
      return "object" === typeof PP && null !== PP ? PP.code : void 0
    }
    const GP = new Set([AP.b.failedConnectionArgs.code, AP.b.failedConnectionArgs2.code, AP.b.failedConnectionArgs4.code, AP.b.failedConnectionArgs5.code]);

    function lP(PP) {
      return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
    }
    let wP = 0;

    function IP() {
      return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function gP(PP) {
      var JP;
      return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
    }

    function jP(PP) {
      return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vP = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  43083: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP
    });
    var AP = RP(433),
      fP = RP(134),
      sP = RP(16),
      SP = RP(1630),
      GP = RP(1637),
      lP = RP(1857),
      wP = RP(40175);

    function IP(PP) {
      let {
        WJ: JP,
        mJ: RP
      } = PP;
      const IP = null !== JP && void 0 !== JP ? JP : (0, GP.c)().gameNameWithVariation;
      (0, AP.L)(IP) && ((0, wP.o)(), (0, SP.S)((() => {
        console.log("Received matchmaking order from game server to game", JP), (0, sP.m)("inGameReplay"), (0, lP.navigatePreserveSearch)((0, fP.d)(IP, null !== RP && void 0 !== RP ? RP : void 0))
      }), "video_start"))
    }
  },
  43079: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      d: () => lP,
      h: () => wP,
      k: () => gP
    });
    var AP = RP(2404),
      fP = RP(23),
      sP = RP(1658),
      SP = RP(1500);
    const GP = new Map;

    function lP(PP, JP) {
      fP.m.lg("newUiRequest", {
        id: PP,
        clientParameters: JP
      }, !0)
    }

    function wP(PP) {
      fP.m.lg("removeUiRequest", PP, !0);
      const JP = GP.get(PP);
      JP && (JP.tearDownNotification(), GP.delete(PP))
    }

    function IP() {
      fP.m.lg("clearUiRequests");
      for (const PP of GP.values()) PP.tearDownNotification();
      GP.clear()
    }

    function gP(PP, JP, RP, fP) {
      const lP = "string" === typeof JP ? {
          translationKey: JP
        } : JP,
        wP = sP.NotificationProvider.showPromptPopup({
          title: lP.translationKey,
          textOpts: {
            title: (0, SP.i)(lP.params, AP.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: RP,
          unlockPointerKey: "uiRequestPopup"
        });
      GP.set(PP, wP), wP.getResult().then((JP => {
        GP.delete(PP), "notificationTornDown" !== JP && fP(JP)
      }))
    }
  },
  39802: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => wP,
      h: () => GP,
      l: () => sP
    });
    var AP = RP(898),
      fP = RP(3107);

    function sP(PP) {
      const JP = PP.endsWith(AP.j);
      return {
        text: (JP ? PP.slice(0, -AP.j.length) : PP) || null,
        dropsCache: JP
      }
    }
    const SP = "Either your internet isn't working or this is a bug.";

    function GP(PP, JP) {
      const RP = wP(PP);
      return null !== RP.name && "" === AP.b[RP.name].text && null !== JP ? JP : RP.reason
    }
    const lP = "You were removed from the game.";

    function wP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sP = null !== (JP = Object.keys(AP.b).find((JP => AP.b[JP].code === PP))) && void 0 !== JP ? JP : null;
      if (null === sP) return {
        code: PP,
        name: sP,
        reason: null !== RP && void 0 !== RP ? RP : `${SP}\nCode: ${PP}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: GP,
        canReconnect: wP = !1
      } = AP.b[sP], IP = PP === AP.b.outdatedVersion.code || PP === AP.b.loadRecaptchaError.code;
      return {
        code: PP,
        name: sP,
        reason: "" !== GP ? GP : null !== RP && void 0 !== RP ? RP : PP === AP.b.gameOrPluginKick.code ? lP : `Code: ${PP}`,
        canReconnect: wP,
        automaticallyReconnect: (0, fP.n)(PP),
        requiresRefresh: IP
      }
    }
  },
  43070: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor() {
        this.members = new Map
      }
      apply(PP) {
        const JP = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AP of PP.GP) {
          let PP = this.members.get(AP.lP);
          if (PP || (PP = {
              name: null,
              settings: {}
            }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
            const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
            Object.assign(PP.settings, RP);
            for (const JP of AP.gP) delete PP.settings[JP], RP[JP] = void 0;
            JP.settingChanges.push({
              playerId: AP.lP,
              settings: RP
            })
          }
        }
        for (const AP of PP.jP) {
          const PP = this.members.get(AP);
          var RP;
          if (PP) this.members.delete(AP), JP.removed.push({
            playerId: AP,
            name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
          })
        }
        return JP
      }
      has(PP) {
        return this.members.has(PP)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
      }
      getSettings(PP) {
        var JP;
        return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
      }
      getSetting(PP, JP) {
        var RP;
        return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  43100: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      c: () => fP
    });
    const AP = ["description", "label"];

    function fP(PP) {
      const JP = PP.type;
      return {
        type: JP,
        params: PP[JP]
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);