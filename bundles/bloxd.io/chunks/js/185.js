export const id = 185;
export const ids = [185];
export const modules = {
  40580: (tt, jt, bt) => {
    function dt(tt) {
      return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  40563: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      h: () => Wt
    });
    var dt = bt(19);
    let qt = !1;

    function Kt() {
      return qt
    }

    function Wt(tt) {
      qt !== tt && (qt = tt, dt.k.kC("replayViewer|videoExportChanged"))
    }
  },
  40508: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(19),
      qt = bt(2085);

    function Kt(tt) {
      let {
        taskId: jt,
        progress: bt
      } = tt;
      const dt = qt.e.get("_tasks");
      null !== dt && void 0 !== dt && dt[jt] && qt.e.apply({
        _tasks: {
          ...dt,
          [jt]: {
            ...dt[jt],
            progress: bt
          }
        }
      })
    }
    dt.k.subscribe("clientTaskProgress", (tt => {
      Kt(tt)
    }))
  },
  40462: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => db,
      c: () => jb,
      f: () => bb
    });
    var dt = bt(2367),
      qt = bt(142),
      Kt = bt(182),
      Wt = bt(651),
      Dt = bt(27),
      Qt = bt(2381),
      Ct = bt(2470),
      Jt = bt(2451),
      Vt = bt(1246);
    const pt = new WeakMap;
    class It {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          sJt: !0
        };
        this.callbacks = jt, this.options = bt, this.aqt = void 0, this.sessionId = void 0, this.RY = [], this.mJt = !1, this.iI = !1, this.eJt = void 0, this.rY = 0, this.sWt = 0, this.UJt = (tt, jt) => {
          if (this.iI) return;
          const bt = Number(tt);
          this.mJt ? this.GJt(bt, jt) : this.RY.push({
            id: bt,
            payload: jt
          })
        }, this.dispose = () => {
          this.iI || (this.iI = !0, pt.delete(this), this.RY.length = 0, this.eJt())
        }, this.aqt = tt, this.sessionId = tt.sessionId, pt.set(this, []), this.eJt = this.xJt()
      }
      hJt(tt) {
        this.eJt(), this.aqt = tt, this.sessionId = tt.sessionId, this.rY = 0, this.sWt = 0, this.eJt = this.xJt()
      }
      get pY() {
        return this.sWt
      }
      xJt() {
        const tt = this.aqt.YB("*", this.UJt);
        return this.options.sJt && this.aqt.uB(this.dispose), tt
      }
      GJt(tt, jt) {
        try {
          (0, Ct.tc)(tt) && (jt = (0, Ct.e)(tt, Jt.fC.from(jt)));
          const bt = pt.get(this)[tt];
          if ("function" !== typeof bt) {
            if (this.callbacks.ZJt) return void this.callbacks.ZJt(tt, jt);
            throw new Error(`No onMessage handler registered for message id ${tt}`)
          }
          bt(jt)
        } catch (bt) {
          this.callbacks.PJt(`Error in onMessage ${tt} with payload ${JSON.stringify(jt)}`, bt)
        } finally {
          this.rY++
        }
      }
      uJt() {
        for (const {
            id: tt,
            payload: jt
          }
          of this.RY) {
          if (this.iI) break;
          this.GJt(tt, jt)
        }
        this.RY.length = 0
      }
      bM() {
        return this.iI
      }
      gJt() {
        if (this.mJt || this.iI) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          YB: (tt, jt) => {
            if (this.mJt || this.iI) throw new Error("Trying to call onMessage after registration finished");
            this.YB(tt, jt)
          },
          finishRegistration: () => {
            if (this.iI) throw new Error("Cannot finish message registration after disposal");
            this.mJt = !0, this.uJt()
          }
        }
      }
      YB(tt, jt) {
        var bt, dt;
        null === (bt = (dt = this.callbacks).XJt) || void 0 === bt || bt.call(dt);
        const qt = pt.get(this);
        for (; tt > qt.length;) qt[qt.length] = null;
        qt[tt] = jt
      }
      send(tt, jt) {
        this.EJt(), (0, Vt.z)(jt) ? this.aqt.EY(tt, jt) : this.aqt.send(tt, jt)
      }
      EJt() {
        var tt, jt;
        (this.sWt++, 5 === Tt++) && (null === (tt = (jt = this.callbacks).XJt) || void 0 === tt || tt.call(jt), Tt = 0)
      }
      gR() {
        this.dispose(), this.aqt.gR()
      }
      leave() {
        this.dispose(), this.aqt.leave()
      }
    }
    let Tt = 0;
    var nt = bt(2386);
    class ot extends It {
      constructor(tt) {
        super(tt, {
          XJt: () => {
            (0, Dt.n)(!0) && (0, dt.JY)()
          },
          PJt: (tt, jt) => {
            var bt;
            null === (bt = (0, Qt.g)()) || void 0 === bt || bt.RT(tt, jt)
          }
        }, {
          sJt: !1
        }), (0, nt.d)(tt)
      }
      lY(tt, jt) {
        return !!(0, nt.i)((0, nt.b)(), this.aqt, tt, jt) && (this.EJt(), !0)
      }
      hJt(tt) {
        this.FJt(), super.hJt(tt), (0, nt.d)(tt)
      }
      gR() {
        super.gR(), this.FJt()
      }
      FJt() {
        this.aqt.yR.WJ.rG = void 0
      }
    }
    var rt = bt(19),
      it = bt(2085),
      Rt = bt(1880),
      zt = bt(37951),
      lt = bt(40469),
      Bt = bt(39554),
      Yt = bt(39297),
      Nt = bt(645),
      vt = bt(39870);

    function Ot(tt, jt, bt) {
      const dt = function(tt) {
          const jt = new Int32Array(tt.length * vt.g);
          return tt.forEach(((tt, bt) => {
            const dt = bt * vt.g;
            if (4 === tt.length) {
              const [bt, qt, Kt, Wt] = tt;
              jt.set([bt, qt, Kt, bt, qt, Kt, Wt], dt)
            } else {
              const [bt, qt, Kt, Wt, Dt, Qt, Ct] = tt;
              jt.set([bt, Kt, Dt, qt, Wt, Qt, Ct], dt)
            }
          })), jt
        }(bt),
        qt = (jt, bt, dt, qt) => {
          tt.setBlockNoMulti(jt, bt, dt, qt, !0)
        };
      tt.client.gameRecorder.isCapturing() ? (0, vt.pb)(dt, (0, vt.nb)(dt), qt) : tt.BV.OJ.DH(dt, {
        Hk: qt,
        isHookId: jt => tt.blockChangeHasHooks(jt),
        watched: () => function(tt, jt, bt) {
          const dt = [],
            qt = (tt, jt, bt) => {
              dt.push(tt, jt, bt)
            },
            Kt = new Set;
          for (let Wt = 0; Wt < bt.length; Wt += vt.g)
            for (let jt = (0, Nt.N)(bt[Wt]); jt <= (0, Nt.N)(bt[Wt + 3]); jt++)
              for (let dt = (0, Nt.N)(bt[Wt + 1]); dt <= (0, Nt.N)(bt[Wt + 4]); dt++)
                for (let Dt = (0, Nt.N)(bt[Wt + 2]); Dt <= (0, Nt.N)(bt[Wt + 5]); Dt++) {
                  const bt = `${jt}|${dt}|${Dt}`;
                  Kt.has(bt) || (Kt.add(bt), tt.blockDataOwner.forEachDataCell(jt, dt, Dt, qt))
                }
          return jt.forEachCell(qt), Int32Array.from(dt)
        }(tt, jt, dt)
      }), tt.BV.jbt()
    }

    function St(tt) {
      tt.kdt = new Set, tt.tqt = new Set, tt.wdt = new Set, tt.jqt = new Set, tt.Adt = [], tt.bqt = [], tt.uL = new Set, tt.yb = [], tt.gL = []
    }
    class Mt {
      constructor(tt) {
        this.BV = tt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.W, (tt => {
          jt.OJ.kdt.add(tt), jt.OJ.tqt.delete(tt)
        })), tt.YB(Ct.cb, (tt => {
          jt.OJ.tqt.add(tt), jt.OJ.kdt.delete(tt)
        })), tt.YB(Ct.ie, (tt => {
          jt.OJ.tqt.delete(tt), jt.OJ.kdt.delete(tt)
        })), tt.YB(Ct.$, (tt => {
          jt.OJ.wdt.add(tt), jt.OJ.jqt.delete(tt)
        })), tt.YB(Ct.hb, (tt => {
          jt.OJ.jqt.add(tt), jt.OJ.wdt.delete(tt)
        })), tt.YB(Ct.le, (tt => {
          jt.OJ.jqt.delete(tt), jt.OJ.wdt.delete(tt)
        })), tt.YB(Ct.Y, (tt => {
          (0, Vt.cb)(tt, jt.OJ.bqt), (0, Vt.cb)(tt, jt.OJ.Adt), jt.OJ.Adt.push(tt)
        })), tt.YB(Ct.db, (tt => {
          (0, Vt.cb)(tt, jt.OJ.Adt), (0, Vt.cb)(tt, jt.OJ.bqt), jt.OJ.bqt.push(tt)
        })), tt.YB(Ct.ke, (tt => {
          (0, Vt.cb)(tt, jt.OJ.Adt), (0, Vt.cb)(tt, jt.OJ.bqt)
        })), tt.YB(Ct.Hf, (tt => {
          let {
            bq: bt,
            dq: dt
          } = tt;
          dt ? jt.OJ.uL.delete(bt) : jt.OJ.uL.add(bt)
        })), tt.YB(Ct.Gf, (tt => {
          let {
            yb: dt,
            Lb: qt
          } = tt;
          bt.updateWalkThroughRect(jt.xG, dt, qt)
        })), (0, dt.onGameResetOnce)((() => {
          St(jt.OJ)
        })), tt.YB(Ct.pc, (tt => {
          Bt.b.applyServerUpdate(tt)
        })), tt.YB(Ct.lb, (tt => {
          bt.applyServerBlocks((() => {
            ! function(tt, jt) {
              for (const {
                  oj: bt,
                  rj: dt
                }
                of jt) {
                const jt = Yt.c[dt];
                if (jt) {
                  const {
                    compX: dt,
                    compY: qt,
                    compZ: Kt,
                    mainMultiblock: Wt
                  } = jt;
                  tt.WG(bt[0] - dt, bt[1] - qt, bt[2] - Kt, Wt)
                }
              }
              for (const {
                  oj: bt,
                  rj: dt,
                  ij: qt
                }
                of jt) tt.setBlockNoMulti(bt[0], bt[1], bt[2], dt, !0), tt.blockDataOwner.setBlockData(bt[0], bt[1], bt[2], null === qt ? void 0 : JSON.parse(qt)), tt.blockAdded(bt[0], bt[1], bt[2], dt)
            }(bt, tt)
          })), rt.k.kC("changeBlockFail", tt), rt.k.kC("blockChangeRefused"), bt.client.triggerGameCallback("onChangeBlockFail", tt), rt.k.kC("EditBoard", {
            pos: null
          }), rt.k.kC("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const qt = tt => {
          bt.applyServerBlocks((() => {
            Ot(bt, Bt.b, tt)
          }))
        };
        tt.YB(Ct.Ob, qt), tt.YB(Ct.hc, qt), tt.YB(Ct.wf, (tt => {
          let {
            VK: jt,
            pK: dt
          } = tt;
          if (bt.o5(jt[0], jt[1], jt[2])) {
            const tt = (0, Qt.d)().pB(jt[0], jt[1], jt[2]);
            (0, Qt.d)().updateMailboxContents(jt[0], jt[1], jt[2], tt, dt)
          }
        })), tt.YB(Ct.Ge, (tt => {
          let {
            pos: jt,
            data: dt
          } = tt;
          bt.blockDataOwner.setBlockData(jt[0], jt[1], jt[2], dt), bt.blockAdded(jt[0], jt[1], jt[2], bt.pB(jt[0], jt[1], jt[2]))
        }))
      }
    }
    var Ht = bt(38610),
      ct = bt(37833),
      st = bt(39588),
      mt = bt(39420),
      et = bt(39607);
    class Ut {
      constructor(tt, jt) {
        this.BV = tt, this.setUpQueuedEntity = jt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.V, (tt => {
          let {
            tt: jt,
            jt: bt
          } = tt;
          this.setUpQueuedEntity(jt), jt = (0, ct.b)(jt), (0, Qt.d)().client.gameRecorder.recordBulletShot(jt, bt), rt.k.kC(`bulletShot|${jt}`, {
            bulletDirections: bt
          })
        })), tt.YB(Ct.qc, (tt => {
          let {
            Yq: jt,
            Nq: bt
          } = tt;
          rt.k.kC("damagedByOtherPlayer", {
            Yq: jt,
            direction: bt
          }, !0)
        })), tt.YB(Ct.Hd, (tt => {
          rt.k.kC("playerKilled", tt, !0), (0, ct.d)(tt.killerEId) && !(0, ct.d)(tt.deadEId) && rt.k.kC("sessionReplayPlayerKill", {
            killstreak: tt.killstreak
          }), (0, Qt.d)().client.gameRecorder.recordPlayerKilled(tt.deadEId, tt.killerEId, tt.withItem, tt.killstreak)
        })), tt.YB(Ct.Xb, (tt => {
          rt.k.kC("customKillfeed", tt, !0), (0, Qt.d)().client.gameRecorder.recordCustomKillfeed(tt.killer, tt.victim, tt.withItem)
        })), tt.YB(Ct.Qd, (tt => {
          let {
            Wd: bt,
            Dd: dt
          } = tt;
          this.setUpQueuedEntity(bt);
          const qt = jt.lN.Ndt(bt);
          null !== qt && void 0 !== qt && qt.isGun() && qt.reload(Date.now(), dt)
        })), tt.YB(Ct.Ae, (tt => {
          let {
            Uj: bt,
            Gj: dt
          } = tt;
          const qt = dt ? (0, et.h)(jt, dt) : void 0;
          rt.k.kC("sendHitmarker", {
            Uj: bt,
            screenPos: qt
          }, !0)
        })), tt.YB(Ct.Wc, (tt => {
          let {
            sq: dt,
            mq: qt,
            Uq: Kt,
            Gq: Wt,
            xq: Dt,
            hq: Qt,
            Zq: Ct
          } = tt;
          this.setUpQueuedEntity(dt), dt = (0, ct.b)(dt);
          const Jt = jt.lN.rdt(dt);
          if (Jt && (Jt.lastHurtTime = performance.now()), (0, st.playRigHurt)(jt, dt, Qt), rt.k.kC("lifeformHurt", {
              eId: dt,
              Zq: Ct
            }), qt) {
            const tt = (0, et.h)(jt, qt.Gj);
            rt.k.kC("yourAttackHit", {
              Uj: Wt,
              screenPos: tt,
              hitSelf: dt === jt.xG
            })
          }
          dt === jt.xG && (bt.shakePlayerCamera(dt, Dt / 40, 200), rt.k.kC("closeShopOnDamaged", null), rt.k.kC("damagedByOtherPlayer", {
            Yq: null,
            direction: Qt,
            xq: Dt
          }, !0));
          const Vt = jt.lN.zB(dt);
          if (Vt && (Kt || Wt)) {
            const tt = [Vt[0], Vt[1] + 1, Vt[2]];
            Kt && (0, mt.i)(jt, mt.x, tt, 15), Wt && (0, mt.i)(jt, mt.l, tt, 10)
          }
        })), tt.YB(Ct.Sc, (tt => {
          let {
            fq: bt,
            wq: dt,
            Aq: qt
          } = tt;
          (0, Ht.e)(jt).setHealthFrac((0, ct.b)(bt), qt), rt.k.kC("lifeformHealthChanged", {
            eId: (0, ct.b)(bt),
            wq: dt,
            Aq: qt
          })
        })), tt.YB(Ct.Q, (tt => {
          let {
            Jq: bt,
            Vq: dt
          } = tt;
          (0, Qt.d)().playerAttacked(jt.xG, bt, dt)
        })), tt.YB(Ct.ob, (() => {
          const tt = jt.lN.Ndt(jt.xG);
          null !== tt && void 0 !== tt && tt.isChargeable() && tt.finishCharging(!1, Date.now())
        })), tt.YB(Ct.bc, (tt => {
          let {
            AK: jt,
            tW: bt,
            jW: dt,
            bW: qt,
            dW: Kt,
            qW: Wt
          } = tt;
          jt = (0, ct.b)(jt), (0, Qt.d)().client.updateEffect(jt, bt, {
            displayName: dt,
            icon: qt,
            duration: Kt,
            level: Wt
          })
        })), tt.YB(Ct.Rd, (tt => {
          let {
            AK: jt,
            tW: bt
          } = tt;
          jt = (0, ct.b)(jt), (0, Qt.d)().client.removeEffect(jt, bt)
        })), tt.YB(Ct.qf, (tt => {
          rt.k.kC("ttbEffectMultiplier", tt)
        }))
      }
    }
    var Gt = bt(40485),
      xt = bt(38603),
      ht = bt(2943),
      Zt = bt(39614),
      Pt = bt(37812),
      ut = bt(37816),
      gt = bt(38520),
      Xt = bt(38636),
      Et = bt(39622),
      Ft = bt(40487);
    class yt {
      constructor(tt, jt) {
        this.BV = tt, this.setUpQueuedEntity = jt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.id, (tt => {
          let {
            eId: bt,
            settings: dt
          } = tt;
          (0, Xt.g)(bt);
          for (const jt in dt)(0, Xt.c)(bt, jt, dt[jt]);
          if ("canSee" in dt && jt.lN.Vbt(bt, "hidingMeshManager")) {
            const tt = jt.lN.getState(bt, "hidingMeshManager");
            tt.canSee = (0, Et.b)("canSee", dt.canSee), tt._forceUpdate = !0
          }
        })), tt.YB(Ct.H, (tt => {
          let {
            pb: bt,
            Ib: dt,
            animationScript: qt,
            Tb: Kt,
            nb: Wt,
            ob: Dt,
            rb: Ct
          } = tt;
          bt = (0, ct.b)(bt);
          const Jt = null === qt && null !== Dt ? (0, Gt.i)(Dt, Ct) : qt;
          (0, Qt.d)().client.gameRecorder.recordAnimateEntity(bt, dt, Jt, Kt, Wt), (0, Ht.e)(jt).animations.animateEntity(bt, dt, qt, Kt, Wt, Dt, Ct), null !== qt || bt === jt.xG && dt === xt.e.Emote && (0, Qt.d)().client.cameraController.endTemporaryThirdPerson()
        })), tt.YB(Ct.we, (tt => {
          (0, Ft.c)(tt)
        })), tt.YB(Ct.Fd, (tt => {
          for (const jt of tt)(0, Zt.w)(jt);
          rt.k.kC("playerCosmeticsUpdated", tt, !0)
        })), tt.YB(Ct.N, (tt => {
          for (const bt of tt)(0, gt.g)(jt, bt)
        })), tt.YB(Ct.jd, (tt => {
          (0, mt.j)(jt, (0, Vt.p)(tt))
        })), tt.YB(Ct.ld, (tt => {
          ht.f[tt.Cq] ? (0, mt.j)(jt, {
            ...ht.f[tt.Cq],
            pos1: tt.pos1,
            pos2: tt.pos2
          }) : console.error(`Unknown preset id: ${tt.Cq}`)
        })), tt.YB(Ct.Bd, (tt => {
          var jt, bt;
          let {
            kb: dt,
            fb: qt,
            wb: Kt,
            Ab: Wt
          } = tt, {
            bd: Dt,
            dd: Ct
          } = null !== Wt && void 0 !== Wt ? Wt : {};
          const {
            jd: Jt
          } = null !== Wt && void 0 !== Wt ? Wt : {};
          Dt = null !== (jt = Dt) && void 0 !== jt ? jt : void 0, Ct = null !== (bt = Ct) && void 0 !== bt ? bt : void 0, "string" === typeof Jt && this.setUpQueuedEntity(Jt), (0, Qt.d)().client.gameRecorder.recordPlaySound(dt, qt, Kt, Wt), Pt.e.play((0, ut.e)(dt), qt, Jt, Dt, Ct).rate(Kt)
        })), tt.YB(Ct.Af, (tt => {
          for (const jt in tt) {
            const dt = tt[jt];
            for (const tt in dt) bt.client.meshCreator.handleParticleSystemUpdate(jt, tt, dt[tt])
          }
        }))
      }
    }
    var Lt = bt(39264),
      kt = bt(39227);
    class ft {
      constructor(tt) {
        this.BV = tt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();

        function dt() {
          return jt.lN.ddt(jt.xG)
        }
        tt.YB(Ct.Cc, (tt => {
          let {
            Iq: bt,
            Tq: dt,
            nq: qt,
            oq: Kt,
            rq: Wt,
            iq: Dt,
            Rq: Qt,
            zq: Ct,
            lq: Jt
          } = tt;
          if (!jt.lN.Vbt(bt, "itemState")) return void(0, Lt.m)(jt, bt, [Wt, Dt, Qt], dt, {
            amount: qt,
            attributes: JSON.parse(Kt),
            zq: Ct,
            size: Jt
          });
          const Vt = jt.lN.getState(bt, "itemState");
          Vt.amount = qt, Vt.zq = Ct, Vt.creationTime = Date.now(), (0, kt.setServerPosition)(jt.lN.getState(bt, "smoothToServerPos"), Wt, Dt, Qt)
        })), tt.YB(Ct.jb, (tt => {
          (0, Ht.e)(jt).setCantPickUp(tt, !0), jt.lN.Vbt(tt, "itemState") && (jt.lN.getState(tt, "itemState").zq = !0)
        })), tt.YB(Ct.fe, (tt => {
          (0, Ht.e)(jt).setCantPickUp(tt, !1), jt.lN.Vbt(tt, "itemState") && (jt.lN.getState(tt, "itemState").zq = !1)
        })), tt.YB(Ct.yd, (tt => {
          let {
            pickUpItems: jt,
            pickUpAckSeq: bt
          } = tt;
          for (const {
              name: qt,
              amount: Kt,
              attributes: Wt
            }
            of jt) dt().pickUpItem({
            name: qt,
            amount: Kt,
            typeObj: Lt.D[qt],
            attributes: Wt
          });
          (0, Qt.d)().client.inventoryPrediction.serverChangeApplied(bt)
        })), tt.YB(Ct.Se, (tt => {
          let {
            index: bt,
            name: dt,
            amount: qt,
            attributes: Kt,
            setSlotAckSeq: Wt
          } = tt;
          const Dt = jt.lN.qdt(jt.xG);
          (bt < Dt.playerInventory.numSlots || Dt.Db || Dt.inCreative) && Dt.setItemSlot(bt, dt, qt, Kt), (0, Qt.d)().client.inventoryPrediction.serverChangeApplied(Wt)
        })), tt.YB(Ct.Bc, (tt => {
          (0, Qt.d)().client.inventoryPrediction.acknowledge(tt)
        })), tt.YB(Ct.E, (tt => {
          let {
            uj: jt,
            gj: bt,
            Xj: dt,
            Ej: qt
          } = tt;
          (0, Qt.d)().client.itemDropPrediction.onActionItemDrops(jt, bt, dt, qt)
        })), tt.YB(Ct.Gb, (tt => {
          dt().clearInventory(), (0, Qt.d)().client.inventoryPrediction.serverChangeApplied(tt)
        })), tt.YB(Ct.We, (tt => {
          rt.k.kC("setSelectedInventorySlotI", tt, !0)
        })), tt.YB(Ct.vb, (tt => {
          let {
            Pq: bt,
            uq: dt,
            gq: qt,
            Xq: Kt,
            Eq: Wt,
            Fq: Dt,
            yq: Ct,
            Lq: Jt
          } = tt;
          const Vt = jt.lN.qdt(jt.xG);
          if (Dt) {
            const {
              Wb: tt,
              Vb: jt
            } = Jt;
            return (0, Qt.d)().client.inventoryPrediction.zjt(jt, (() => {
              Vt.chestRefreshed(dt, qt, Kt, Ct, tt)
            })) && rt.k.kC("chestToggleFromServer", !1, !0), void rt.k.kC("chestRefreshedFromServer")
          }(bt || Vt.Db) && (bt ? (Vt.chestOpened(dt, qt, Kt, Wt, Ct), null !== Wt && (0, Qt.d)().client.ironChestPasskeyCache.onChestOpened(Kt, Wt)) : Vt.chestClosed(), rt.k.kC("chestToggleFromServer", bt, !0))
        })), tt.YB(Ct.Zb, (tt => {
          let {
            craftingRecipeItemName: dt,
            recipesForItem: qt
          } = tt;
          dt ? bt.craftingManager.editRecipesForPlayer(jt.xG, dt, qt) : bt.craftingManager.resetAllPlayerRecipes(jt.xG), rt.k.kC("craftingRecipesEdited", {
            itemName: dt,
            recipesForItem: qt
          })
        })), tt.YB(Ct.Yd, (tt => {
          let {
            Qj: jt,
            Cj: bt,
            Jj: qt
          } = tt;
          dt().removeItemName(jt, bt), (0, Qt.d)().client.inventoryPrediction.serverChangeApplied(qt)
        })), tt.YB(Ct.Ud, (tt => {
          let {
            aj: dt
          } = tt;
          bt.craftingManager.removeRecipes(jt.xG, dt), rt.k.kC("craftingRecipesEdited", {
            itemName: dt,
            recipesForItem: []
          })
        }))
      }
    }
    var wt = bt(7407),
      At = bt(39082),
      tj = bt(365),
      jj = bt.n(tj),
      bj = bt(5274),
      dj = bt(39174),
      qj = bt(39745),
      Kj = bt(39076);
    class Wj {
      constructor(tt, jt) {
        this.BV = tt, this.setUpQueuedEntity = jt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.kf, (tt => {
          let {
            tb: bt,
            jb: qt,
            bb: Kt,
            qb: Wt
          } = tt;
          const Dt = [qt, Kt, Wt];
          jt.lN.setPosition(jt.xG, Dt), (0, dt.sendColyMessage)(Ct._g, {
            gC: bt,
            XC: bj.f
          }), rt.k.kC("localPlayerTeleported", {
            pos: Dt,
            isCorrection: !1
          })
        })), tt.YB(Ct.td, (tt => {
          let {
            xj: jt,
            hj: bt,
            Zj: dt,
            Pj: qt
          } = tt;
          this.setUpQueuedEntity(jt);
          const Kt = [bt, dt, qt];
          rt.k.kC(`otherPlayerTeleported|${jt}`, {
            pos: Kt
          })
        })), tt.YB(Ct.Jd, (tt => {
          let {
            xt: bt,
            ht: qt,
            Zt: Kt,
            Pt: Wt,
            ut: Dt,
            gt: Qt,
            Xt: Jt,
            Ft: Vt,
            Et: pt,
            kt: It
          } = tt;
          const Tt = [qt, Kt, Wt];
          jt.lN.setPosition(jt.xG, Tt);
          const nt = jt.lN.sbt(jt.xG),
            ot = jt.lN.Dk(jt.xG);
          jj().set(ot.Fy, 0, 0, 0), jj().set(ot.Ay, 0, 0, 0), jj().set(ot.Vn, Dt, Qt, Jt), ot.dL(), nt._flying = null !== It, It ? (nt.flyAccel.ft = It.ft, nt.flyAccel.wt = It.wt) : nt.flyAccel.reset(), Vt && nt.movementType === wt.p.GLIDING && (nt.yt = Vt.yt, jj().copy(nt.Lt, Vt.Lt)), (0, dt.sendColyMessage)(Ct._g, {
            gC: bt,
            XC: bj.f
          }), rt.k.kC("localPlayerTeleported", {
            pos: Tt,
            isCorrection: !0
          })
        })), tt.YB(Ct.Xe, (tt => {
          let {
            vehicleEId: jt,
            overrides: bt
          } = tt;
          (0, Qt.d)().applyRiddenVehicleSettingOverrides(jt, bt)
        })), tt.YB(Ct.Df, (tt => {
          let {
            qq: bt,
            Kq: dt,
            Wq: qt
          } = tt;
          const Kt = jt.lN.sbt(jt.xG).physicsState.type === wt.t.SLEEPING && bt === wt.t.DEFAULT;
          (0, Qt.d)().updatePositionAndPhysics(jt.xG, {
            type: bt,
            tier: dt
          }, !0, qt), Kt && (0, Qt.d)().updateHeldVehicleStatus()
        })), tt.YB(Ct.mb, (tt => {
          let {
            aK: bt,
            QK: dt
          } = tt;
          jt.lN.tdt(jt.xG).setPose(bt, dt)
        })), tt.YB(Ct.He, (tt => {
          const {
            bJ: bt,
            Gdt: dt
          } = (0, At.e)([tt[0], tt[1], tt[2]]);
          Kj.d.setLookDirection(jt, bt, dt), (0, dj.x)(bt, dt);
          const qt = jt.lN.tdt(jt.xG);
          qt && (qt.heading = bt)
        })), tt.YB(Ct.Le, (tt => {
          bt.client.cameraController.setCameraZoom(tt)
        })), tt.YB(Ct._e, (tt => {
          let {
            qd: dt,
            Kd: qt
          } = tt;
          bt.shakePlayerCamera(jt.xG, dt, qt)
        })), tt.YB(Ct.Gc, (tt => {
          jt.lN.tdt(jt.xG).jumpMultiplier.setMultiplierType("jumpEffectAmount", tt)
        })), (0, dt.onGameResetOnce)((() => {
          jt.lN.tdt(jt.xG).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), tt.YB(Ct.L, (tt => {
          jt.lN.Dk(jt.xG).applyImpulse(tt)
        })), tt.YB(Ct.Ze, (tt => {
          const bt = jt.lN.Dk(jt.xG);
          jj().set(bt.Fy, 0, 0, 0), jj().set(bt.Ay, 0, 0, 0), jj().copy(bt.Vn, tt), bt.dL()
        })), (0, dt.onGameResetOnce)((() => {
          (0, qj.setFloatingYValue)(jt.lN.getState(jt.xG, "physics"), jt.lN.W8(jt.xG), null)
        })), tt.YB(Ct.dc, (tt => {
          let {
            kK: bt,
            fK: dt,
            wK: qt
          } = tt;
          const Kt = (0, ct.b)(bt);
          if (Kt === jt.xG) {
            const tt = jt.lN.W8(jt.xG).position;
            qt ??= Math.floor(tt[1]) - 1, (0, qj.setFloatingYValue)(jt.lN.getState(jt.xG, "physics"), jt.lN.W8(jt.xG), dt ? qt : null)
          }(0, Ht.e)(jt).setFloating(Kt, dt, qt);
          const Wt = jt.lN.getState(Kt, "floating");
          Wt && (Wt.isFloating = dt, Wt.wK = dt ? qt : null)
        }))
      }
    }

    function Dj(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!tt.lN.jdt(tt.xG)) return console.log("Got resync inven but don't have inven component"), void jt.acknowledge(dt);
      Kt && console.error("Had to sync inven"), jt.zjt(dt, qt) && bt.kC("chestToggleFromServer", !1, !0), bt.kC("syncedInvenFromServer")
    }
    var aj = bt(40493),
      Qj = bt(10097),
      Cj = bt(40496),
      Jj = bt(2087);
    var Vj = bt(5262);

    function pj(tt) {
      const jt = tt.OJ;
      let bt = 0,
        qt = -1,
        Wt = -1 / 0,
        Dt = null,
        Qt = !0;
      const Jt = () => {
        if (++bt % 10 !== 0) return;
        const Jt = (0, dt.getLastReceivedPacketId)();
        if (Jt <= qt) return;
        const [Vt, pt, It] = tt.lN.zB(tt.xG), Tt = ! function(tt) {
          var jt;
          let bt = null === (jt = tt.lN.Pdt(tt.xG)) || void 0 === jt ? void 0 : jt.pI;
          if (void 0 === bt) return !1;
          const dt = new Set;
          for (; void 0 !== bt && !dt.has(bt);) {
            var qt;
            dt.add(bt);
            const jt = tt.lN.getState(bt, "smoothToServerPos"),
              Kt = Array.isArray(jt) ? null : null === jt || void 0 === jt ? void 0 : jt.serverPosition;
            if (Kt) {
              const jt = tt.lN.zB(bt);
              if (Math.abs(jt[0] - Kt[0]) > 10 || Math.abs(jt[1] - Kt[1]) > 10 || Math.abs(jt[2] - Kt[2]) > 10) return !0
            }
            bt = null === (qt = tt.lN.Pdt(bt)) || void 0 === qt ? void 0 : qt.pI
          }
          return !1
        }(tt) && function(tt, jt, bt, dt) {
          const qt = Kt.e.VJ;
          for (let Kt = 0; Kt < tt.length; Kt++) {
            const Wt = tt[Kt];
            if (!(0, Vj.i)(jt, bt, dt, Wt[0] * qt, Wt[1] * qt, Wt[2] * qt)) return !1
          }
          return !0
        }(jt.LT.dJ, Vt, pt, It), nt = null === Dt || Math.abs(Vt - Dt[0]) > 8 || Math.abs(pt - Dt[1]) > 8 || Math.abs(It - Dt[2]) > 8, ot = !Qt || nt || performance.now() - Wt >= 1e4;
        Qt = Tt, Tt && ot && (qt = Jt, Wt = performance.now(), Dt = [Vt, pt, It], (0, dt.sendColyMessage)(Ct.Fg, {
          SC: Jt
        }))
      };
      return tt.on("BJ", Jt), () => {
        tt.off("BJ", Jt)
      }
    }
    var Ij = bt(40499),
      Tj = bt(1600),
      nj = bt(3896),
      oj = bt(1945),
      rj = bt(4024),
      ij = bt(5577);
    class Rj {
      constructor(tt, jt, bt) {
        this.BV = tt, this.gameNameWithVariation = jt, this.connectionResume = bt, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        ij.e.reset(), (0, aj.e)()
      }
      startChunkReports() {
        const tt = function(tt) {
            let jt = null,
              bt = -1 / 0,
              qt = null;
            const Kt = () => {
                qt = null;
                const Kt = Math.ceil(tt.dU[0]),
                  Wt = Math.ceil(tt.dU[1]);
                jt && jt[0] === Kt && jt[1] === Wt || (jt = [Kt, Wt], bt = performance.now(), (0, dt.sendColyMessage)(Ct.Bg, {
                  ta: Kt,
                  ja: Wt
                }))
              },
              Wt = () => {
                null === qt && (qt = setTimeout(Kt, Math.max(0, bt + 250 - performance.now())))
              };
            return Kt(), tt.on("addRemoveDistanceChanged", Wt), () => {
              tt.off("addRemoveDistanceChanged", Wt), null !== qt && (clearTimeout(qt), qt = null)
            }
          }(this.BV.OJ),
          jt = pj(this.BV);
        this.stopChunkReports = () => {
          tt(), jt()
        }
      }
      restartChunkStreaming() {
        (0, dj.n)(this.BV, (0, Qt.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Ij.d)), this.startChunkReports()
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.ed, (tt => {
          it.e.applyNewClientOptions(tt)
        })), tt.YB(Ct.zd, (tt => {
          nj.e.onReceiveColyseusPing(tt)
        })), tt.YB(Ct.Me, (tt => {
          let {
            key: jt,
            value: bt
          } = tt;
          (0, Rt.setCookie)(this.gameNameWithVariation, jt, bt)
        })), tt.YB(Ct.Re, (tt => {
          rt.k.kC("setDiscordReportKey", tt)
        })), (0, dt.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), tt.YB(Ct.wc, (qt => {
          const {
            Rj: Kt,
            zj: Wt
          } = qt;
          if ((0, dt.setAdjustment)(Wt), this.connectionResume.onInitialInfo(qt.lj, qt.Bj), dt.offlineInputReplay.TY(qt.Yj), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Kt);
            try {
              null === qt.Nj && (0, Qt.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), St(jt.OJ), it.e.apply({
                shopInfo: null,
                _shopVersion: Jj.b
              });
              const bt = jt.lN.qdt(jt.xG);
              bt.Db && (bt.chestClosed(), rt.k.kC("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), rt.k.kC("initInfoReceived", tt)
            } finally {
              const tt = null === qt.Nj ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = tt, this.connectionResume.onResumeInitialInfo(qt.Nj, (() => {
                tt.endSeq = (0, Qt.d)().client.inventoryPrediction.lastActionSeq
              })), null === tt && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Kt), rt.k.kC("sessionReplayJoinTicket", qt.Mj), oj.d.markAdmitted(), (0, dj.r)(jt), rt.k.kC("loadingScreenState", "loadingPage:loadingWorld"), jt.mG = Kt, jt.lN.Vbt(jt.xG, jt.lN.names.entityName) && jt.lN.RP(jt.xG, jt.lN.names.entityName), (0, Qt.d)().setEntityName(jt.mG, (0, Qt.d)().getRawEntityName(jt.xG)), jt.WE[jt.mG] = {}, jt.lN.wZ(jt.xG, jt.lN.names.entityName), rt.k.kC("initInfoReceived", tt), this.startChunkReports(), bt.client.onServerConnectionFinalised()
        })), tt.YB(Ct.ve, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const tt = this.replayResume;
            if (this.replayResume = null, !tt) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: bt
            } = (0, Qt.d)().client, {
              sync: qt
            } = tt, Kt = new Set(dt.offlineInputReplay.takeDroppedActions());
            if (qt) {
              var Wt;
              const dt = null !== (Wt = tt.endSeq) && void 0 !== Wt ? Wt : bt.lastActionSeq;
              bt.forget((tt => tt > qt.Vb && tt <= dt || Kt.has(tt))), Dj(jt, bt, rt.k, qt.Vb, qt.load)
            } else bt.dropPending(), bt.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), tt.YB(Ct.gf, (tt => {
          let {
            Kb: bt,
            Jb: dt,
            Vb: qt
          } = tt;
          const {
            inventoryPrediction: Kt
          } = (0, Qt.d)().client, Wt = () => {
            jt.lN.qdt(jt.xG).loadFromString(bt)
          };
          this.replayResume && (this.replayResume.sync = {
            Vb: qt,
            load: Wt
          }), Dj(jt, Kt, rt.k, qt, Wt, dt)
        })), tt.YB(Ct.Od, (tt => {
          let {
            type: jt,
            location1: bt,
            location2: dt,
            location3: qt,
            score: Kt
          } = tt;
          (0, rj.logProgressionEvent)({
            type: jt,
            location1: bt,
            location2: dt,
            location3: qt,
            score: Kt
          })
        })), tt.YB(Ct.te, (tt => {
          let {
            type: jt,
            resourceType: bt,
            amount: dt,
            category: qt,
            itemName: Kt
          } = tt;
          (0, rj.logResourceEvent)({
            type: jt,
            resourceType: bt,
            amount: dt,
            category: qt,
            itemName: Kt
          })
        })), tt.YB(Ct.Qc, (tt => {
          let {
            leaveEventType: jt,
            category: bt,
            subCategory: dt,
            value: qt
          } = tt;
          (0, rj.updateLeaveValue)({
            leaveEventType: jt,
            category: bt,
            subCategory: dt,
            value: qt
          })
        })), tt.YB(Ct.Vb, (tt => {
          let {
            cat1: jt,
            cat2: bt,
            cat3: dt,
            value: qt
          } = tt;
          (0, rj.logCustomAnalyticsEvent)({
            cat1: jt,
            cat2: bt,
            cat3: dt,
            value: qt
          })
        })), tt.YB(Ct.Jc, (tt => {
          (0, Qt.d)().client.leaveGameUnwanted({
            reason: (0, Qj.c)(tt),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, Tj.navigatePreserveSearch)("/")
        })), tt.YB(Ct.Ee, (tt => {
          rt.k.kC("serverUpdating", Date.now() + tt, !0)
        })), tt.YB(Ct.cd, Cj.b), tt.YB(Ct._c, (tt => {
          console.error(`[logErrorToConsole]: ${tt}`)
        }))
      }
    }
    var zj = bt(40508),
      lj = bt(40520),
      Bj = bt(1076),
      Yj = bt(40515),
      Nj = bt(3356),
      vj = bt(4902);
    class Oj {
      constructor(tt, jt) {
        this.BV = tt, this.clientApi = jt
      }
      register(tt) {
        const jt = this.BV,
          bt = (0, Qt.d)();
        tt.YB(Ct.tb, (tt => {
          let {
            chatMsgId: jt,
            worldCodeLineId: bt,
            content: dt,
            chatterEId: qt,
            chatterObjectsToReplay: Kt
          } = tt;
          rt.k.kC("chat", {
            serverChatMsgId: jt,
            worldCodeLineId: bt,
            content: dt,
            chatterEId: qt,
            chatterObjectsToReplay: Kt
          }, !0)
        })), tt.YB(Ct.sb, (tt => {
          let {
            chatMsgId: jt
          } = tt;
          rt.k.kC("chatRemoved", jt, !0)
        })), tt.YB(Ct.of, (tt => {
          rt.k.kC("TopRightHelper", tt, !0)
        })), tt.YB(Ct.jf, (tt => {
          (0, zj.d)(tt)
        })), tt.YB(Ct.Mc, (tt => {
          let {
            category: jt,
            timeframe: bt,
            data: dt
          } = tt;
          rt.k.kC("leaderboardResponse", {
            category: jt,
            timeframe: bt,
            data: dt
          })
        })), tt.YB(Ct.cf, (() => {
          rt.k.kC("showShopTutorial", null, !0)
        })), tt.YB(Ct.Md, (tt => {
          rt.k.kC("progressBarUpdate", tt, !0)
        })), tt.YB(Ct.xc, (tt => {
          rt.k.kC("middleScreenBarInitiate", {
            duration: tt.IK,
            TK: tt.TK,
            horizBarRemOffset: tt.nK
          }, !0)
        })), tt.YB(Ct.$d, (() => {
          rt.k.kC("middleScreenBarRemove", !0)
        })), tt.YB(Ct.Qe, (tt => {
          let {
            id: jt,
            position: bt,
            style: dt,
            Lj: qt,
            Aj: Kt
          } = tt;
          rt.k.kC("setDirectionArrow", {
            id: jt,
            position: bt,
            style: dt,
            text: (0, Ct.t)(qt),
            Aj: Kt
          }, !0)
        })), tt.YB(Ct.Db, (tt => {
          let {
            id: jt
          } = tt;
          rt.k.kC("clearDirectionArrow", {
            id: jt
          }, !0)
        })), tt.YB(Ct.Sb, (tt => {
          (0, vj.onCosmeticPackGranted)(tt)
        })), tt.YB(Ct.od, (tt => {
          let {
            id: jt,
            oK: bt
          } = tt;
          const {
            type: qt,
            params: Kt
          } = (0, lj.c)(bt), Wt = {
            ...Kt
          };
          for (const dt of lj.b) dt in Wt && Wt[dt] && (Wt[dt] = (0, Ct.t)(Wt[dt]));
          ij.e.queueQTE(jt, qt, Wt).getResult().then((tt => {
            "boolean" === typeof tt && (0, dt.sendColyMessage)(Ct.Bi, {
              qteId: jt,
              qteResponse: tt
            })
          }))
        })), tt.YB(Ct.de, (tt => {
          ij.e.cancelQTE(tt)
        })), (0, dt.onGameResetOnce)((() => {
          ij.e.reset()
        })), tt.YB(Ct.sd, (tt => {
          let {
            id: jt,
            clientParameters: bt
          } = tt;
          (0, aj.h)(jt, bt)
        })), tt.YB(Ct.ee, (tt => {
          (0, aj.k)(tt)
        })), tt.YB(Ct.tf, (tt => {
          let {
            text: jt,
            id: bt,
            destructive: qt
          } = tt;
          (0, aj.l)(bt, jt, qt, (tt => {
            (0, dt.sendColyMessage)(Ct.$j, {
              rW: bt,
              iW: tt,
              RW: 5
            })
          }))
        })), tt.YB(Ct.ud, (tt => {
          let {
            info: jt
          } = tt;
          rt.k.kC("overShopInfo", jt, !0)
        })), tt.YB(Ct.nc, (tt => {
          let {
            mj: bt,
            ej: dt
          } = tt;
          this.clientApi.openShop(jt.xG, bt, dt)
        })), tt.YB(Ct.jc, (tt => {
          let {
            FK: jt,
            yK: bt,
            LK: dt
          } = tt;
          rt.k.kC("flyingMiddleMessage", {
            content: (0, Ct.t)(jt),
            yK: bt,
            LK: dt
          }, !0)
        })), tt.YB(Ct.Kf, (tt => {
          const jt = tt === Bj.g ? null : {
            message: `Currently loaded as variation: ${tt}`,
            type: "Warning"
          };
          rt.k.kC("showPermanentBottomMessage", jt, !0)
        })), tt.YB(Ct.oc, (tt => {
          let {
            messageType: jt,
            data: dt
          } = tt;
          (0, Yj.e)(jt) ? (0, Yj.d)(jt, dt) : ("freeCamPerms" === jt && bt.client.freeCameraController.setPerms(dt.key, dt.value), bt.client.triggerGameCallback("onReceivedMessageFromServer", jt, dt))
        })), tt.YB(Ct.Kb, Nj.k)
      }
    }
    class Sj {
      constructor(tt, jt, bt, dt) {
        this.gameNameWithVariation = tt, this.BV = bt, this.connectionResume = dt, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new lt.b(jt, this.BV)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, dt.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      hJt(tt) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new lt.b(tt, this.BV), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(tt, jt) {
        const bt = this.BV,
          dt = tt => {
            this.stateReplicationHandler.setUpIfQueued(tt)
          };
        new Rj(bt, this.gameNameWithVariation, this.connectionResume).register(tt), new Mt(bt).register(tt), new ft(bt).register(tt), new Ut(bt, dt).register(tt), new yt(bt, dt).register(tt), new Oj(bt, jt).register(tt), new Wj(bt, dt).register(tt)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Mj = bt(40524),
      Hj = bt(40527),
      cj = bt(684),
      sj = bt(1908);
    class mj {
      constructor(tt, jt, bt, dt) {
        this.msgHandler = bt, this.listener = dt, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Mj.c({
          reconnect: tt,
          isLive: () => dt.isLive(),
          onReconnected: tt => {
            this.resumeOnRoom(tt)
          },
          onGaveUp: (tt, jt) => {
            dt.onGaveUp(tt, jt)
          },
          freeze: jt,
          releaseSeat: jt => {
            tt(jt).then((tt => {
              tt.leave(!0)
            }), (tt => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", tt)
            }))
          }
        })
      }
      onInitialInfo(tt, jt) {
        this.session.onInitialInfo(tt, jt)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(tt, jt) {
        if (this.session.onResuming(), null === tt) {
          try {
            (0, Qt.d)().client.itemDropPrediction.reset()
          } catch (bt) {
            console.error("Error dropping the item drop predictions on resuming", bt)
          }
          return dt.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, Qt.d)().client.itemDropPrediction.onResumeReplayOffered(), dt.offlineInputReplay.replayFrom(tt.Oj, jt)
      }
      onResumed(tt) {
        this.setSuspended(!1), (0, dt.resendBeacons)();
        try {
          tt()
        } catch (jt) {
          console.error("Error completing the resume", jt)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(tt) {
        const jt = (0, cj.onVisitSessionGameServerConnected)((() => tt.connection.isOpen));
        tt.uB(jt);
        const bt = new Hj.c((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(tt, "silent"), tt.leave(!1))
        }));
        tt.onStateChange((() => {
          bt.heard()
        }));
        const dt = jt => {
          jt.persisted || tt.leave(!0)
        };
        window.addEventListener("pagehide", dt), tt.uB(((jt, bt) => {
          if (tt === this.attachedRoom && this.listener.isLive()) return (0, Kt.h)(jt) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${jt}, reconnecting`), this.listener.onDropped(jt, bt), void this.onConnectionDropped(tt, String(jt))) : void this.listener.onRoomLeft(jt, bt)
        })), this.attachedRoom = tt, this.detachRoomListeners = () => {
          jt(), bt.dispose(), window.removeEventListener("pagehide", dt)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(tt) {
        tt !== this.suspended && (this.suspended = tt, (0, dt.setConnectionSuspended)(tt), (0, Qt.d)().client.itemDropPrediction.setSuspended(tt))
      }
      detachRoom() {
        var tt;
        null === (tt = this.detachRoomListeners) || void 0 === tt || tt.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(tt, jt) {
        (0, sj.reportClientError)("disconnect", "Left room", jt), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), dt.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(tt.reconnectionToken)
      }
      resumeOnRoom(tt) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), tt.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Ft.t)(), dt.offlineInputReplay.onConnectionReplaced(), this.msgHandler.hJt(tt), this.listener.onReconnected(tt), this.attachRoom(tt)
      }
    }
    var ej = bt(2461),
      Uj = bt(2464),
      Gj = bt(1403),
      xj = bt(1340),
      hj = bt(5465),
      Zj = bt(4381),
      Pj = bt(1344),
      uj = bt(39202),
      gj = bt(40534),
      Xj = bt(10105),
      Ej = bt(40542),
      Fj = bt(1226),
      yj = bt(37988),
      Lj = bt(40548),
      kj = bt(1857),
      fj = bt(3903),
      wj = bt(1590);

    function Aj(tt) {
      var jt, bt;
      if ("object" !== typeof tt || null === tt) return {
        errType: typeof tt
      };
      const dt = tt;
      return {
        errType: null !== (jt = null === (bt = tt.constructor) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : "",
        errName: "string" === typeof dt.name ? dt.name : "",
        eventType: "string" === typeof dt.type ? dt.type : "",
        errStack: "string" === typeof dt.stack ? dt.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function tb(tt) {
      if ("undefined" !== typeof ProgressEvent && tt instanceof ProgressEvent) return !0;
      if (!(tt instanceof Error)) return !1;
      const jt = tt.code;
      return "ServerError" === tt.name && void 0 === jt || "AbortError" === tt.name || "seat reservation expired." === tt.message || "early_leave" === tt.message
    }(0, nt.m)((tt => {
      (0, sj.reportClientError)("wasm_net", tt)
    }));
    let jb = !0;

    function bb() {
      jb = !1
    }
    class db {
      constructor(tt) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.BV = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = tt.gameNameWithVariation, this.lobbyName = tt.lobbyName, this.colyClient = tt.colyClient, this.userContext = tt.userContext
      }
      async connectToServer(tt, jt, bt) {
        it.e.reset(), tt.WE = {
          [tt.xG]: {}
        }, tt.mG = void 0, (0, Ft.t)(), (0, Qt.d)().removeAllEntityNames(), (0, Qt.d)().setEntityName(tt.xG, this.userContext.getPlayerName()), (0, Gj.s)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, kj.d)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Wt = performance.now();
        bt.aborted || (0, xj.w)("wasm_core_ready", Wt);
        const Dt = (0, Ej.g)(this.userContext, (() => {
          const {
            roomName: dt,
            joinOptions: qt
          } = (0, zt.f)(this.userContext, this.gameNameWithVariation, this.lobbyName, jt, (tt => Zj.e.isUsingCustomGameTexturePack(tt)));
          return qt.joinAdHold = this.joinAdHold, qt.renderBackend = (0, fj.e)(tt.zJ), (0, gj.c)((() => this.colyClient.joinOrCreateUntil(bt, dt, qt)), bt)
        }));
        return rt.k.kC("loadingScreenState", "loadingPage:joiningLobby"), await Dt.then((jt => {
          if (this.joinedAt = performance.now(), (0, xj.w)("wasm_joined", this.joinedAt), this.BV = tt, this.joinAdHold) {
            const tt = (0, kj.m)((() => {
              jt.send(qt.g), (0, xj.r)(), oj.d.markJoinAdEnded()
            }));
            jt.uB(tt), (0, dt.onGameResetOnce)(tt)
          }
          const bt = new ot(jt);
          this.connectionResume = new mj((tt => this.colyClient.reconnect(tt)), (jt => {
            tt.jU(jt)
          }), bt, {
            isLive: () => (0, Qt.d)().client.getMsgHandler() === bt,
            onDropped: (tt, jt) => {
              (0, Uj.h)(tt) || this.logUnrecognisedConnectionLoss(tt, void 0, {
                site: "drop",
                closeReason: null !== jt && void 0 !== jt ? jt : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (tt, jt) => {
              this.onRoomLeft(tt, jt)
            },
            onReconnected: tt => {
              this.incomingMsgInitialisor.hJt(tt), this.checkSendPath = (0, uj.e)(bt, tt, nt.o)
            },
            onGaveUp: (tt, jt) => {
              this.onResumeGaveUp(tt, jt)
            }
          }), this.connectionResume.attachRoom(jt), (0, dt.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Kt = bt.send,
            Wt = bt.YB,
            Dt = bt.aqt.send,
            Ct = bt.aqt.YB,
            Jt = bt.GJt;
          this.checkSendPath = (0, uj.e)(bt, jt, nt.o);
          const Vt = setInterval((() => {
            Kt === bt.send && Wt === bt.YB && Dt === bt.aqt.send && Ct === bt.aqt.YB && Jt === bt.GJt || bb(), this.checkSendPath()
          }), 1e4);
          return (0, dt.onGameResetOnce)((() => {
            clearInterval(Vt)
          })), {
            success: !0,
            successDetails: bt
          }
        })).catch((jt => {
          if (bt.aborted && jt === (0, Fj.h)(bt)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (jt instanceof yj.g) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: jt.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Lj.d)(jt, jt.leg)
            }
          };
          tt.RT(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${jt.code}\n`, jt);
          const dt = jt.code;
          return dt === Kt.b.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Kt.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(dt, jt.message, {
                site: "join",
                sinceJoinStart: (0, Uj.d)(performance.now() - Wt),
                ...Aj(jt)
              }, tb(jt)),
              rematch: (0, gj.b)(jt),
              gameRefused: (0, Xj.e)(jt),
              joinFailure: (0, Lj.d)(jt, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(tt, jt, bt) {
        rt.k.kC("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new Sj(this.gameNameWithVariation, jt.aqt, tt, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const qt = jt.gJt();
        this.incomingMsgInitialisor.setupOnMessageListeners(qt, bt), (0, dt.onConnectionToServerReady)(qt, jt), this.joinAdHold && oj.d.markAdmissionAwaited(), qt.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(tt, jt) {
        (0, Pj.zT)(new Error("Reconnect failed"), {
          ...(0, ej.r)(jt),
          game: this.gameNameWithVariation
        }), (0, sj.reportClientError)("disconnect", "Reconnect failed", jt.reason), (0, Qt.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !tt,
          canPlayAgain: tt,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, Tj.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, Uj.d)(performance.now() - this.joinedAt)
      }
      onRoomLeft(tt, jt) {
        var bt;
        if (tt === Kt.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${tt}`), tt === Kt.b.serverUpdating.code) return (0, sj.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, Qt.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.BV.RT(`Kicked from server with code ${tt}`, new Error);
        const dt = Object.keys(Kt.b).find((jt => Kt.b[jt].code === tt));
        (0, sj.reportClientError)("disconnect", "Left room", null !== dt && void 0 !== dt ? dt : String(tt)), wj.c.leftGame(this.gameNameWithVariation, tt);
        const qt = this.onConnectionToServerLost(tt, void 0, {
          site: "leave",
          closeReason: null !== jt && void 0 !== jt ? jt : "",
          sinceJoined: this.sinceJoined()
        });
        (0, Qt.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${qt.reason}`,
          canReconnect: qt.canReconnect,
          requiresRefresh: qt.requiresRefresh,
          automaticallyReconnect: null !== (bt = qt.automaticallyReconnect) && void 0 !== bt && bt
        }), (0, Tj.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, hj.A)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, Tj.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(tt, jt, bt) {
        var dt;
        let qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (dt = jt) && void 0 !== dt && dt.endsWith(Kt.j) && (this.userContext.invalidateTrafficCode(), jt = jt.replace(Kt.j, "")), tt === Kt.b.outdatedVersion.code) return console.error("Outdated client with version ", Wt.c, ", refreshing page"), (0, Rt.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (tt === Kt.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Rt.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Wt in Kt.b) {
          const {
            code: bt,
            text: dt,
            canReconnect: qt
          } = Kt.b[Wt];
          if (bt === tt) {
            console.log("matched known error", tt, "leaving game");
            return {
              reason: "" !== dt ? dt : jt || `Code: ${tt}`,
              requiresRefresh: !1,
              canReconnect: qt,
              automaticallyReconnect: bt === Kt.b.customGameUpdated.code || bt === Kt.b.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, Uj.e)(tt) || qt ? console.warn("Connection lost", tt, jt) : this.logUnrecognisedConnectionLoss(tt, jt, bt), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${tt}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: qt ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(tt, jt, bt) {
        (0, Pj.zT)(new Error("Unrecognised connection loss"), {
          code: String(tt),
          cause: null !== jt && void 0 !== jt ? jt : "",
          ...bt,
          game: this.gameNameWithVariation,
          ...(0, Uj.j)()
        })
      }
    }
  },
  40469: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => yb,
      e: () => td
    });
    var dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, Pt, ut, gt, Xt, Et, Ft, yt, Lt, kt, ft, wt, At, tj, jj, bj, dj, qj, Kj, Wj, Dj, aj, Qj, Cj, Jj, Vj, pj, Ij, Tj, nj, oj, rj, ij, Rj, zj, lj, Bj, Yj, Nj, vj, Oj, Sj, Mj, Hj, cj, sj, mj, ej, Uj, Gj, xj, hj, Zj, Pj, uj, gj, Xj, Ej, Fj, yj, Lj, kj, fj, wj, Aj = bt(19),
      tb = bt(38610),
      jb = bt(40477),
      bb = bt(40479),
      db = bt(10315),
      qb = bt(637),
      Kb = bt(635),
      Wb = bt(37864);
    let Db = (dt = (0, db.type)("number"), qt = (0, db.type)("number"), Kt = (0, db.type)("number"), Wt = (0, db.type)("number"), Dt = (0, db.type)("number"), Qt = (0, db.type)("number"), Ct = (0, db.type)("string"), Jt = class extends db.Schema {
        constructor() {
          super(...arguments), (0, jb.d)(this, "id", Vt, this), (0, jb.d)(this, "amount", pt, this), (0, jb.d)(this, "x", It, this), (0, jb.d)(this, "y", Tt, this), (0, jb.d)(this, "z", nt, this), (0, jb.d)(this, "size", ot, this), (0, jb.d)(this, "attributes", rt, this)
        }
      }, Vt = (0, bb.d)(Jt.prototype, "id", [dt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), pt = (0, bb.d)(Jt.prototype, "amount", [qt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), It = (0, bb.d)(Jt.prototype, "x", [Kt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Tt = (0, bb.d)(Jt.prototype, "y", [Wt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), nt = (0, bb.d)(Jt.prototype, "z", [Dt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ot = (0, bb.d)(Jt.prototype, "size", [Qt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), rt = (0, bb.d)(Jt.prototype, "attributes", [Ct], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Jt),
      ab = (it = (0, db.type)("string"), Rt = (0, db.type)("string"), zt = class extends db.Schema {
        constructor() {
          super(...arguments), (0, jb.d)(this, "itemName", lt, this), (0, jb.d)(this, "enchantmentTier", Bt, this)
        }
      }, lt = (0, bb.d)(zt.prototype, "itemName", [it], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Bt = (0, bb.d)(zt.prototype, "enchantmentTier", [Rt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), zt),
      Qb = (Yt = (0, db.type)("string"), Nt = (0, db.type)("string"), vt = (0, db.type)("number"), Ot = (0, db.type)("number"), St = (0, db.type)("number"), Mt = (0, db.type)("float32"), Ht = (0, db.type)("float32"), ct = (0, db.type)("float32"), st = (0, db.type)("string"), mt = (0, db.type)(["number"]), et = (0, db.type)("boolean"), Ut = class extends db.Schema {
        constructor() {
          super(...arguments), (0, jb.d)(this, "type", Gt, this), (0, jb.d)(this, "name", xt, this), (0, jb.d)(this, "x", ht, this), (0, jb.d)(this, "y", Zt, this), (0, jb.d)(this, "z", Pt, this), (0, jb.d)(this, "xRotation", ut, this), (0, jb.d)(this, "yRotation", gt, this), (0, jb.d)(this, "zRotation", Xt, this), (0, jb.d)(this, "followingEId", Et, this), (0, jb.d)(this, "followingOffset", Ft, this), (0, jb.d)(this, "shouldMatchFollowingEntityRotation", yt, this)
        }
      }, Gt = (0, bb.d)(Ut.prototype, "type", [Yt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), xt = (0, bb.d)(Ut.prototype, "name", [Nt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), ht = (0, bb.d)(Ut.prototype, "x", [vt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Zt = (0, bb.d)(Ut.prototype, "y", [Ot], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Pt = (0, bb.d)(Ut.prototype, "z", [St], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ut = (0, bb.d)(Ut.prototype, "xRotation", [Mt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gt = (0, bb.d)(Ut.prototype, "yRotation", [Ht], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Xt = (0, bb.d)(Ut.prototype, "zRotation", [ct], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Et = (0, bb.d)(Ut.prototype, "followingEId", [st], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ft = (0, bb.d)(Ut.prototype, "followingOffset", [mt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new db.ArraySchema(0, 0, 0)
        }
      }), yt = (0, bb.d)(Ut.prototype, "shouldMatchFollowingEntityRotation", [et], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Ut),
      Cb = (Lt = (0, db.type)("float32"), kt = (0, db.type)("float32"), ft = (0, db.type)("boolean"), wt = (0, db.type)("boolean"), At = (0, db.type)("float32"), tj = (0, db.type)("boolean"), jj = (0, db.type)("string"), bj = (0, db.type)("string"), dj = (0, db.type)("string"), qj = (0, db.type)("string"), Kj = (0, db.type)(["number"]), Wj = (0, db.type)("number"), Dj = (0, db.type)({
        map: ab
      }), aj = class extends Qb {
        constructor() {
          super(...arguments), (0, jb.d)(this, "scale", Qj, this), (0, jb.d)(this, "speed", Cj, this), (0, jb.d)(this, "jumping", Jj, this), (0, jb.d)(this, "crouching", Vj, this), (0, jb.d)(this, "cameraPitch", pj, this), (0, jb.d)(this, "armSwinging", Ij, this), (0, jb.d)(this, "heldItemName", Tj, this), (0, jb.d)(this, "heldItemEnchantmentTier", nj, this), (0, jb.d)(this, "pose", oj, this), (0, jb.d)(this, "ridingVehicleEId", rj, this), (0, jb.d)(this, "meshOffset", ij, this), (0, jb.d)(this, "baseRenderHeading", Rj, this), (0, jb.d)(this, "armour", zj, this)
        }
      }, Qj = (0, bb.d)(aj.prototype, "scale", [Lt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Cj = (0, bb.d)(aj.prototype, "speed", [kt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Jj = (0, bb.d)(aj.prototype, "jumping", [ft], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Vj = (0, bb.d)(aj.prototype, "crouching", [wt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), pj = (0, bb.d)(aj.prototype, "cameraPitch", [At], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ij = (0, bb.d)(aj.prototype, "armSwinging", [tj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Tj = (0, bb.d)(aj.prototype, "heldItemName", [jj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), nj = (0, bb.d)(aj.prototype, "heldItemEnchantmentTier", [bj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), oj = (0, bb.d)(aj.prototype, "pose", [dj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), rj = (0, bb.d)(aj.prototype, "ridingVehicleEId", [qj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ij = (0, bb.d)(aj.prototype, "meshOffset", [Kj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new db.ArraySchema(0, 0, 0)
        }
      }), Rj = (0, bb.d)(aj.prototype, "baseRenderHeading", [Wj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zj = (0, bb.d)(aj.prototype, "armour", [Dj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new db.MapSchema
        }
      }), aj),
      Jb = (lj = (0, db.type)("string"), Bj = (0, db.type)("string"), Yj = (0, db.type)("string"), Nj = (0, db.type)("uint8"), vj = class extends Cb {
        constructor() {
          super(...arguments), (0, jb.d)(this, "variation", Oj, this), (0, jb.d)(this, "ownerDbId", Sj, this), (0, jb.d)(this, "metaInfo", Mj, this), (0, jb.d)(this, "aiState", Hj, this)
        }
      }, Oj = (0, bb.d)(vj.prototype, "variation", [lj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), Sj = (0, bb.d)(vj.prototype, "ownerDbId", [Bj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Mj = (0, bb.d)(vj.prototype, "metaInfo", [Yj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Hj = (0, bb.d)(vj.prototype, "aiState", [Nj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vj);
    cj = (0, db.type)("string"), sj = (0, db.type)("string"), mj = (0, db.type)("string"), ej = (0, db.type)("string"), Uj = class extends Qb {
      constructor() {
        super(...arguments), (0, jb.d)(this, "meshKind", Gj, this), (0, jb.d)(this, "meshOpts", xj, this), (0, jb.d)(this, "pose", hj, this), (0, jb.d)(this, "leaderboardTop", Zj, this)
      }
    }, Gj = (0, bb.d)(Uj.prototype, "meshKind", [cj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), xj = (0, bb.d)(Uj.prototype, "meshOpts", [sj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), hj = (0, bb.d)(Uj.prototype, "pose", [mj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Zj = (0, bb.d)(Uj.prototype, "leaderboardTop", [ej], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Vb(tt) {
      return Object.keys(db.Metadata.getFields(tt))
    }
    const pb = Vb(Jb);
    for (const jd of qb.v)
      if (!pb.includes(jd)) throw new Error(`Mob Schema is missing a networked property: "${jd}"`);
    const Ib = Vb((Pj = (0, db.type)("string"), uj = (0, db.type)("float32"), gj = (0, db.type)("float32"), Xj = (0, db.type)("float32"), Ej = (0, db.type)("float32"), Fj = class extends Qb {
      constructor() {
        super(...arguments), (0, jb.d)(this, "soundName", yj, this), (0, jb.d)(this, "volume", Lj, this), (0, jb.d)(this, "refDistance", kj, this), (0, jb.d)(this, "maxHearDist", fj, this), (0, jb.d)(this, "rate", wj, this)
      }
    }, yj = (0, bb.d)(Fj.prototype, "soundName", [Pj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), Lj = (0, bb.d)(Fj.prototype, "volume", [uj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), kj = (0, bb.d)(Fj.prototype, "refDistance", [gj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Wb.k
      }
    }), fj = (0, bb.d)(Fj.prototype, "maxHearDist", [Xj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Wb.e
      }
    }), wj = (0, bb.d)(Fj.prototype, "rate", [Ej], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Fj));
    for (const jd of Kb.h)
      if (!Ib.includes(jd)) throw new Error(`AudioEntity Schema is missing a replicated property: "${jd}"`);
    var Tb = bt(39895),
      nb = bt(1261),
      ob = bt(645),
      rb = bt(39719),
      ib = bt(2957),
      Rb = bt(348),
      zb = bt(38660),
      lb = bt(39614),
      Bb = bt(3099),
      Yb = bt(38636),
      Nb = bt(39927),
      vb = bt(39063),
      Ob = bt(365),
      Sb = bt.n(Ob),
      Mb = bt(39439),
      Hb = bt(38529),
      cb = bt(39597),
      sb = bt(39639);
    class mb {
      constructor(tt, jt) {
        this.bloxd = tt, this.eId = jt, this.BV = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.iI = !1, this.BV = tt.BV
      }
      initClient(tt) {
        var jt, bt, dt;
        this.colyseusEntity = tt, this.meshKind = tt.meshKind, this.meshOpts = tt.meshOpts, this.leaderboardTop = tt.leaderboardTop, this.BV.lN.add([tt.x, tt.y, tt.z], 1, 1, null, null, !1, !1, this.eId), this.BV.lN.wZ(this.eId, "smoothToServerPos");
        const qt = "Person" === this.meshKind;
        this.BV.lN.wZ(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...qt ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: qt ? [{
            nodeName: "HeadMesh",
            softTolerance: Nb.m,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = Aj.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (tt => {
          this.updateHidingMeshMgr()
        }));
        const Kt = () => {
          const tt = this.BV.lN.ybt(this.eId);
          if (!tt) return;
          const jt = (0, vb.g)(this.eId);
          if ("number" === typeof tt.iZ) {
            var bt, dt, qt, Kt;
            const Wt = null === (bt = (0, Bb.n)("head", null === (qt = this.getSpec()) || void 0 === qt || null === (Kt = qt.opts.textures) || void 0 === Kt ? void 0 : Kt.head)) || void 0 === bt || null === (dt = bt.personModel) || void 0 === dt ? void 0 : dt.fullBody;
            return this.BV.zJ.bZ.setPickable(tt.iZ, jt && !Wt), void(0, Hb.updatePersonAttachmentPickability)(this.BV, this.eId, jt)
          }
          const Wt = tt.mesh;
          if (Wt)
            for (const Dt of [Wt, ...Wt.getChildMeshes(!1)]) "ZT" in Dt && !Dt.name.startsWith("Cape|") && (Dt.ZT = jt)
        };
        this.canAttackSub = Aj.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Kt), this.interactableSub = Aj.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, Kt), this.overlayColourSub = Aj.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (tt => {
          this.updateOverlayColour(tt)
        })), this.opacitySub = Aj.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (tt => {
          this.updateOpacity(tt)
        })), this.zIndexSub = Aj.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (tt => {
          this.updateZIndex(tt)
        }));
        const Wt = this.BV.WE[this.BV.xG][this.eId];
        this.updateOverlayColour(null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.overlayColour) && void 0 !== jt ? jt : null), this.updateOpacity(null !== (bt = null === Wt || void 0 === Wt ? void 0 : Wt.opacity) && void 0 !== bt ? bt : 1), this.updateZIndex(null !== (dt = null === Wt || void 0 === Wt ? void 0 : Wt.zIndex) && void 0 !== dt ? dt : 0), this.multilineTextBoxSub = (0, Yb.u)(this.BV, this.eId)
      }
      onChangeClient(tt, jt) {
        if ("xRotation" === tt || "yRotation" === tt || "zRotation" === tt)(0, Yb.y)(this.BV, this.eId, tt, jt);
        else if ("pose" === tt) {
          const tt = this.BV.lN.tdt(this.eId);
          tt && (tt.pose = jt || "standing")
        } else "meshKind" === tt || "meshOpts" === tt ? (this[tt] = jt, this.queueMeshRebuild()) : "name" === tt && "" !== jt ? this.updateHidingMeshMgr() : "leaderboardTop" === tt && (this.leaderboardTop = jt, Aj.k.kC(`leaderboardTop|${this.eId}`, jt))
      }
      disposeClient() {
        this.iI = !0, this.BV.lN.deleteEntity(this.eId), Aj.k.unsubscribe(this.canSeeSub), Aj.k.unsubscribe(this.canAttackSub), Aj.k.unsubscribe(this.interactableSub), Aj.k.unsubscribe(this.overlayColourSub), Aj.k.unsubscribe(this.opacitySub), Aj.k.unsubscribe(this.zIndexSub), Aj.k.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var tt, jt;
        return {
          canSee: null !== (tt = null === (jt = this.BV.WE[this.BV.xG][this.eId]) || void 0 === jt ? void 0 : jt.canSee) && void 0 !== tt && tt,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var tt, jt, bt;
        const {
          BV: dt
        } = this, {
          lN: qt
        } = dt, Kt = this.getCurrentHidingMeshMgrState();
        if ((0, Rb.he)(this.previousHidingMeshManagerState, Kt)) return;
        if (this.previousHidingMeshManagerState = Kt, qt.RP(this.eId, "hidingMeshManager"), null === (tt = dt.WE[dt.xG][this.eId]) || void 0 === tt || !tt.canSee) return;
        const Wt = this.getSpec();
        if (!Wt) return;
        const {
          type: Dt,
          opts: Qt
        } = Wt;
        "Person" === Dt && (Qt.textures = (0, Bb.q)(Qt.textures)), Qt.eId = this.eId, qt.wZ(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var tt, jt, bt;
            "Leaderboard" === Dt && (Qt.leaderboardTop = this.leaderboardTop);
            const Kt = this.bloxd.client.meshCreator.getEntityMesh(Dt, Qt, (tt => {
              var jt, bt;
              if ("number" === typeof tt) {
                var qt, Kt, Wt;
                const jt = dt.zJ.bZ;
                jt.setEntityId(tt, this.eId);
                const bt = "Person" === Dt && (null === (qt = (0, Bb.n)("head", null === (Wt = Qt.textures) || void 0 === Wt ? void 0 : Wt.head)) || void 0 === qt || null === (Kt = qt.personModel) || void 0 === Kt ? void 0 : Kt.fullBody);
                return void jt.setPickable(tt, (0, vb.g)(this.eId) && !bt)
              }
              const Ct = tt;
              for (const Dt of [Ct, ...Ct.getChildMeshes(!1)]) void 0 === Dt.ZT || Dt.name.startsWith("Cape|") || (Dt.ZT = (0, vb.g)(this.eId), Dt.metadata ??= new dt.zJ.PT, Dt.metadata.eId = this.eId);
              this.updateOpacity(null !== (jt = null === (bt = dt.WE[dt.xG][this.eId]) || void 0 === bt ? void 0 : bt.opacity) && void 0 !== jt ? jt : 1)
            }));
            if (!Kt) return;
            const {
              iZ: Wt,
              mesh: Ct,
              meshOffset: Jt,
              nameYOffset: Vt,
              modelLoaded: pt
            } = Kt;
            null === pt || void 0 === pt || pt.then((() => {
              var tt;
              (null === (tt = qt.ybt(this.eId)) || void 0 === tt ? void 0 : tt.mesh) === Ct && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const It = null === Wt ? null : dt.zJ.bZ.Nqt(Wt, 0);
            if (qt.wZ(this.eId, qt.names.mesh, {
                iZ: Wt,
                pqt: It,
                mesh: Ct,
                TQt: !1,
                nQt: "Leaderboard" !== Dt,
                offset: Jt.slice(),
                IQt: "ParticleEmitter" === Dt && Qt.followTargetMeshOffset ? tt => {
                  var jt;
                  Sb().copy(tt, Jt);
                  const bt = null === (jt = qt.Pdt(this.eId)) || void 0 === jt ? void 0 : jt.pI,
                    dt = void 0 === bt ? null : qt.tdt(bt);
                  if (dt) {
                    var Kt, Wt;
                    const jt = this.bloxd.getEntityHeading(null !== (Kt = dt.ridingVehicleEId) && void 0 !== Kt ? Kt : bt, !0),
                      qt = Math.sin(jt),
                      Dt = Math.cos(jt);
                    tt[0] += dt.meshOffset[0] * Dt + dt.meshOffset[2] * qt, tt[1] += dt.meshOffset[1], tt[2] += dt.meshOffset[2] * Dt - dt.meshOffset[0] * qt;
                    const Qt = null !== (Wt = dt.ridingVehicleEId) && void 0 !== Wt ? Wt : null;
                    null !== Qt && (0, sb.d)(this.BV, Qt, tt)
                  }
                } : null
              }), "Person" === Dt) {
              var Tt, nt, ot, rt;
              qt.wZ(this.eId, qt.names.meshAttachments, {
                personFullBody: null !== (Tt = null === (nt = (0, Bb.n)("head", null === (rt = Qt.textures) || void 0 === rt ? void 0 : rt.head)) || void 0 === nt || null === (ot = nt.personModel) || void 0 === ot ? void 0 : ot.fullBody) && void 0 !== Tt && Tt
              });
              for (const tt of nb.t) {
                var it, Rt, zt;
                const jt = null === (it = Qt.textures) || void 0 === it ? void 0 : it[tt];
                jt && null !== (Rt = (0, Bb.n)(tt, jt)) && void 0 !== Rt && null !== (zt = Rt.attachments) && void 0 !== zt && zt.length && lb.b.Player.meshApi.updatePlayerCosmetic(this.eId, Wt, tt, jt)
              }
              qt.wZ(this.eId, qt.names.moveState), qt.wZ(this.eId, "updateWalkingState", {
                iZ: Wt,
                pqt: It,
                walkingLegSwingDuration: Nb.t
              }), qt.wZ(this.eId, "humanoidMesh", {
                iZ: Wt,
                pqt: It,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), qt.wZ(this.eId, "animator", {
                iZ: Wt,
                pqt: It,
                modelLifeformType: "Player"
              }), cb.g.hasAnimation("Person") && qt.wZ(this.eId, "rigAnimation", {
                target: "Person",
                iZ: Wt
              }), qt.tdt(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Dt && null !== Wt) {
              qt.wZ(this.eId, "animator", {
                iZ: Wt,
                pqt: It,
                modelLifeformType: null
              });
              const tt = (0, rb.t)(Qt.blockName);
              null !== tt && qt.wZ(this.eId, "rigAnimation", {
                target: tt,
                iZ: Wt
              })
            }
            qt.xQt(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Vt
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === Qt.autoRotate && (qt.RP(this.eId, "meshRotation"), qt.wZ(this.eId, "autoRotate"));
            const {
              lineToEId: lt
            } = Qt;
            (0, ob.C)(lt) || qt.wZ(this.eId, "lineToEntity", {
              lineToEId: lt
            });
            const Bt = dt.WE[dt.xG][this.eId];
            this.updateOverlayColour(null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.overlayColour) && void 0 !== tt ? tt : null), this.updateOpacity(null !== (jt = null === Bt || void 0 === Bt ? void 0 : Bt.opacity) && void 0 !== jt ? jt : 1), this.updateZIndex(null !== (bt = null === Bt || void 0 === Bt ? void 0 : Bt.zIndex) && void 0 !== bt ? bt : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Dt && "BloxdBlock" !== Dt || qt.RP(this.eId, "rigAnimation"), qt.RP(this.eId, qt.names.mesh), qt.Vbt(this.eId, qt.names.meshAttachments) && qt.RP(this.eId, qt.names.meshAttachments), qt.RP(this.eId, "entityName"), qt.RP(this.eId, "autoRotate"), qt.RP(this.eId, "lineToEntity"), "Person" === Dt ? (qt.RP(this.eId, qt.names.moveState), qt.RP(this.eId, "updateWalkingState"), qt.RP(this.eId, "humanoidMesh"), qt.RP(this.eId, "animator")) : "BloxdBlock" === Dt && qt.RP(this.eId, "animator")
          },
          hideDist: null !== (jt = Qt.hideDist) && void 0 !== jt ? jt : 80,
          movingHideDist: null !== (bt = Qt.hideDist) && void 0 !== bt ? bt : 120,
          displayOutsideLoadedChunk: Qt.hideDist > 100,
          immediatelyUpdate: !0,
          FC: "BloxdBlock" === Dt ? Qt.blockName : Dt
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.iI || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, ib.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(tt) {
        var jt, bt;
        if ("Person" !== this.meshKind) return;
        let dt = new zb.d(0, 0, 0, 0);
        if (null !== tt) {
          const jt = (0, Rb.X)(tt);
          dt = new zb.d(jt[0] / 255, jt[1] / 255, jt[2] / 255, .5)
        }
        const qt = null !== (jt = null === (bt = this.BV.lN.ybt(this.eId)) || void 0 === bt ? void 0 : bt.iZ) && void 0 !== jt ? jt : null;
        null !== qt && lb.b.Player.meshApi.updateMeshOverlayColour(qt, dt)
      }
      updateZIndex(tt) {
        var jt;
        if ("Person" !== this.meshKind) return;
        const bt = null === (jt = this.BV.lN.ybt(this.eId)) || void 0 === jt ? void 0 : jt.iZ;
        "number" === typeof bt && this.BV.zJ.bZ.setRenderingGroupId(bt, tt)
      }
      updateOpacity(tt) {
        const jt = this.BV.lN.ybt(this.eId);
        jt && ("number" !== typeof jt.iZ ? jt.mesh && "ParticleEmitter" !== this.meshKind && (0, Mb.d)(jt.mesh, tt) : lb.b.Player.meshApi.updateMeshOpacity(jt.iZ, tt))
      }
    }
    var eb = bt(40471);
    class Ub {
      constructor(tt, jt) {
        this.eId = jt, this.BV = void 0, this.schema = void 0, this.BV = tt.BV
      }
      initClient(tt) {
        this.schema = tt, this.BV.lN.add([tt.x, tt.y, tt.z], .1, .1, null, null, !1, !1, this.eId), this.BV.lN.wZ(this.eId, "smoothToServerPos"), eb.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(tt) {
        Kb.h.includes(tt) && eb.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        eb.d.remove(this.eId), this.BV.lN.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: tt,
          volume: jt,
          refDistance: bt,
          maxHearDist: dt,
          rate: qt
        } = this.schema;
        return {
          soundName: tt,
          volume: jt,
          refDistance: bt,
          maxHearDist: dt,
          rate: qt
        }
      }
    }
    var Gb = bt(2367),
      xb = bt(37833),
      hb = bt(7407),
      Zb = bt(39264),
      Pb = bt(2381),
      ub = bt(39673),
      gb = bt(10284),
      Xb = bt(39940),
      Eb = bt(39227),
      Fb = bt(1908);
    class yb {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.aqt = tt, this.BV = jt, this.setupBudgetMs = bt, this.now = dt, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.iI = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.nB = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const tt of this.promotedSetups) {
            this.promotedSetups.delete(tt);
            const jt = this.queuedSetups.get(tt);
            jt && (this.queuedSetups.delete(tt), this.timedSetup(jt, tt))
          }
        }, this.createStateCallbacks = (0, gb.getStateCallbacks)(tt), this.roomStateCallbacks = this.createStateCallbacks(tt.state), this.roomState = tt.state, this.setupBudgetLeftMs = bt, this.lastRefillMs = dt()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.aqt.onStateChange(this.setUpPromoted), this.BV.on("beforeInputs", this.onFrame), this.BV.on("BJ", this.nB)
      }
      setUpQueuedEntities(tt) {
        var jt;
        if ((null === (jt = (0, Pb.d)().client.getMsgHandler()) || void 0 === jt ? void 0 : jt.aqt) !== this.aqt) return this.BV.off("beforeInputs", this.onFrame), this.BV.off("BJ", this.nB), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (tt && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Sb().copy(Lb, this.BV.lN.zB(this.BV.xG)); this.setupBudgetLeftMs > 0;) {
            const tt = this.nearestQueued(Lb);
            if (null === tt) return;
            this.setUpIfQueued(tt), this.setUpPromoted()
          }
      }
      nearestQueued(tt) {
        let jt = null,
          bt = 1 / 0;
        return this.queuedSetups.forEach(((dt, qt) => {
          const Kt = function(tt, jt) {
            return (jt.x - tt[0]) ** 2 + (jt.y - tt[1]) ** 2 + (jt.z - tt[2]) ** 2
          }(tt, dt);
          (null === jt || Kt < bt) && (jt = qt, bt = Kt)
        })), jt
      }
      setUpOrQueue(tt, jt) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(tt, jt) ? this.timedSetup(tt, jt) : this.queuedSetups.set(jt, tt)
      }
      mustSetUpNow(tt, jt) {
        const bt = this.BV.mG;
        if (jt === bt) return !0;
        const dt = this.roomState.entities.get(bt);
        return !(!dt || dt.ridingVehicleEId !== jt && dt.followingEId !== jt) || (kb(tt.type) === Tb.e || (0, Pb.d)().getFollowingEntities(jt).length > 0)
      }
      setUpIfQueued(tt) {
        const jt = this.queuedSetups.get(tt);
        jt && (this.queuedSetups.delete(tt), this.timedSetup(jt, tt))
      }
      promoteIfQueued(tt) {
        null !== tt && this.queuedSetups.has(tt) && this.promotedSetups.add(tt)
      }
      timedSetup(tt, jt) {
        const bt = this.now();
        this.setupEntity(tt, jt), this.setupBudgetLeftMs -= this.now() - bt
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.zN(((tt, jt) => {
          this.BV.mG ? this.setUpOrQueue(tt, jt) : this.deferEntitySetupUntilInitInfo(tt, jt)
        })), this.roomStateCallbacks.entities.PU(((tt, jt) => {
          const bt = this.deferredSetups.get(jt);
          bt && (Aj.k.unsubscribe(bt), this.deferredSetups.delete(jt)), this.queuedSetups.delete(jt), this.detach(jt), (0, Pb.d)().client.disposeEntity(jt)
        }))
      }
      deferEntitySetupUntilInitInfo(tt, jt) {
        const bt = Aj.k.oR("initInfoReceived", (() => {
          this.deferredSetups.delete(jt), this.setUpOrQueue(tt, jt)
        }));
        this.deferredSetups.set(jt, bt), (0, Gb.onGameResetOnce)((() => {
          this.deferredSetups.get(jt) === bt && (Aj.k.unsubscribe(bt), this.deferredSetups.delete(jt)), (0, Pb.d)().updatePositionAndPhysics(this.BV.xG, {
            type: hb.t.DEFAULT,
            tier: null
          }, !0), (0, Pb.d)().takeHeldPlayerBodySize(this.BV.xG);
          const tt = this.BV.lN.sbt(this.BV.xG);
          tt && (tt.movementType = hb.p.NORMAL)
        }))
      }
      setupEntity(tt, jt) {
        const bt = jt === this.BV.mG;
        if (bt)(0, Pb.d)().client.K8(this.BV.xG, null, null);
        else {
          const {
            type: bt
          } = tt, dt = kb(bt);
          if (void 0 === dt) return void
          function(tt, jt) {
            const bt = String(tt);
            if (fb.has(bt)) return;
            fb.add(bt);
            const dt = bt.length > 80 ? `${bt.slice(0,80)}...` : bt,
              qt = `No client handler for entity type ${JSON.stringify(dt)}, so entity ${jt} is not set up`;
            console.warn(qt), (0, Fb.reportClientError)("uncaught", qt, "unknown_entity_type")
          }(bt, jt);
          (0, Pb.d)().client.K8(jt, tt, new dt((0, Pb.d)(), jt, bt))
        }
        const dt = this.createStateCallbacks(tt);
        if (bt) return this.setupMapSchemaCallbacks(jt, tt, dt, "armour"), this.setupScalarField(jt, tt, dt, "scale"), this.setupScalarField(jt, tt, dt, "ridingVehicleEId"), this.setupScalarField(jt, tt, dt, "followingEId"), this.setupScalarField(jt, tt, dt, "followingOffset"), void this.setupScalarField(jt, tt, dt, "shouldMatchFollowingEntityRotation");
        for (const qt of Vb(tt.constructor)) tt[qt] instanceof db.MapSchema ? this.setupMapSchemaCallbacks(jt, tt, dt, qt) : this.setupScalarField(jt, tt, dt, qt)
      }
      setupMapSchemaCallbacks(tt, jt, bt, dt) {
        const qt = bt[dt],
          Kt = new Map;
        qt.zN(((bt, qt) => {
          if (this.onEntityFieldChange(tt, jt, dt, {
              key: qt,
              value: bt
            }), !(bt instanceof db.Schema)) return;
          const Wt = this.createStateCallbacks(bt),
            Dt = [];
          for (const Kt of Vb(bt.constructor)) Dt.push(this.listenForFutureChanges(Wt, Kt, (() => {
            this.onEntityFieldChange(tt, jt, dt, {
              key: qt,
              value: bt
            })
          })));
          Kt.set(qt, (() => {
            for (const tt of Dt) tt()
          }))
        })), qt.PU(((bt, qt) => {
          var Wt;
          null === (Wt = Kt.get(qt)) || void 0 === Wt || Wt(), Kt.delete(qt), this.onEntityFieldChange(tt, jt, dt, {
            key: qt,
            value: null
          })
        })), this.addDetacher(tt, (() => {
          for (const tt of Kt.values()) tt();
          Kt.clear()
        }))
      }
      setupScalarField(tt, jt, bt, dt) {
        this.onEntityFieldChange(tt, jt, dt, jt[dt]);
        const qt = this.listenForFutureChanges(bt, dt, (bt => {
          this.onEntityFieldChange(tt, jt, dt, bt)
        }));
        this.addDetacher(tt, qt)
      }
      addDetacher(tt, jt) {
        let bt = this.detachers.get(tt);
        bt || (bt = [], this.detachers.set(tt, bt)), bt.push(jt)
      }
      detach(tt) {
        for (const bt of null !== (jt = this.detachers.get(tt)) && void 0 !== jt ? jt : []) {
          var jt;
          bt()
        }
        this.detachers.delete(tt)
      }
      listenForFutureChanges(tt, jt, bt) {
        return tt.listen(jt, bt, !1)
      }
      onEntityFieldChange(tt, jt, bt, dt) {
        switch (bt) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(dt);
            const jt = this.BV.lN.tdt((0, xb.b)(tt));
            jt && (jt.ridingVehicleEId = dt);
            break
          }
          case "armour":
            this.handleArmourChange(tt, dt);
            break;
          case "followingEId":
            this.promoteIfQueued(dt), this.handleFollowingEIdChange(tt, jt, dt);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(tt, bt, dt);
            break;
          case "scale":
            this.handleScaleChange(tt, dt);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(tt, dt);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(tt, dt);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(tt, dt);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(tt, bt, dt)
        }(0, Pb.d)().client.updateEntityField(tt, bt, dt)
      }
      handleArmourChange(tt, jt) {
        var bt, dt;
        const {
          key: qt,
          value: Kt
        } = jt;
        (0, lb.u)(tt, qt, null !== (bt = null === Kt || void 0 === Kt ? void 0 : Kt.itemName) && void 0 !== bt ? bt : null, null !== (dt = null === Kt || void 0 === Kt ? void 0 : Kt.enchantmentTier) && void 0 !== dt ? dt : null)
      }
      handleFollowingEIdChange(tt, jt, bt) {
        const dt = (0, xb.b)(tt),
          qt = dt === this.BV.xG;
        if (this.BV.lN.RP(dt, this.BV.lN.names.iN), bt) this.BV.lN.RP(dt, "smoothToServerPos"), this.BV.lN.wZ(dt, this.BV.lN.names.iN, {
          pI: (0, xb.b)(bt),
          offset: Array.from(jt.followingOffset),
          udt: jt.shouldMatchFollowingEntityRotation,
          Fdt: !0,
          ydt: (tt, dt) => {
            if (Sb().copy(tt, jt.followingOffset), jt.ridingVehicleEId === bt) {
              const jt = (0, xb.b)(bt),
                qt = (0, Pb.d)().getEntityHeading(jt, dt);
              Sb().wT(tt, tt, Sb().ZERO, qt)
            }
          }
        });
        else if (!qt) {
          this.BV.lN.Vbt(dt, "smoothToServerPos") || this.BV.lN.wZ(dt, "smoothToServerPos");
          const tt = this.BV.lN.getState(dt, "smoothToServerPos"),
            jt = this.BV.lN.W8(dt).position;
          (0, Eb.setServerPosition)(tt, jt[0], jt[1], jt[2])
        }
      }
      handleRotationChange(tt, jt, bt) {
        const dt = "xRotation" === jt ? 0 : "yRotation" === jt ? 1 : 2;
        for (const qt of (0, Pb.d)().getFollowingEntities(tt)) {
          const tt = this.BV.lN.getState(qt, "meshRotation"),
            jt = this.BV.lN.Pdt(qt);
          tt && jt.udt && (tt.serverSetRotation[dt] = bt)
        }
      }
      handleScaleChange(tt, jt) {
        const bt = (0, xb.b)(tt);
        if (Aj.k.kC(`entityScale|${bt}`, jt), bt === this.BV.xG) {
          var dt;
          (0, Pb.d)().removeFromEyeHeightCache(bt);
          const tt = this.BV.lN.sbt(this.BV.xG),
            jt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.physicsState) && void 0 !== dt ? dt : {
              type: hb.t.DEFAULT,
              tier: null
            };
          return void(0, Pb.d)().updatePositionAndPhysics(this.BV.xG, jt, !1)
        }
        const qt = (0, Pb.d)().getLifeformType(bt);
        if (null === qt) return;
        const {
          physicsBodyWidth: Kt,
          physicsBodyHeight: Wt
        } = (0, Xb.g)(jt, qt);
        this.BV.lN.xdt(bt, Kt, Wt, Kt)
      }
      handleBaseRenderHeadingChange(tt, jt) {
        const bt = this.BV.lN.getState(tt, "meshRotation");
        bt && (bt.baseRenderRotation[1] = jt);
        for (const dt of (0, Pb.d)().getFollowingEntities(tt)) {
          const tt = this.BV.lN.getState(dt, "meshRotation"),
            bt = this.BV.lN.Pdt(dt);
          tt && bt.udt && (tt.baseRenderRotation[1] = jt)
        }
      }
      handleFollowingOffsetChange(tt, jt) {
        const bt = this.BV.lN.Pdt((0, xb.b)(tt));
        if (bt && bt.offset) {
          const tt = jt ? Array.from(jt) : Sb().ZERO;
          bt.offset[0] = tt[0], bt.offset[1] = tt[1], bt.offset[2] = tt[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(tt, jt) {
        const bt = this.BV.lN.Pdt((0, xb.b)(tt));
        bt && (bt.udt = null === jt || void 0 === jt || jt)
      }
      handlePositionChange(tt, jt, bt) {
        if (this.BV.lN.Vbt(tt, "smoothToServerPos")) {
          const dt = this.BV.lN.getState(tt, "smoothToServerPos");
          (0, Eb.setServerPositionAxis)(dt, wb[jt], bt)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.zN(((tt, jt) => {
          this.allItems[jt] = tt, (0, Zb.m)(this.BV, jt, [tt.x, tt.y, tt.z], tt.id, {
            amount: tt.amount,
            attributes: JSON.parse(tt.attributes),
            zq: (0, tb.e)(this.BV).cantPickUpItem(jt),
            size: tt.size,
            predictedAt: (0, Pb.d)().client.itemDropPrediction.onServerItemAdded(jt)
          });
          const bt = this.createStateCallbacks(tt);
          for (const dt of Vb(Db)) this.onItemFieldChange(jt, dt, tt[dt]), this.addDetacher(jt, this.listenForFutureChanges(bt, dt, (tt => {
            this.onItemFieldChange(jt, dt, tt)
          })))
        })), this.roomStateCallbacks.items.PU(((tt, jt) => {
          delete this.allItems[jt], this.detach(jt), (0, Pb.d)().client.itemDropPrediction.onServerItemRemoved(jt), this.BV.lN.Vbt(jt, this.BV.lN.names.itemState) && this.BV.lN.deleteEntity(jt), (0, tb.e)(this.BV).disposeEntity(jt)
        }))
      }
      onItemFieldChange(tt, jt, bt) {
        if (jt in wb) {
          if (this.BV.lN.Vbt(tt, "itemState")) {
            const dt = this.BV.lN.getState(tt, "smoothToServerPos");
            (0, Eb.setServerPositionAxis)(dt, wb[jt], bt), (0, Pb.d)().client.itemDropPrediction.onServerItemMoved(tt)
          }
          return
        }
        if (!this.BV.lN.Vbt(tt, "itemState")) return;
        const dt = this.BV.lN.getState(tt, "itemState");
        "amount" === jt && bt !== dt.amount && (dt.creationTime = Date.now()), dt[jt] = "attributes" === jt ? JSON.parse(bt) : bt
      }
      dispose() {
        if (!this.iI) {
          this.iI = !0, this.BV.off("beforeInputs", this.onFrame), this.BV.off("BJ", this.nB), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const tt of this.deferredSetups.values()) Aj.k.unsubscribe(tt);
          this.deferredSetups.clear(), this.BV.lN.RP(this.BV.xG, this.BV.lN.names.iN);
          for (const tt in this.allItems) this.BV.lN.deleteEntity(tt), delete this.allItems[tt];
          for (const tt of [...this.detachers.keys()]) this.detach(tt);
          (0, tb.e)(this.BV).clear();
          for (const tt of (0, Pb.d)().client.iterateEntityIds())(0, Pb.d)().client.disposeEntity(tt)
        }
      }
    }
    const Lb = [0, 0, 0];

    function kb(tt) {
      if ("string" !== typeof tt) return;
      const jt = tt.indexOf("|"),
        bt = -1 === jt ? tt : tt.slice(0, jt),
        dt = td();
      return Object.hasOwn(dt, bt) ? dt[bt] : void 0
    }
    const fb = new Set;
    const wb = {
      x: 0,
      y: 1,
      z: 2
    };
    let Ab = null;

    function td() {
      return null !== Ab || (Ab = {
        ...Object.fromEntries(Kb.l.map((tt => {
          const {
            FC: jt
          } = (0, ub.c)(tt);
          return [tt, jt]
        }))),
        Pebble: Tb.e,
        Snowball: Tb.e,
        "Snowball Launcher": Tb.e,
        "Reinforced Pebble": Tb.e,
        Bullet: Tb.e,
        "Reinforced Ball": Tb.e,
        Ball: Tb.e,
        Mango: Tb.e,
        "Moonstone Orb": Tb.e,
        ...Object.fromEntries(qb.x.map((tt => [(0, Rb.ec)(tt), Tb.e]))),
        Arrow: Tb.e,
        "Arrow of Speed": Tb.e,
        "Arrow of Poison": Tb.e,
        "Arrow of Slowness": Tb.e,
        "Arrow of Weakness": Tb.e,
        "Arrow of Knockback": Tb.e,
        "Arrow of Strength": Tb.e,
        "Arrow of Invisibility": Tb.e,
        "Arrow of Jumping": Tb.e,
        "Arrow of Defense": Tb.e,
        "Arrow of Instant Healing": Tb.e,
        "Arrow of Instant Damage": Tb.e,
        "Arrow of Regeneration": Tb.e,
        "Arrow of Haste": Tb.e,
        "Arrow of Shield": Tb.e,
        "Arrow of Double Jump": Tb.e,
        "Arrow of Heat Resistance": Tb.e,
        "Arrow of X-Ray Vision": Tb.e,
        "Arrow of Mining Yield": Tb.e,
        "Arrow of Brain Rot": Tb.e,
        "Arrow of Milk": Tb.e,
        Fireball: Tb.e,
        "Bouncy Bomb": Tb.e,
        RPG: Tb.e,
        "Obby RPG": Tb.e,
        "Super RPG": Tb.e,
        "Grenade Launcher": Tb.e,
        Iceball: Tb.e,
        Coconut: Tb.e,
        "Splash Speed Potion": Tb.e,
        "Splash Defense Potion": Tb.e,
        "Splash Strength Potion": Tb.e,
        "Splash Invisibility Potion": Tb.e,
        "Splash Jump Potion": Tb.e,
        "Splash Knockback Potion": Tb.e,
        "Splash Poison Potion": Tb.e,
        "Splash Speed Potion II": Tb.e,
        "Splash Defense Potion II": Tb.e,
        "Splash Strength Potion II": Tb.e,
        "Splash Jump Potion II": Tb.e,
        "Splash Knockback Potion II": Tb.e,
        "Splash Poison Potion II": Tb.e,
        "Splash Slowness Potion": Tb.e,
        "Splash Slowness Potion II": Tb.e,
        "Splash Weakness Potion": Tb.e,
        "Splash Weakness Potion II": Tb.e,
        "Splash Milk Potion": Tb.e,
        "Splash Instant Damage Potion": Tb.e,
        "Splash Instant Damage Potion II": Tb.e,
        "Splash Instant Healing Potion": Tb.e,
        "Splash Instant Healing Potion II": Tb.e,
        "Splash Regeneration Potion": Tb.e,
        "Splash Regeneration Potion II": Tb.e,
        "Splash Haste Potion": Tb.e,
        "Splash Haste Potion II": Tb.e,
        "Splash Shield Potion": Tb.e,
        "Splash Shield Potion II": Tb.e,
        "Splash Double Jump Potion": Tb.e,
        "Splash Heat Resistance Potion": Tb.e,
        "Splash X-Ray Vision Potion": Tb.e,
        "Splash Mining Yield Potion": Tb.e,
        "Splash Mining Yield Potion II": Tb.e,
        "Splash Brain Rot Potion": Tb.e,
        "Yellow Paintball Gun": Tb.e,
        "White Paintball Gun": Tb.e,
        "Red Paintball Gun": Tb.e,
        "Purple Paintball Gun": Tb.e,
        "Pink Paintball Gun": Tb.e,
        "Orange Paintball Gun": Tb.e,
        "Magenta Paintball Gun": Tb.e,
        "Lime Paintball Gun": Tb.e,
        "Light Gray Paintball Gun": Tb.e,
        "Light Blue Paintball Gun": Tb.e,
        "Green Paintball Gun": Tb.e,
        "Gray Paintball Gun": Tb.e,
        "Cyan Paintball Gun": Tb.e,
        "Brown Paintball Gun": Tb.e,
        "Blue Paintball Gun": Tb.e,
        "Black Paintball Gun": Tb.e,
        "Yellow Heavy Paintball Gun": Tb.e,
        "White Heavy Paintball Gun": Tb.e,
        "Red Heavy Paintball Gun": Tb.e,
        "Purple Heavy Paintball Gun": Tb.e,
        "Pink Heavy Paintball Gun": Tb.e,
        "Orange Heavy Paintball Gun": Tb.e,
        "Magenta Heavy Paintball Gun": Tb.e,
        "Lime Heavy Paintball Gun": Tb.e,
        "Light Gray Heavy Paintball Gun": Tb.e,
        "Light Blue Heavy Paintball Gun": Tb.e,
        "Green Heavy Paintball Gun": Tb.e,
        "Gray Heavy Paintball Gun": Tb.e,
        "Cyan Heavy Paintball Gun": Tb.e,
        "Brown Heavy Paintball Gun": Tb.e,
        "Blue Heavy Paintball Gun": Tb.e,
        "Black Heavy Paintball Gun": Tb.e,
        "Toxin Ball": Tb.e,
        "Splash Aura XP Potion": Tb.e,
        "Splash Aura XP Potion II": Tb.e,
        "Arrow of Aura XP": Tb.e,
        Firecracker: Tb.e,
        "Rainbow Firecracker": Tb.e,
        "White Firecracker": Tb.e,
        "Orange Firecracker": Tb.e,
        "Magenta Firecracker": Tb.e,
        "Light Blue Firecracker": Tb.e,
        "Yellow Firecracker": Tb.e,
        "Lime Firecracker": Tb.e,
        "Pink Firecracker": Tb.e,
        "Gray Firecracker": Tb.e,
        "Light Gray Firecracker": Tb.e,
        "Cyan Firecracker": Tb.e,
        "Purple Firecracker": Tb.e,
        "Blue Firecracker": Tb.e,
        "Brown Firecracker": Tb.e,
        "Green Firecracker": Tb.e,
        "Red Firecracker": Tb.e,
        "Black Firecracker": Tb.e,
        "Firecracker Pebble": Tb.e,
        "Rainbow Firecracker Pebble": Tb.e,
        "White Firecracker Pebble": Tb.e,
        "Orange Firecracker Pebble": Tb.e,
        "Magenta Firecracker Pebble": Tb.e,
        "Light Blue Firecracker Pebble": Tb.e,
        "Yellow Firecracker Pebble": Tb.e,
        "Lime Firecracker Pebble": Tb.e,
        "Pink Firecracker Pebble": Tb.e,
        "Gray Firecracker Pebble": Tb.e,
        "Light Gray Firecracker Pebble": Tb.e,
        "Cyan Firecracker Pebble": Tb.e,
        "Purple Firecracker Pebble": Tb.e,
        "Blue Firecracker Pebble": Tb.e,
        "Brown Firecracker Pebble": Tb.e,
        "Green Firecracker Pebble": Tb.e,
        "Red Firecracker Pebble": Tb.e,
        "Black Firecracker Pebble": Tb.e,
        "Blinding Pebble": Tb.e,
        Poop: Tb.e,
        "Wood Boomerang": Tb.e,
        "Stone Boomerang": Tb.e,
        "Iron Boomerang": Tb.e,
        "Gold Boomerang": Tb.e,
        "Diamond Boomerang": Tb.e,
        "Amethite Boomerang": Tb.e,
        "Magmasteel Boomerang": Tb.e,
        "Rubellite Boomerang": Tb.e,
        "Serpentite Boomerang": Tb.e,
        "Moonstone Boomerang": Tb.e,
        "67 Base Projectile": Tb.e,
        "67 Boosted Projectile": Tb.e,
        "Capitano Grenade": Tb.e,
        "Scatter Pellet": Tb.e,
        "Lucky Bomb": Tb.e,
        "Unlucky Bomb": Tb.e,
        "Swap Orb": Tb.e,
        Mesh: mb,
        AudioEntity: Ub
      }), Ab
    }
  },
  40499: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => Wt
    });
    var dt = bt(645),
      qt = bt(39204);
    const Kt = 4e4;
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = tt, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(tt, jt, bt) {
        const Kt = (0, dt.N)(tt),
          Wt = (0, dt.N)(jt),
          Dt = (0, dt.N)(bt),
          Qt = this.now();
        if (Kt !== this.lastChunkX || Wt !== this.lastChunkY || Dt !== this.lastChunkZ) {
          this.lastChunkX = Kt, this.lastChunkY = Wt, this.lastChunkZ = Dt, this.lastChunkId = (0, qt.b)(Kt, Wt, Dt), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Qt);
          for (const [tt, jt] of this.editedAt) {
            if (jt >= Qt - 3e5) break;
            this.editedAt.delete(tt)
          }
        } else this.editedAt.set(this.lastChunkId, Qt)
      }
      chunksEditedSince(tt) {
        const jt = [];
        for (const [bt, dt] of this.editedAt) dt >= tt && jt.push(bt);
        return jt
      }
    }
  },
  40557: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tj,
      d: () => uj,
      e: () => sj,
      g: () => gj
    });
    var dt = bt(2367),
      qt = bt(9931),
      Kt = bt(38162),
      Wt = bt(38170),
      Dt = bt(1535),
      Qt = bt(37812),
      Ct = bt(40471),
      Jt = bt(40462),
      Vt = bt(2470),
      pt = bt(39373),
      It = bt(40560),
      Tt = bt(1261),
      nt = bt(331),
      ot = bt(19),
      rt = bt(2085),
      it = bt(75),
      Rt = bt(27),
      zt = bt(2116),
      lt = bt(2031),
      Bt = bt(4097);
    class Yt {
      constructor(tt) {
        this.storeForMs = tt, this.clicks = new Bt.b
      }
      click() {
        this.clicks.enqueue(Date.now());
        const tt = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < tt;) this.clicks.dequeue()
      }
      getNumClicksInMs(tt) {
        let jt = 0;
        return this.clicks.forEach((bt => {
          bt > Date.now() - tt && jt++
        })), jt
      }
      getMaxClickSeparationInMs(tt) {
        if (0 === this.clicks.size) return this.storeForMs;
        let jt = 0,
          bt = Date.now() - tt;
        this.clicks.forEach((dt => {
          dt < Date.now() - tt || (jt = Math.max(jt, Math.abs(dt - bt)), bt = dt)
        }));
        const dt = Math.abs(Date.now() - bt);
        return Math.max(jt, dt)
      }
    }
    class Nt {
      constructor(tt) {
        this.storeForMs = tt, this.clickDownDurations = new Bt.b
      }
      registerClickDownDuration(tt) {
        this.clickDownDurations.enqueue({
          dur: tt,
          atTime: Date.now()
        });
        const jt = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < jt;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(tt) {
        if (tt > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let jt = 0,
          bt = 0;
        return this.clickDownDurations.forEach((dt => {
          dt.atTime > Date.now() - tt && (jt++, bt = Math.max(bt, dt.dur))
        })), `${jt}:${bt}`
      }
    }
    var vt = bt(38003),
      Ot = bt(40563),
      St = bt(16),
      Mt = bt(2381),
      Ht = bt(1403),
      ct = bt(3356),
      st = bt(5187),
      mt = bt(111),
      et = bt(39678),
      Ut = bt(39838),
      Gt = bt(645),
      xt = bt(37996),
      ht = bt(11),
      Zt = bt(5751),
      Pt = bt(1246),
      ut = bt(182),
      gt = bt(40566),
      Xt = bt(40571),
      Et = bt(40578),
      Ft = bt(39701),
      yt = bt(40585),
      Lt = bt(39607),
      kt = bt(4651),
      ft = bt(1745),
      wt = bt(3398),
      At = bt(3942),
      tj = bt(37775),
      jj = bt(37782),
      bj = bt(40580),
      dj = bt(39442);
    const qj = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function Kj() {
      var tt, jt;
      return !(null === (tt = (0, Mt.d)().client) || void 0 === tt || null === (jt = tt.freeCameraController) || void 0 === jt || !jt.movesFly())
    }

    function Wj(tt) {
      const jt = tt.on.bind(tt);
      tt.on = (tt, bt) => {
        zt.G.has(tt) ? jt(tt, bt) : jt(tt, (jt => {
          var dt;
          return null !== (dt = (0, Mt.d)().client) && void 0 !== dt && dt.isReplayMode() ? function(tt) {
            return tt in qj
          }(tt) && Kj() ? bt(jt) : void 0 : bt(jt)
        }))
      }
    }
    const Dj = 5e3,
      aj = 1;
    let Qj, Cj = aj,
      Jj = 0;
    const Vj = !0;
    let pj = Vj;
    rt.e.subscribe("_ignoreBasicBoards", (tt => {
      pj = tt
    })), (0, dt.onGameReset)((() => {
      pj = Vj
    }));
    let Ij = null;
    const Tj = () => Ij;
    let nj, oj, rj;
    var ij, Rj, zj, lj, Bj, Yj, Nj, vj, Oj;
    const Sj = [2, 0, 1, 8, "c", 57, "i", 7, 5, "f", 200, 255, "length", 124, 104, 3, 192, 4, "undefined", void 0, "b", 212, 27, 63, 6, "fromCodePoint", 12, "push", "a", 91, 8191, 88, 13, 14, 9, 67, 68, 48, !1, 173, 202, 127, "e", 128, 112, 169, 234];

    function Mj(...tt) {
      return tt[Sj[12]] = Sj[2], typeof lj !== Sj[18] && lj ? (new lj).decode(new Bj(tt[Sj[1]])) : typeof Yj !== Sj[18] && Yj ? Yj.from(tt[Sj[1]]).toString("utf-8") : Oj(tt[Sj[1]])
    }

    function Hj() {}

    function cj() {
      cj = function() {}
    }

    function sj(tt) {
      function jt() {
        return tt.lN.Ndt(tt.xG)
      }
      Wj(tt.inputs.down), Wj(tt.inputs.up);
      for (const dt of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const jt = (jt, bt) => {
          var qt, Kt;
          if (Kj()) {
            var Wt;
            const qt = qj[dt];
            var Dt, Qt;
            if (qt) null === (Dt = (0, Mt.d)().client) || void 0 === Dt || null === (Qt = Dt.freeCameraController) || void 0 === Qt || Qt.handlefreeCamKeyPress(qt, jt, bt);
            return void(bt || null !== (Wt = (0, Mt.d)().client) && void 0 !== Wt && Wt.isReplayMode() || (tt.lN.cdt()[dt] = !1))
          }
          if (null !== (qt = (0, Mt.d)().client) && void 0 !== qt && null !== (Kt = qt.freeCameraController) && void 0 !== Kt && Kt.isKeyPressOverriden(jt)) return;
          tt.lN.cdt()[dt] = bt
        };
        tt.inputs.down.on(dt, (tt => jt(tt, !0))), tt.inputs.up.on(dt, (tt => jt(tt, !1)))
      }
      tt.inputs.down.on("crouch", (() => {
        if (Kj()) return;
        if (!tt.aY.canCrouch) return;
        const jt = tt.lN.cdt();
        St.e.get("clientEscMenuOptions").crouchIsToggle && (jt.crouchToggled = !jt.crouchToggled && !jt.padSneakToggled), jt.padSneakToggled = !1
      }));
      const bt = () => {
        const tt = jt();
        tt.isGun() && tt.inaccuracyCalculator.jump()
      };
      tt.inputs.down.on("jump", (tt => {
        Kj() || (bt(), nj(tt))
      }));
      for (const dt of zt.o) tt.inputs.down.on(dt, (tt => {
        var jt, bt;
        null !== (jt = (0, Mt.d)().client) && void 0 !== jt && null !== (bt = jt.freeCameraController) && void 0 !== bt && bt.handlefreeCamKeyPress(dt, tt, !0) && (tt.preventDefault(), tt.stopPropagation())
      })), tt.inputs.up.on(dt, (tt => {
        var jt, bt;
        null !== (jt = (0, Mt.d)().client) && void 0 !== jt && null !== (bt = jt.freeCameraController) && void 0 !== bt && bt.handlefreeCamKeyPress(dt, tt, !1) && (tt.preventDefault(), tt.stopPropagation())
      }));
      tt.inputs.down.on("recordGame", (() => {
        var tt, jt;
        null === (tt = (0, Mt.d)().client) || void 0 === tt || null === (jt = tt.gameRecorder) || void 0 === jt || jt.toggleRecording()
      })), tt.inputs.down.on("recordClip", (() => {
        var tt, jt;
        (0, vt.d)() || null === (tt = (0, Mt.d)().client) || void 0 === tt || null === (jt = tt.gameRecorder) || void 0 === jt || jt.saveClip()
      }));
      for (const dt of zt.G) tt.inputs.down.on(dt, (() => {
        var tt;
        if ((0, Ot.e)()) return;
        if ("replayViewerOpen" === dt) return void ot.k.kC("replayViewer|requested", "toggle");
        const jt = null === (tt = (0, Mt.d)().client) || void 0 === tt ? void 0 : tt.gameReplayer;
        ((0, vt.d)() || null !== jt && void 0 !== jt && jt.isReplayMode()) && (null === jt || void 0 === jt || jt.handleAction(dt))
      }));
      const Dt = new Yt(3e4),
        pt = new Nt(4e4);
      let It = 0;
      const Rt = tt => {
          let jt = 0,
            bt = null;
          const dt = jt => null !== jt && jt === bt && (bt = null, tt(), !0);
          return {
            press: () => (jt++, (0, gt.e)() || (dt(bt), bt = jt), jt),
            owns: tt => tt === bt,
            release: dt
          }
        },
        Bt = (tt, bt) => {
          bt && gj(Tt.c.TouchDownFirePrimary), tt ? Zt() : ((0, Ut.h)(), jt().lqt()), bt || gj(Tt.c.DownFirePrimary), uj(!0), Dt.click();
          const qt = Dt.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Kt = Dt.getMaxClickSeparationInMs(1e4) < 20,
            Wt = Dt.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (qt || Kt || Wt) {
            let tt;
            if (qt) tt = 30;
            else if (Kt) tt = 50;
            else {
              if (!Wt) throw new Error("???");
              tt = 70
            }(0, dt.sendColyMessage)(Vt.tk, tt)
          }
        },
        st = new Xt.d,
        mt = Rt((() => {
          Xt.d.stopRunning();
          const tt = Date.now() - It;
          pt.registerClickDownDuration(tt), jt().iqt(), gj(Tt.c.UpFirePrimary), uj(!1);
          const bt = pt.clickDownDurationsCheck(4e4);
          (0, dt.sendColyMessage)(Vt.Hg, bt)
        }));
      let et = 0;
      tt.inputs.down.on("primary-fire", (function(tt) {
        et = mt.press(), mt.owns(et) && (It = Date.now(), Math.abs(performance.now() - tt.timeStamp) > 5e3 || (Bt(tt.altKey, "changedTouches" in tt), nj(tt)))
      })), tt.inputs.up.on("primary-fire", (function(tt) {
        mt.release(et) && nj(tt, !0)
      }));
      const Gt = () => {
          jt().SJt(), gj(Tt.c.DownFireSecondary), uj(!0), tt.Ajt && !tt.Ajt.position && (0, Jt.f)()
        },
        xt = Rt((() => {
          jt().rqt(), gj(Tt.c.UpFireSecondary), uj(!1)
        }));
      let ht = 0;
      tt.inputs.down.on("alt-fire", (function(tt) {
        ht = xt.press(), xt.owns(ht) && (Gt(), nj(tt))
      })), tt.inputs.up.on("alt-fire", (function(tt) {
        xt.release(ht) && nj(tt, !0)
      }));
      const Zt = () => jt().cJt();
      tt.inputs.down.on("mid-fire", (() => {
        (0, gt.e)() || Zt()
      }));
      const yt = tt => {
          (0, dt.sendColyMessage)(Vt.Th, tt, !0)
        },
        Qj = tt => {
          (0, dt.sendColyMessage)(Vt.Uh, {
            XD: tt,
            ED: Vj()
          }, !0)
        };
      for (const dt of ["SpecialAction1", "SpecialAction2"]) tt.inputs.down.on(dt, (() => {
        yt(dt)
      })), tt.inputs.up.on(dt, (() => {
        Qj(dt)
      }));
      const Jj = () => {
        const tt = jt();
        tt.isGun() && tt.reload(Date.now())
      };
      tt.inputs.down.on("ReloadGun", Jj);
      const Vj = () => {
        let jt = "a";
        return tt.physics.testSolid.toString().includes("uV") || (jt = "b"), jt
      };
      tt.inputs.down.on("OpenInventory", (tt => {
        tt.preventDefault(), (0, ft.B)(tt, "inventory", (0, Et.d)((0, Mt.g)()))
      })), tt.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const pj = tt => {
        ot.k.kC("DropItemKeyPressed", tt)
      };
      tt.inputs.down.on("DropItem", (() => {
        pj(tt.lN.cdt().crouch)
      })), tt.inputs.down.on("OpenShop", (jt => {
        (0, vt.d)() || "inGame" === St.e.get("gameState") && (0, ft.z)(jt, nt.t.SHOP, !(0, qt.d)(tt.aY.shopInfo))
      })), tt.inputs.down.on("OpenLobbyLeaderboard", (jt => {
        (0, vt.d)() || "inGame" === St.e.get("gameState") && (0, ft.E)(jt, (0, bj.b)(tt.aY), (0, wt.q)())
      })), tt.inputs.down.on("HideUi", (() => {
        ot.k.kC("showUi", !1)
      })), tt.inputs.up.on("HideUi", (() => {
        ot.k.kC("showUi", !0)
      }));
      const Tj = tt => {
        0 === tt && (tt = 10), ot.k.kC("setSelectedInventorySlotI", tt - 1), ot.k.kC("numkeyPressed", tt)
      };
      for (let dt = 1; dt <= 10; dt++) tt.inputs.down.on("HotBarSlot" + dt.toString(), (() => {
        Tj(dt)
      }));
      tt.inputs.down.on("OpenTasksAndLeaderboard", (jt => {
        const bt = (0, wt.s)();
        bt ? (0, ft.F)(jt, !0, bt) : (0, ft.B)(jt, "retentionFeatures", !(!tt.aY._tasks && !tt.aY._availableLeaderboards))
      })), tt.inputs.down.on("OpenCodeEditor", (jt => {
        (0, ft.F)(jt, (0, ct.d)((0, Ht.e)()), (() => {
          (0, ct.h)(tt.lN.zB(tt.xG))
        }))
      })), tt.inputs.bind("ToggleFullCoordinateOverlay", "F3"), tt.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        ot.k.kC("toggleFullCoordinateOverlay")
      }));
      const rj = () => {
        (0, Mt.d)().client.cameraController.swapCameraZoom()
      };
      tt.inputs.down.on("SwapCameraZoom", rj), tt.inputs.down.on("OpenInviteLink", (tt => {
        (0, ft.B)(tt, "inviteLink", it.featureFlags.canUseInviteLinks)
      })), tt.inputs.bind("Y", "KeyY"), tt.inputs.down.on("Y", (tt => {
        (0, vt.d)() || ot.k.kC("YKeyPressed")
      })), tt.inputs.bind("X", "KeyX"), tt.inputs.down.on("X", (tt => {
        (0, vt.d)() || ot.k.kC("XKeyPressed")
      })), tt.inputs.down.on("OpenEmoteWheel", (() => {
        ot.k.kC("requestEmoteWheelHoldOpen")
      })), tt.inputs.up.on("OpenEmoteWheel", (() => {
        ot.k.kC("requestEmoteWheelHoldRelease")
      })), tt.inputs.down.on("Zoom", (() => {
        "inGame" === St.e.get("gameState") && (0, Mt.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), tt.inputs.up.on("Zoom", (() => {
        (0, Mt.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), mj();
      const ij = tt => function() {
        return oj(), tt(...arguments)
      };

      function Rj(tt) {
        "inGame" !== St.e.get("gameState") || (0, ft.v)() || (ot.k.kC("ctrlCrouchWithoutFullscreen"), tt.preventDefault())
      }
      Ij = {
        primaryFireDown: ij((tt => {
          const jt = mt.press();
          return mt.owns(jt) && (It = Date.now(), Bt(!1, !1), tt && st.start()), jt
        })),
        primaryFireUp: ij((tt => {
          mt.release(tt)
        })),
        altFireDown: ij((() => {
          const tt = xt.press();
          return xt.owns(tt) && Gt(), tt
        })),
        altFireUp: ij((tt => {
          xt.release(tt)
        })),
        jumpDown: ij(bt),
        specialActionDown: ij(yt),
        specialActionUp: ij(Qj),
        reloadGun: ij(Jj),
        dropItem: ij(pj),
        swapCameraZoom: ij(rj),
        zoom: ij((tt => {
          (0, Mt.d)().client.cameraController.setZoomKeyHeld("pad", tt)
        })),
        pickBlock: ij(Zt)
      }, tt.inputs.down.on("ctrlCrouch", Rj), tt.inputs.up.on("ctrlCrouch", Rj), tt.inputs.bind("ctrlCrouch", "ControlLeft");
      const zj = tt => {
        "inGame" === St.e.get("gameState") && tt.ctrlKey && !(0, ft.v)() && tt.preventDefault()
      };
      document.addEventListener("keydown", zj), document.addEventListener("keyup", zj), document.addEventListener("keypress", zj), tt.inputs.bind("Alt", "AltLeft", "AltRight"), tt.inputs.down.on("Alt", (tt => {
        tt.preventDefault()
      }));
      const lj = jt => (0, Lt.k)(tt, jt),
        Bj = jt => (0, Lt.n)(tt, jt),
        Yj = [0, 0, 0],
        Nj = [0, 0, 1];
      tt.on("afterRender", (jt => {
        jj.r.frame(jt, tt.camera.heading, tt.camera.pitch, jj.l.drawn), (0, Kt.d)(tt.camera.heading), (0, Wt.e)(tt.camera.heading), (0, Lt.r)(tt, Yj, Nj), (0, Mt.d)().client.triggerGameCallback("onAfterRender", jt, {
          cameraHeading: tt.camera.heading,
          cameraPitch: tt.camera.pitch,
          cameraPosition: Yj,
          cameraDirection: Nj,
          tanHalfFovX: (0, Lt.e)(tt),
          tanHalfFovY: Math.tan(tt.zJ.W9().fov / 2),
          screenBandPct: {
            x: kt.e,
            y: (0, kt.n)()
          },
          projectWorldPosToScreenPos: lj,
          projectWorldPosToViewport: Bj
        })
      })), tt.camera.lG = (0, tj.startLookDebug)("js"), tt.inputs.yG = tj.noteLookDroppedCopy, (0, At.p)("remesh") && (0, dj.o)(tt), tt.on("beforeInputs", (() => {
        if ((0, Ot.e)()) return tt.inputs.sA.dx = 0, void(tt.inputs.sA.dy = 0);
        if (tt.camera.sA.dx += tt.inputs.sA.dx, tt.camera.sA.dy += tt.inputs.sA.dy, 0 !== tt.inputs.sA.dx || 0 !== tt.inputs.sA.dy) {
          tt.lN.getState(tt.xG, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        tt.inputs.sA.dx = 0, tt.inputs.sA.dy = 0
      }));
      let vj = 0;
      const Oj = [0, 0, 0],
        Sj = [0, 0, 0],
        Mj = {
          base: Oj,
          max: Sj
        },
        Hj = tt => {
          const jt = ut.e.droppedBlockSize / 2;
          return [0, 1, 2].every((bt => tt[bt] >= Oj[bt] - jt && tt[bt] <= Sj[bt] + jt))
        };
      tt.on("BJ", (function(jt) {
        ot.k.kC("noaTick", jt);
        const bt = (0, Mt.d)().client;
        if (bt.triggerGameCallback("BJ", jt), bt.isClientGameSessionActive()) try {
          Ct.d.BJ(jt)
        } catch (Wt) {
          console.error("Error ticking audio entities", Wt)
        }
        if (!tt.lN.Bdt(tt.xG).isAlive) return;
        Date.now() - vj > 9e3 && (! function() {
          const tt = (0, Mt.g)();
          "number" === typeof tt.aY.speedMultiplier && "number" === typeof tt.aY.jumpAmount && (0, dt.sendColyMessage)(Vt.pi, {
            gW: (0, Pt.f)(tt.aY.speedMultiplier),
            XW: (0, Pt.d)(tt.aY.jumpAmount),
            EW: (0, Pt.f)(tt.aY.crouchingSpeed),
            FW: (0, Pt.f)(tt.aY.walkingSpeed),
            yW: (0, Pt.f)(tt.aY.runningSpeed),
            LW: (0, Pt.d)(tt.Xjt),
            kW: tt.lN.sbt(tt.xG).jumpForce,
            fW: tt.lN.W8(1).width,
            wW: tt.lN.W8(1).height,
            AW: tt.lN.Dk(1).AW
          }, !0)
        }(), vj = Date.now());
        const qt = tt.lN.cdt();
        if ((qt.jump || qt.forward || qt.backward || qt.left || qt.right || qt.sprint) && ot.k.kC("usedKeyboard"), tt.lN.Kdt(tt.xG) && !0 === tt.aY.canPickUpItems) {
          const jt = tt.lN.zB(tt.xG),
            bt = (0, lt.p)(Cj),
            qt = (0, lt.r)(Cj);
          Oj[0] = jt[0] - bt, Oj[1] = jt[1] - .6 * qt, Oj[2] = jt[2] - bt, Sj[0] = jt[0] + bt, Sj[1] = jt[1] + ut.e.ao + .6 * qt, Sj[2] = jt[2] + bt;
          const Kt = tt.lN.hQt(Mj, tt.lN.names.autoRotate),
            {
              itemDropPrediction: Wt
            } = (0, Mt.d)().client,
            Dt = dt.offlineInputReplay.holdsInput();
          if (Kt.length > 0)
            for (const Ct of Kt) {
              const jt = tt.lN.getState(Ct, "itemState");
              if (void 0 === jt || Date.now() - jt.creationTime < 500) continue;
              let bt = Ct,
                qt = null;
              if (jt.zq) {
                const tt = Wt.pickupTarget(Ct, Hj, Dt);
                if (null === tt) continue;
                ({
                  eC: bt,
                  hC: qt
                } = tt)
              }
              const Kt = tt.lN.getState(bt, "itemState");
              if (Kt.zq && null === qt) continue;
              let pt = 0,
                It = null,
                Tt = !1;
              if (0 === Kt.amount) Tt = !0;
              else {
                const {
                  amountPickedUp: jt
                } = tt.lN.ddt(tt.xG).pickUpItem({
                  name: Kt.name,
                  typeObj: Kt.typeObj,
                  amount: Kt.amount,
                  attributes: Kt.attributes
                });
                if (pt = jt, 0 === pt) continue;
                It = Ft.e.pickUp(Kt, pt), Kt.amount -= pt, Kt.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Kt.amount ? Tt = !0 : Kt.creationTime = Date.now() + Dj
              }
              const nt = (0, Mt.d)().client.inventoryPrediction.record(It);
              (0, dt.sendColyMessage)(Vt.Ph, {
                eC: null === qt ? bt : "",
                UC: pt,
                xC: Jt.c,
                WW: nt,
                hC: qt
              }, !0), Tt && (Dt && Wt.onPickedUpOffline(bt, nt, qt), null === qt && tt.lN.deleteEntity(bt));
              Qt.e.play("pickUp", ut.e.pickupSoundVol).rate(1 + Math.random() * ut.e.pickupSoundRateVariation)
            }
        }
        if (!tt.lN.ybt(tt.xG)) return;
        const Kt = tt.inputs.sA.hbt;
        if (0 !== Kt) {
          const jt = Kt > 0 ? 1 : -1;
          tt.inputs.state["mid-fire"] || tt.inputs.state.Alt || !tt.aY.useInventory ? (tt.inputs.state["mid-fire"] && ot.k.kC("requestEmoteWheelClose"), (0, Mt.d)().client.cameraController.handleScrollZoom(jt)) : ot.k.kC("ScrollInventorySlot", jt)
        }
      })), rt.e.subscribe("droppedItemScale", (tt => {
        Cj = "number" === typeof tt && isFinite(tt) ? tt : aj
      }))
    }

    function mj() {
      const tt = (0, Mt.g)();
      if (tt)
        for (const jt in zt.y) {
          tt.inputs.unbind(jt);
          for (const bt of zt.y[jt]) tt.inputs.bind(jt, bt)
        }
    }
    cj(ij = {}, Rj = ["]2v@L{zAwXo)cSk304256hqn?}", "4_vov*XO", "vy5>b,=@~Hvc0cu3+X*id$@i|AnA~S0l5j{om?EAsw", "E~CiA$rO{t=zHt:FC]PoF+ux>X", "h3gk%<IE*HPBlP7C?j9@HgL0T4sP=bUBl][k", '0kJ]B$CsTyUZYH)~+G;o[slCnAVAw|L61`@"Ut_}k', ">ly@3hhHo&z~}S4Cx`y^xVD", 'B~Pkhr8iA])?^t/yhGz{/Li}D(<u#3f"G4gzvZXFD/35w7', "d,ts>8#n!yiHIJ^>*t9iRt&%s4~`,%yE+X3C)=yB^?|aF9`Klta_cst7", "@/~{D,zCurAENVjBb2q`qb&H^w&;xrdE0v3>P<D", "M,r5,m_m&(u!`bQEtrh9", 'T)6_"YN?o()Qm>Z3ryr@lxM8k}b^[.+<)j5@=qaO', "=y4K1$%8+!>c,>bAmEYi%jG0!y`", "i.muj,]TXmSWEYGlP]_oUsT7", "1.V?[.A1gXO%bHjBMyL.XgKz8_O$hU3KI4CZp!/ns||Tw7I~@0?5A", "b`G`3rD", "nX<9M.ex}]PX+bCC4,B+`^Jic", 'YrT^BuJ@g4?iN,H<Ty,Z.siFwXYWR.U"PvGox<i+iHY!Y9', "$![>1$38:tJtMttG", "rlO]GbrO", "aju?Mub#_ywc@9}Eh)8^B%6z~y|au.?FO(y^sSS1^A", ")Z9^e$P+<Hv|9>60l_/5x+FHiHv8^t0}k@%9%<^O%t`rO", "gE^i;g&%o&8E|*9C~l._BqHO", "ygCxD#$#vy}Rd%W11_!Pc=3+x]L1zc", "`gys]b519]Sah9l1y/&{OJ;sDWu1y%(FP`c5!T%%c_F", "24Jke:v}DA_[=|NBNs]KiJ91%(+zi;9SP0kxORFO", 'rjD_l$exb}ssKRF3WkU"B0#AeXd&z&~@)c"PRJ(FRXPrv7M~8&4i{8D', 'MGv^T#>%4znZxtz"GveZyqG0`]}5E*ECMGb9*QXi:_IfO', "!|}^HgtQOmUP4U;Ee2ik,;%O", "@jT?x+X%G4UPZ,a8!`>sMx>8lXxU`>x0cs7oy", "eX6iiU:FjntrycG}1.)o:2QxH4aZD", "/99NUsE/[mdm+baFOti]S;WAOgTbm|v3e2#_3", ".j6PrbzB|m4WTHg@UKussqaiK)+OgB8BQZr@FZ_iqt8", "<~AoRE2H}g6HilKGC0E>y", 'x,W`@Q0CP_U^.|qKar@"bJD', '3v!Z6hT#X/q(b3IF+"=u?mvg1}8(}l`0X*UqXx`mqt}5u>/}yA_`%j<}%/KRO', "b2qoEh.Fw)2Uw%qK1,^9CZ%O", ":r&],<>@R)c7y.+}`2<ZYRw3%W?", '@tpsv+~%g4H+t1e[Y.ka0Pwiv4$AcbcX>yY"Rt^gx_Um*[F}', 'Y":?3Z]#r)/>Zt?>D#$_rTFHF)XUW|KGAkW`I${%A&,BGYjA', 'r~^sVqHUh}yEJQCCTX"9b,Nik', '"v[k6xaiXA2KB>9XD@IoMSnC]Teb57', "+ESiT?B#Y!#ZE|.}]_g]h2NH_)hmzc1XO_7", "b4Jz?!c+2rABwqC1NtSxQgmFhn6H39DGiP(soQD", 'M?z+vbPFp!s!a|VF?yulC0uk#w*,Htz}}&$"wUeEqg^@mTZ}VD', "mE#aMrO+QAHR4H>8W,xiYTu0n&PQS|41o~$.f4uk*Tm8B:aFv)W@Jaz1Yr8", '1`:?=1zz.H[BURWBu"<Pe%{U6T:fX[]0o`9NJ10x4zA4TU.*)]/@Ex6#[&<', 'D(8@Y^&%$z"u.lh>C0BZmT2gygD]URZ}z#?iB.<Hvw', "b)s^(0%iCA`Z#79AW4<CssJ@eX", "[o3>am4TpzuQ3JSB", "}`t5:J[Tpz[;N,SSQ!yi}q;x4!{=`|Nv;2_>Qa*}IX4Z=7", "g2Ok5Uh@dH(*H,}Fu)NsY,Mi5aGce&,E!lr^manC;}:mz>N}v/Qkbs1s;/", "@]i$KrI/<HS", "[oJkK$$EF4kj(t^}a,FoV4zx5y~,O1f*R,Ux)tr+k5", '_~<9)JU`&tW|u>Q>"]29', 'pyix%YJ8U]Y^S3"GAtmxj1WA]T1', "c]s@Hsdg_Tfzy%[>E@bx*P<iA/2rD.N34|H5uU,A@(y,[%<Sg42x.=i?X/", ">jINWtL#n&`Z4|KX7@0ZaTBz5y;fw7|0b`OR)?l7", "4*_$wqPO|&Zb;75y", "{_Aolg{g#w]Qmr@@T]hKnEdO", "Gg4Z`<,x#z:t_1V>kO", '@_JkKrmgX/twQr8"&0m_0ZUmz5ht6Jg87(w^m=~O', "cs~{1]D", "9~0Zw4zCJ]UZ7N", "cl$x0]DCF|", "l]&x.=Xiq&d/Kc#>&#(uzLv}O/D)w7", 'J`P`dun#Y?wa7Y@@Y,UiF+$Eh]o>e:U"0,O', "v~7RT?x#k", 'Q"g`PVq7', "3oPkEZDT9}5~0.71Vc6Kj?mO", "Ss_$&4A7`/>UG7h0=),k??FhEt4ZD", "+G7>oZP}5a0a5YaENj+li1SBJ/`88TjBW,g`gmCQ>r/H(Rk3yl4K~:AL|A", "{~~P*rK1ft4P([s}7/!PQq?HX]SWP9Xl9jo_QS@i9", "{jdx;J(@+|pa<btG[l7", "(@F`#QD", "Hgx@lSdi,?cRCl_", "78r@W1R#[gqu*R,>#gNx|u%Hl)Qw~lg~rr6xQsQk[/{U8rzA", 'Ng,_~SBz"/LtN[wSH*!k4tO?j]"ct>n@O@D]SPkAf}lR}|JE0c~u$a)O', "pyM`,<w3u)`AO", '9~Zk8]i32r,w5NXy)"i{`!D', 'W"+^URWkmmw`x:n1[.7@F+@FZT5CR:iAzsaKeuP}o_Kcwlv}.]O', '`26"0;M@?Hz~ZBv<w/L"!#%Hz5i;Y9`FR!?xL.|L9', "C~AoHqq0z);A.|A>X*Xk%Y(}P_f^j&$}t08RC$fH{/m(IP/<s*d_iEtQZXa", 'Oo"KiL4k[Wtx8;*3g_"ZFj1T"&&jN[c"rrk{IZ.grw', "er2KK:)~an_`GYUB.2fNVSAx%/|HU9v3Hlix_=c3%t/;O", "XgpshutA`ts6}q[EF.1s_1fO", "ov}@,`iiu|1ReBV0Ale]4T6#ftv4cS|0Qbz+sg>@;])A:b5", 'r)m_I{vgj}Zfe99Cb)@iNUAT[AE,Q&cXOW(xusZg/)(uwqc"', "!j85g<U~ur^sUtP>v~3>xm!06}]UT;sS", ".||ih.di&m%Uo,OB1&i_4sjBX_f^FRF}_*`oX", "hb9s~gbkQ_6)Nt=<E/SaZ=r8{&", 'hZ!PUE$B]T$&bUn~IXVs&s`OOAt9F9RS!jC"OL67', "{`[_RE_mdHXR5YjSuD", 'P2"]b45Cxnijt>A>@O', "w#cN!Vxnt4T^&rH", '$jvsf?*H0H+QE3nG_~)`QSHOW&ORrr.}6jcN~uBzx}xu8.<"WD', '{tjsMgALkTA`>lO1$*lRWR]CJm__rSZ"Q`B>LxE/[gH)>q=l', "Uc&_K%JFqm+QB,I1I2~uJ{!C7/hsf;N3b2)kx+]T9n/5E3F<", '4"LuAUQ0+4XHLPjS&l(i', 'c~|u7?*m"&z+sS>@!4Ul$JVT7/2BWUn~', "t,O$LuoBq/yU}>2}<]J]ShIB:n3", "4cWz#Q/LT4(=/<OB#*:z_aU~Qt&X[:[l6_coX:?O.ybQp,|0,0{>?^:O", "Nt:zOV6TDW4x.T{~s)<_7#rHvXZ9;U4B*vWoU?bB$![RPtwl%.}R&4yxmAvcO", "xy/@j1B1A]v", "_~!]>r}%k}?(`bk", "/j]inT4Q#W[;o:cXj*P>b?bBom+^EHL05@z_t=}O", "6tQPQqr8r!l4]P1BNogk8+`i:]u10.MKc8jq;u6B+|)bv>]E(_buTb)+,/B", 'd2#xa#[BPtVNj&_S|0C".qe#Byk%5YDB%k~K7tlzing(4JEXt"{`2;zzsr4iO', "v.hK>%UFurtK#Hw3)kd_dqVxm!E", 'ay0ZGZzz$rDk@9z*c&j^>8]#W}twrT)Bp"L9exJi24$JkYz', "t,]Ko0(8OA@U}7gK;*u@7sRT@(zcht4BEv<PX", 'NtRZq`>?Pt#iy%0"=`Mo<8018]}E}lv3}_Ok', "?jo]FZCCm/8UrSIF", "n`/^BrKA)Ar(`T|", '7_@"Y^3FcnI?CN{"]k7', "Og5+ktY8~HXChQh8yt]x~rsxkaMNJQp<G.VNQ:S7~TJ@G3UCaD", "dc1^3u5B{tqZWHOB.2<_#jviogRo`b83Q|^l!V/1}tTbLJ1Cvv95", 'ogy"Eh~?)]("6YeKR*]99=$BEtL#}qv}^jF>ca?O', "^|Lx{P5Lu|Mgg12}&o.Z_LSCRyP|.lHS%/|x/", '%.q^y0>Jp4#41:WXPlL"XUpA=z{Rq|r@=*Tz', "Zk9^AJnkAgv", "86EY_c~G", 'tgx)~ca"', 'n.$o$QV"', "h0+CDZ7>", "qt>fo93m", "@]uE?9y", "Th>ff9pm", "!^*g^bOm", "=taC", "{Hyq71%("]), cj(zj = function(...tt) {
      cj(tt[Sj[12]] = Sj[1], tt[-Sj[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[Sj[13]] = Sj[19], tt[-Sj[14]] = []);
      try {
        cj(tt[Sj[13]] = Object, tt[-Sj[14]][Sj[27]]("".__proto__.constructor.name))
      } catch (Rj) {}
      tt: for (tt[Sj[15]] = Sj[1]; tt[Sj[15]] < tt[-Sj[16]][Sj[12]]; tt[Sj[15]]++) try {
        for (tt[Sj[13]] = tt[-Sj[16]][tt[Sj[15]]](), tt[Sj[17]] = Sj[1]; tt[Sj[17]] < tt[-Sj[14]][Sj[12]]; tt[Sj[17]]++)
          if (typeof tt[Sj[13]][tt[-Sj[14]][tt[Sj[17]]]] === Sj[18]) continue tt;
        return tt[Sj[13]]
      } catch (Rj) {}
      return tt[Sj[13]] || this
    }() || {}, lj = zj.TextDecoder, Bj = zj.Uint8Array, Yj = zj.fC, Nj = zj.String || String, vj = zj.Array || Array, Oj = function(...tt) {
      return cj(tt[Sj[12]] = Sj[1], tt[Sj[28]] = new vj(Sj[43]), tt[Sj[20]] = Nj[Sj[25]] || Nj.fromCharCode, tt[-Sj[3]] = []),
        function(...jt) {
          for (cj(jt[Sj[12]] = Sj[2], jt[Sj[2]] = Sj[19], jt[Sj[20]] = Sj[19], jt[Sj[22]] = jt[Sj[1]][Sj[12]], tt[-Sj[3]][Sj[12]] = Sj[1]), jt[-Sj[21]] = Sj[1]; jt[-Sj[21]] < jt[Sj[22]];) cj(jt[Sj[20]] = jt[Sj[1]][jt[-Sj[21]]++], jt[Sj[20]] <= Sj[41] ? jt[Sj[2]] = jt[Sj[20]] : jt[Sj[20]] <= 223 ? jt[Sj[2]] = (31 & jt[Sj[20]]) << Sj[24] | jt[Sj[1]][jt[-Sj[21]]++] & Sj[23] : jt[Sj[20]] <= 239 ? jt[Sj[2]] = (15 & jt[Sj[20]]) << Sj[26] | (jt[Sj[1]][jt[-Sj[21]]++] & Sj[23]) << Sj[24] | jt[Sj[1]][jt[-Sj[21]]++] & Sj[23] : Nj[Sj[25]] ? jt[Sj[2]] = (jt[Sj[20]] & Sj[7]) << 18 | (jt[Sj[1]][jt[-Sj[21]]++] & Sj[23]) << Sj[26] | (jt[Sj[1]][jt[-Sj[21]]++] & Sj[23]) << Sj[24] | jt[Sj[1]][jt[-Sj[21]]++] & Sj[23] : (jt[Sj[2]] = Sj[23], jt[-Sj[21]] += Sj[15]), tt[-Sj[3]][Sj[27]](tt[Sj[28]][jt[Sj[2]]] || (tt[Sj[28]][jt[Sj[2]]] = tt[Sj[20]](jt[Sj[2]]))));
          return tt[-Sj[3]].join("")
        }
    }()), cj(rj = (...tt) => {
      cj(tt[Sj[12]] = Sj[2], tt[-Sj[39]] = Sj[1]);
      for (const jt in tt[Sj[1]]) tt[-Sj[39]]++;
      return tt[-Sj[39]]
    }, oj = () => {
      Jj++ === Sj[8] && ((0, Rt.n)() && (0, pt[Sj[42]])("4 "), Jj = Sj[1])
    }), nj = function(tt) {
      function jt(...tt) {
        return tt[Sj[12]] = Sj[2], typeof ij[tt[Sj[1]]] === Sj[18] ? ij[tt[Sj[1]]] = function(...tt) {
          for (cj(tt[Sj[12]] = Sj[2], tt[Sj[28]] = 'yVmBHjnGCcXLIQRtx)T_>}4q7U35p<|=2{dl#z8*;,AS":1.Oie[gE^!D0w@hN]~r`JFZvK&+$/asfoM?9bku%PW6Y(', tt[Sj[0]] = "" + (tt[Sj[1]] || ""), tt[Sj[15]] = tt[Sj[0]].length, tt[Sj[40]] = [], tt[Sj[8]] = Sj[1], tt[Sj[24]] = Sj[1], tt[Sj[7]] = -Sj[2]), tt[Sj[3]] = Sj[1]; tt[Sj[3]] < tt[Sj[15]]; tt[Sj[3]]++)
            if (tt[Sj[34]] = tt[Sj[28]].indexOf(tt[Sj[0]][tt[Sj[3]]]), tt[Sj[34]] !== -Sj[2])
              if (tt[Sj[7]] < Sj[1]) tt[Sj[7]] = tt[Sj[34]];
              else {
                cj(tt[Sj[7]] += tt[Sj[34]] * Sj[29], tt[Sj[8]] |= tt[Sj[7]] << tt[Sj[24]], tt[Sj[24]] += (tt[Sj[7]] & Sj[30]) > Sj[31] ? Sj[32] : Sj[33]);
                do {
                  cj(tt[Sj[40]].push(tt[Sj[8]] & Sj[11]), tt[Sj[8]] >>= Sj[3], tt[Sj[24]] -= Sj[3])
                } while (tt[Sj[24]] > Sj[7]);
                tt[Sj[7]] = -Sj[2]
              } return tt[Sj[7]] > -Sj[2] && tt[Sj[40]].push((tt[Sj[8]] | tt[Sj[7]] << tt[Sj[24]]) & Sj[11]), Mj(tt[Sj[40]])
        }(Rj[tt[Sj[1]]]) : ij[tt[Sj[1]]]
      }
      if ((arguments[jt(125)] > Sj[2] && arguments[Sj[2]] !== Sj[19] ? arguments[Sj[2]] : Sj[38]) && (0, yt.g)(tt)) return;
      const bt = window[jt(126)];
      if (typeof bt !== jt(Sj[41]) + "on" || tt instanceof bt || (0, ht.E)(tt))
        if (tt[jt(Sj[43]) + jt(129)] === Sj[38]) {
          function dt(...tt) {
            for (cj(tt[Sj[12]] = Sj[2], tt[-Sj[45]] = '4(?HusO&EQW6rhZl/0$,M:+LiCS]GJX`;vgpe^I2_)y<Kx=nd">{zT}c51~.3fkDb9YRFtU[qaB%j7*NP@oAm#w|!8V', tt[Sj[0]] = "" + (tt[Sj[1]] || ""), tt[Sj[4]] = tt[Sj[0]].length, tt[Sj[17]] = [], tt[Sj[42]] = Sj[1], tt[Sj[24]] = Sj[1], tt[-Sj[46]] = -Sj[2]), tt[-Sj[44]] = Sj[1]; tt[-Sj[44]] < tt[Sj[4]]; tt[-Sj[44]]++)
              if (tt[Sj[6]] = tt[-Sj[45]].indexOf(tt[Sj[0]][tt[-Sj[44]]]), tt[Sj[6]] !== -Sj[2])
                if (tt[-Sj[46]] < Sj[1]) tt[-Sj[46]] = tt[Sj[6]];
                else {
                  cj(tt[-Sj[46]] += tt[Sj[6]] * Sj[29], tt[Sj[42]] |= tt[-Sj[46]] << tt[Sj[24]], tt[Sj[24]] += (tt[-Sj[46]] & Sj[30]) > Sj[31] ? Sj[32] : Sj[33]);
                  do {
                    cj(tt[Sj[17]].push(tt[Sj[42]] & Sj[11]), tt[Sj[42]] >>= Sj[3], tt[Sj[24]] -= Sj[3])
                  } while (tt[Sj[24]] > Sj[7]);
                  tt[-Sj[46]] = -Sj[2]
                } return tt[-Sj[46]] > -Sj[2] && tt[Sj[17]].push((tt[Sj[42]] | tt[-Sj[46]] << tt[Sj[24]]) & Sj[11]), Mj(tt[Sj[17]])
          }

          function qt(...tt) {
            return tt[Sj[12]] = Sj[2], typeof ij[tt[Sj[1]]] === Sj[18] ? ij[tt[Sj[1]]] = dt(Rj[tt[Sj[1]]]) : ij[tt[Sj[1]]]
          }

          function Kt(...tt) {
            cj(tt[Sj[12]] = Sj[1], tt[Sj[20]] = function(tt) {
              var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt = tt.length;
              if (Vt < Sj[0]) return Sj[1];
              if (cj(jt = Math.max(...tt), bt = Math.min(...tt)), jt === bt) return Sj[1];
              for (cj(dt = Array(Vt - Sj[2]).fill(Number.MAX_SAFE_INTEGER), qt = Array(Vt - Sj[2]).fill(Number.MIN_SAFE_INTEGER), Kt = Math.ceil((jt - bt) / (Vt - Sj[2])), Wt = Sj[1]), Dt = Sj[1]; Dt < Vt; Dt++) tt[Dt] !== bt && tt[Dt] !== jt && cj(Wt = Math.floor((tt[Dt] - bt) / Kt), dt[Wt] = Math.min(dt[Wt], tt[Dt]), qt[Wt] = Math.max(qt[Wt], tt[Dt]));
              for (cj(Qt = Number.MIN_SAFE_INTEGER, Ct = bt), Jt = Sj[1]; Jt < Vt - Sj[2]; Jt++) dt[Jt] === Number.MAX_SAFE_INTEGER && qt[Jt] === Number.MIN_SAFE_INTEGER || cj(Qt = Math.max(Qt, dt[Jt] - Ct), Ct = qt[Jt]);
              return Qt = Math.max(Qt, jt - Ct)
            }, console.log(tt[Sj[20]]))
          }
          qt(130) + "z" in Hj && Kt(), (0, pt[Sj[42]])("2 " + (0, It[Sj[20]])(tt))
        } else rj(tt) < 10 ? (0, pt[Sj[42]])("3 ") : oj();
      else(0, pt[Sj[42]])("5 ")
    }, ot.k.subscribe("customBindingsChanged", (() => {
      mj()
    }));
    let ej = !1,
      Uj = !1;
    const Gj = () => ej || Uj && st.b.isInGame(),
      xj = tt => {
        Gj() && tt.preventDefault()
      };
    ot.k.subscribe("displaymodeFullscreenChange", (tt => {
      hj()
    })), ot.k.subscribe("pointerLockUpdate", (tt => {
      ej = tt, hj(), Zj()
    })), ot.k.subscribe("freeCursorUpdate", (tt => {
      Uj = tt, hj(), Zj()
    }));
    const hj = () => {
        window.removeEventListener("wheel", xj), mt.isIframed && !(0, Dt.k)() && (ej || Uj) && window.addEventListener("wheel", xj, {
          passive: !1
        })
      },
      Zj = () => {
        window.removeEventListener("wheel", Pj), (ej || Uj) && window.addEventListener("wheel", Pj, {
          passive: !1
        })
      },
      Pj = tt => {
        !0 === tt.ctrlKey && Gj() && tt.preventDefault()
      };

    function uj(tt) {
      ot.k.kC("QTEMouseState", {
        isDown: tt
      })
    }

    function gj(tt) {
      var jt, bt, qt, Kt, Wt, Dt, Qt, Ct;
      const Jt = (0, Mt.g)();
      Jt.Ajt = null !== (jt = function(tt, jt) {
        var bt, dt;
        if (!pj) return null;
        const qt = tt.bloxd;
        Qj ??= qt.getMetaInfo("Board").rootId;
        const Kt = null !== (bt = null === jt || void 0 === jt ? void 0 : jt.Z6) && void 0 !== bt ? bt : null;
        if (!Kt || qt.getMetaInfo(Kt).rootId !== Qj) return null;
        const Wt = null !== (dt = null === jt || void 0 === jt ? void 0 : jt.position) && void 0 !== dt ? dt : null;
        if (qt.playerCanChangePos(tt.xG, Wt[0], Wt[1], Wt[2])) return null;
        const Dt = (tt, jt, bt) => {
          const dt = qt.blockDataOwner.getBlockData(tt, jt, bt),
            Kt = null === dt || void 0 === dt ? void 0 : dt.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return et.singleLineBoardActions.has(Kt)
        };
        if (Dt(Wt[0], Wt[1], Wt[2])) return null;
        let Qt;
        tt.Ibt && (Qt = [...tt.Ibt], tt.m_(Qt, Qt));
        const Ct = (Qt ? tt.camera.Z8 : 0) + qt.getBlockReach(tt.xG);
        return tt.pickBlock(Qt, tt.Tbt, Ct, ((jt, bt, dt, Kt) => 0 !== jt && ("Board" !== qt.getMetaInfo(jt).rootName || qt.playerCanChangePos(tt.xG, bt, dt, Kt) || Dt(bt, dt, Kt))))
      }(Jt, Jt.Ajt)) && void 0 !== jt ? jt : Jt.Ajt;
      const pt = null !== (bt = null === (qt = Jt.Ajt) || void 0 === qt ? void 0 : qt.position) && void 0 !== bt ? bt : null,
        It = null !== (Kt = Jt.Tbt) && void 0 !== Kt ? Kt : Jt.camera.h_(),
        nt = Mt.h.localPlayerPickActionHelper.getPickEntityResult(It),
        rt = null !== (Wt = Jt.Ajt) && void 0 !== Wt && Wt.Z6 ? (0, Zt.e)(Jt.Ajt.Z6) : "Air",
        it = tt === Tt.c.UpFirePrimary || tt === Tt.c.UpFireSecondary,
        Rt = it ? "onPlayerClickUp" : "onPlayerClick",
        zt = it ? tt === Tt.c.UpFireSecondary : tt === Tt.c.DownFireSecondary,
        lt = !it && (0, dt.getWasDoubleClick)();
      ot.k.kC("mouseState", {
        fD: tt,
        isDown: !it
      }), (0, dt.sendColyMessage)(Vt.Jh, {
        fD: tt,
        wD: lt,
        MW: pt,
        HW: nt
      }, !0), (0, Mt.d)().client.triggerGameCallback(Rt, Jt.xG, zt, null !== (Dt = null === pt || void 0 === pt ? void 0 : pt[0]) && void 0 !== Dt ? Dt : null, null !== (Qt = null === pt || void 0 === pt ? void 0 : pt[1]) && void 0 !== Qt ? Qt : null, null !== (Ct = null === pt || void 0 === pt ? void 0 : pt[2]) && void 0 !== Ct ? Ct : null, rt, nt)
    }
    window.addEventListener("keydown", (tt => {
      ["ArrowUp", "ArrowDown"].includes(tt.key) && tt.preventDefault()
    })), document.addEventListener("keydown", (tt => {
      (0, xt.b)(tt, (() => {
        const tt = (0, Mt.g)();
        return (0, Gt.C)(tt) || !1 !== tt.aY.canCustomiseChar
      }))
    }))
  },
  40566: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      g: () => Wt
    });
    var dt = bt(39889);
    let qt = !1;

    function Kt() {
      return qt
    }

    function Wt(tt) {
      qt = tt, tt ? dt.d.setMultiplierType("emoteWheel", 0) : dt.d.removeMultiplier("emoteWheel")
    }
  },
  40578: (tt, jt, bt) => {
    function dt(tt) {
      return Boolean(tt.aY.useInventory && tt.aY.useFullInventory && tt.lN.Kdt(tt.xG))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40485: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      i: () => qt
    });
    var dt = bt(38603);

    function qt(tt, jt) {
      return {
        replayedClipName: tt,
        replayedClipAgeSeconds: jt
      }
    }

    function Kt(tt, jt, bt, qt, Kt) {
      const Wt = function(tt) {
          if ("object" !== typeof tt || null === tt) return null;
          const {
            replayedClipName: jt,
            replayedClipAgeSeconds: bt
          } = tt;
          return "string" === typeof jt && "number" === typeof bt ? {
            ob: jt,
            rb: bt
          } : null
        }(bt),
        Dt = null === Wt ? bt : null,
        {
          ob: Qt = null,
          rb: Ct = 0
        } = null !== Wt && void 0 !== Wt ? Wt : {};
      tt.animateEntity(jt, dt.e.Custom, Dt, qt, Kt, Qt, Ct)
    }
  },
  40571: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt
    });
    var dt = bt(39838),
      qt = bt(348),
      Kt = bt(2381);

    function Wt() {
      var tt, jt, bt, dt;
      const Wt = (0, Kt.g)(),
        Dt = null !== (tt = null === (jt = Wt.lN.jdt(Wt.xG)) || void 0 === jt ? void 0 : jt.selectedItem) && void 0 !== tt ? tt : null,
        Qt = Dt ? (0, Kt.d)().getItemStat(Wt.xG, Dt.name, "attackCooldownMs") : null,
        Ct = (0, qt.kd)(Qt, null === Dt || void 0 === Dt || null === (bt = Dt.attributes.customAttributes) || void 0 === bt || null === (dt = bt.enchantments) || void 0 === dt ? void 0 : dt["Attack Speed"]);
      return Math.max(56, Math.ceil((Ct + 30) / 3))
    }
    class Dt {
      constructor(tt, jt) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [tt], this.dueMs = tt, this.intervalMs = jt
      }
      spacedBy(tt, jt) {
        if (tt === this.intervalMs) return this;
        const bt = this.tries[this.tries.length - 1],
          dt = new Dt(bt, tt);
        return dt.dueMs = Math.max(bt, jt - tt), dt
      }
      nextDueMs() {
        const tt = this.tries[this.tries.length - 1];
        return Math.max(tt + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(tt, jt) {
        this.tries.push(tt), this.tries.length > 3 && this.tries.shift(), this.dueMs = jt
      }
    }
    var Qt = bt(40566),
      Ct = bt(1328);
    class Jt {
      constructor() {
        this.timer = null, this.tries = new Dt(0, 0), this.check = () => {
          const tt = Date.now(),
            jt = this.tries.spacedBy(Wt(), tt),
            bt = jt.nextDueMs();
          if (tt < bt) this.schedule();
          else {
            if (jt.noteTry(tt, bt), this.tries = jt, (0, Ct.z)() && !(0, Qt.e)()) {
              var qt, Dt;
              (0, dt.h)();
              const tt = (0, Kt.g)();
              null === (qt = tt.lN.Ydt(tt.xG)) || void 0 === qt || null === (Dt = qt.oN) || void 0 === Dt || Dt.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var tt;
        null === (tt = Jt.running) || void 0 === tt || tt.stop(), Jt.running = this, this.tries = new Dt(Date.now(), Wt()), this.schedule()
      }
      static stopRunning() {
        var tt;
        null === (tt = Jt.running) || void 0 === tt || tt.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Jt.running === this && (Jt.running = null)
      }
      schedule() {
        const tt = Date.now(),
          jt = this.tries.spacedBy(Wt(), tt).nextDueMs() - tt;
        this.timer = setTimeout(this.check, Math.min(jt, 100))
      }
    }
    Jt.running = null
  },
  40487: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Tt,
      f: () => Jt,
      h: () => It,
      l: () => pt,
      p: () => nt,
      t: () => Vt
    });
    var dt = bt(40491),
      qt = bt(38636),
      Kt = bt(2367),
      Wt = bt(2065),
      Dt = bt(19),
      Qt = bt(2381);
    const Ct = new dt.c;

    function Jt() {
      return Ct
    }

    function Vt() {
      Ct.clear()
    }

    function pt() {
      for (const tt of Ct.ids()) {
        const jt = Ct.getName(tt);
        void 0 !== jt && Wt.d.delete(jt)
      }
      Vt(), Dt.k.kC("playerRosterChanged", Ct.ids())
    }

    function It(tt, jt) {
      var bt, dt;
      if (Ct.has(tt)) return Ct.getSetting(tt, jt);
      const qt = (0, Qt.g)();
      return null === (bt = qt.WE[qt.xG]) || void 0 === bt || null === (dt = bt[tt]) || void 0 === dt ? void 0 : dt[jt]
    }

    function Tt(tt) {
      const {
        added: jt,
        removed: bt,
        settingChanges: dt
      } = Ct.apply(tt);
      for (const {
          playerId: qt,
          name: Kt
        }
        of bt) void 0 === Kt || ot(qt) || Wt.d.delete(Kt);
      for (const {
          playerId: Kt,
          settings: Wt
        }
        of dt)
        if (ot(Kt)) nt(Kt, Wt);
        else
          for (const tt in Wt)(0, qt.o)(Kt, tt, Wt[tt]);
      (jt.length > 0 || bt.length > 0) && Dt.k.kC("playerRosterChanged", Ct.ids())
    }

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ct.getSettings(tt);
      if (jt) {
        (0, qt.g)(tt);
        for (const bt in jt)(0, qt.c)(tt, bt, jt[bt])
      }
    }

    function ot(tt) {
      return tt === (0, Qt.g)().mG || (0, Qt.d)().client.hasEntity(tt)
    }(0, Kt.onGameReset)(Vt)
  },
  39607: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ot,
      h: () => Bt,
      k: () => Nt,
      n: () => vt,
      r: () => St
    });
    var dt = bt(38543),
      qt = bt(39612),
      Kt = bt(365),
      Wt = bt.n(Kt),
      Dt = bt(4651);
    const Qt = new dt.sI,
      Ct = new dt.sI,
      Jt = new dt.sI,
      Vt = new dt.sI,
      pt = new dt.sI,
      It = [0, 0, 0],
      Tt = {
        x: 0,
        y: 0
      },
      nt = new dt.sI(1, 0, 0),
      ot = new dt.sI(0, 1, 0),
      rt = dt.Matrix.Identity(),
      it = new dt.Matrix,
      Rt = new dt.Matrix,
      zt = new dt.sI,
      lt = new qt.e(0, 0, 0, 0);

    function Bt(tt, jt) {
      var bt, qt;
      const Kt = Yt(tt, jt);
      if (Kt) {
        const tt = Kt.x,
          jt = Kt.y,
          bt = tt - 50,
          dt = jt - 50;
        return Math.abs(bt) <= Dt.e && Math.abs(dt) <= (0, Dt.n)() ? {
          x: tt,
          y: jt
        } : Ht(bt, dt)
      }
      Jt.ljt(jt[0], jt[1], jt[2]),
        function(tt) {
          const jt = tt.zJ.nqt(),
            bt = jt ? dt.Matrix.FromArrayToRef(jt.worldMatrix, 0, Rt) : tt.zJ.Hx().activeCamera.getWorldMatrix();
          dt.sI.TransformNormalToRef(nt, bt, Vt), Vt.normalize(), dt.sI.TransformNormalToRef(ot, bt, pt), pt.normalize()
        }(tt);
      const Wt = dt.sI.Dot(Jt, Vt);
      let Qt = -dt.sI.Dot(Jt, pt);
      Math.abs(Wt) < .001 && Math.abs(Qt) < .001 && (Qt = -1);
      const Ct = null !== (bt = null === (qt = tt.zJ.nqt()) || void 0 === qt ? void 0 : qt.projectionMatrix) && void 0 !== bt ? bt : tt.zJ.Hx().activeCamera.getProjectionMatrix().m;
      return Ht(Wt * Ct[0], Qt * Ct[5])
    }

    function Yt(tt, jt) {
      const bt = tt.zJ.Hx(),
        qt = bt.HI(),
        Kt = qt.getRenderWidth(),
        Wt = qt.getRenderHeight();
      lt.width = Kt, lt.height = Wt;
      const Dt = tt.zJ.nqt(),
        Jt = Dt ? zt.ljt(Dt.eye[0], Dt.eye[1], Dt.eye[2]) : tt.zJ.camera.globalPosition;
      Qt.ljt(Jt.x + 10 * jt[0], Jt.y + 10 * jt[1], Jt.z + 10 * jt[2]);
      const Vt = Dt ? dt.Matrix.FromArrayToRef(Dt.viewProjectionMatrix, 0, it) : bt.getTransformMatrix();
      return dt.sI.ProjectToRef(Qt, rt, Vt, lt, Ct), Ct.z < 0 || Ct.z > 1 ? null : (Tt.x = Ct.x / Kt * 100, Tt.y = Ct.y / Wt * 100, Tt)
    }

    function Nt(tt, jt) {
      return Bt(tt, Mt(tt, jt))
    }

    function vt(tt, jt) {
      const bt = Yt(tt, Mt(tt, jt));
      return bt && {
        x: bt.x,
        y: bt.y
      }
    }

    function Ot(tt) {
      var jt, bt;
      return 1 / (null !== (jt = null === (bt = tt.zJ.nqt()) || void 0 === bt ? void 0 : bt.projectionMatrix[0]) && void 0 !== jt ? jt : tt.zJ.Hx().activeCamera.getProjectionMatrix().m[0])
    }

    function St(tt, jt, bt) {
      const dt = tt.zJ.nqt(),
        qt = dt ? dt.worldMatrix : tt.zJ.Hx().activeCamera.getWorldMatrix().m,
        Kt = tt.ZV;
      for (let Wt = 0; Wt < 3; Wt++) jt[Wt] = qt[12 + Wt] + Kt[Wt], bt[Wt] = qt[8 + Wt];
      Wt().normalize(bt, bt)
    }

    function Mt(tt, jt) {
      const bt = tt.ZV,
        dt = tt.zJ.nqt(),
        qt = dt ? zt.ljt(dt.eye[0], dt.eye[1], dt.eye[2]) : tt.zJ.camera.globalPosition;
      return It[0] = jt[0] - bt[0] - qt.x, It[1] = jt[1] - bt[1] - qt.y, It[2] = jt[2] - bt[2] - qt.z, Wt().normalize(It, It), It
    }

    function Ht(tt, jt) {
      return (0, Dt.h)(tt, jt, Dt.e, (0, Dt.n)())
    }
  },
  40524: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = bt(19),
      qt = bt(1328),
      Kt = bt(2461);
    const Wt = "Reconnecting";
    class Dt {
      constructor(tt) {
        this.hooks = tt, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = tt => {
          tt.persisted || this.leave()
        }, this.controller = new Kt.i((jt => tt.reconnect(jt)), {
          isSessionLive: () => !this.ended && tt.isLive(),
          onPhaseChanged: tt => {
            this.onPhaseChanged(tt)
          },
          onReconnected: jt => {
            tt.onReconnected(jt)
          },
          onGaveUp: jt => {
            !this.ended && tt.isLive() && tt.onGaveUp(this.sessionBased, jt)
          }
        })
      }
      onInitialInfo(tt, jt) {
        this.graceMs = tt, this.sessionBased = jt
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(tt) {
        this.ended || this.controller.onConnectionLost(tt, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const tt = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          jt = this.controller.heldToken;
        this.end(), tt && "" !== jt && this.hooks.releaseSeat(jt)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(tt) {
        const jt = (0, Kt.w)(tt);
        jt !== this.stopped && (this.stopped = jt, this.hooks.freeze(jt));
        const bt = "frozen" === tt || "resuming" === tt && this.frozen;
        bt && !this.frozen ? (0, qt.v)(Wt, {
          overridesPause: !0
        }) : !bt && this.frozen && (0, qt.s)(Wt), this.frozen = bt, this.setListening("connected" !== tt), dt.k.kC(Kt.v, bt ? "frozen" : tt)
      }
      setListening(tt) {
        tt !== this.listening && (this.listening = tt, tt ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
  },
  40527: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = tt, this.now = jt, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          const tt = this.now(),
            jt = tt - this.lastCheckAt <= 2e3;
          this.lastCheckAt = tt;
          const bt = "visible" === document.visibilityState;
          !bt || jt && this.wasVisible || (this.resumedAt = tt), this.wasVisible = bt, bt && tt - this.lastHeardAt > 12e3 && tt - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = jt(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
  },
  40471: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt
    });
    var dt = bt(182),
      qt = bt(365),
      Kt = bt.n(qt),
      Wt = bt(37812),
      Dt = bt(37816),
      Qt = bt(2381);
    const Ct = dt.e.ao * dt.e.playerEyeToHeightRatio,
      Jt = 250,
      Vt = 1.1,
      pt = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(tt, jt) {
          this.entities.set(tt, jt)
        }
        update(tt, jt) {
          const bt = this.entities.get(tt);
          this.entities.set(tt, jt);
          const dt = this.playing.get(tt);
          dt && (bt && bt.soundName === jt.soundName ? (dt.sound.setRelativeVolume(jt.volume), dt.sound.rate(jt.rate), dt.sound.setPannerAttr({
            refDistance: jt.refDistance
          })) : this.stopEntity(tt))
        }
        remove(tt) {
          this.stopEntity(tt), this.entities.delete(tt)
        }
        BJ(tt) {
          this.msSinceLastScan += tt, this.msSinceLastScan < Jt || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(tt) {
          const jt = this.playing.get(tt);
          jt && (jt.sound.stop(), this.playing.delete(tt))
        }
        startEntity(tt, jt, bt) {
          const dt = (0, Dt.e)(jt.soundName);
          if (!dt) return console.error(`AudioEntityManager: no sound found for "${jt.soundName}", dropping audio entity ${tt}`), void this.remove(tt);
          const qt = Wt.e.play(dt, jt.volume, bt, jt.maxHearDist, jt.refDistance, !0);
          qt.rate(jt.rate), this.playing.set(tt, {
            sound: qt,
            lastPos: Kt().clone(bt)
          })
        }
        scan() {
          const tt = (0, Qt.g)();
          if (!tt) return;
          const jt = tt.lN.zB(tt.xG);
          if (jt)
            for (const [bt, dt] of this.entities) {
              if (!tt.lN.Vbt(bt, "position")) continue;
              const qt = tt.lN.zB(bt),
                Wt = Kt().sqrDist(jt, qt),
                Dt = this.playing.get(bt);
              if (Dt) {
                const tt = dt.maxHearDist * Vt;
                Wt > tt * tt ? this.stopEntity(bt) : Kt().equals(qt, Dt.lastPos) || (Dt.sound.setPosition([qt[0], qt[1] + Ct, qt[2]]), Kt().copy(Dt.lastPos, qt))
              } else Wt <= dt.maxHearDist * dt.maxHearDist && this.startEntity(bt, dt, qt)
            }
        }
      }
  },
  40542: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      g: () => Jt
    });
    var dt = bt(1849),
      qt = bt(182),
      Kt = bt(1819),
      Wt = bt(1934),
      Dt = bt(1215),
      Qt = bt(1145);
    async function Ct(tt, jt) {
      return function(tt) {
        return "object" === typeof tt && null !== tt && tt.code === qt.b.VpnIp.code
      }(jt) && function(tt) {
        return Kt.c.supports("appCheck") && tt.isLoggedIn() && !tt.hasTriedAppAttestation()
      }(tt) && await async function(tt) {
        try {
          const {
            token: jt
          } = await (0, Wt.b)(), {
            "3PSIDMCPP": bt
          } = await (0, Qt.postJsonWithMetricsCookiesAndJsonResponse)(`${Dt.clientSideServerUrls.indexUrl}/index/app-attestation`, {
            appCheckToken: jt
          }, {
            retries: 0
          }, tt.getMetricsCookies());
          return tt.setAppAttestedAuthJwt(bt), !0
        } catch (jt) {
          return jt instanceof dt.c && "failed" === jt.code ? (console.warn("The app couldn't get an App Check token:", jt), tt.markAppAttestationTried()) : console.error("Failed to attest the app:", jt), !1
        }
      }(tt)
    }
    async function Jt(tt, jt) {
      try {
        return await jt()
      } catch (bt) {
        if (!await Ct(tt, bt)) throw bt
      }
      return jt()
    }
  },
  40534: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      c: () => Jt
    });
    var dt = bt(182),
      qt = bt(1955),
      Kt = bt(1226),
      Wt = bt(10105);
    const Dt = [250, 500, 1e3, 2e3, 1250],
      Qt = 406;

    function Ct(tt) {
      if ("object" !== typeof tt || null === tt) return !1;
      const {
        code: jt,
        message: bt
      } = tt, qt = dt.b.duplicateLobbyNameError;
      return (jt === qt.code || jt === Qt) && (bt === qt.text || bt === qt.text + dt.j)
    }
    async function Jt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt.b;
      for (let qt = 0;; qt++) {
        let Wt;
        (0, Kt.t)(jt);
        try {
          return await tt()
        } catch (dt) {
          if (Wt = Dt[qt], void 0 === Wt || !Ct(dt)) throw dt
        }
        await bt(Wt, jt)
      }
    }
    const Vt = new Set([dt.b.duplicateLobbyNameError.code, dt.b.lobbyCantBeCreated.code, dt.b.roomDisposedEarlyError.code, dt.b.roomDisposedLateError.code, dt.b.serverRoomLimitReached.code]);

    function pt(tt) {
      if (Ct(tt)) return !0;
      const jt = (0, Wt.f)(tt);
      return "number" === typeof jt && Vt.has(jt)
    }
  },
  40515: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      e: () => qt
    });
    var dt = bt(19);

    function qt(tt) {
      return "refetchCode" === tt || "devDownloadJson" === tt || tt.startsWith("Plugin")
    }

    function Kt(tt, jt) {
      "refetchCode" !== tt ? "Plugin|MobAiPlugin|ShowPetUi" !== tt ? Promise.all([bt.e(128), bt.e(129), bt.e(118), bt.e(120), bt.e(248)]).then((() => bt(54106))).then((bt => {
        let {
          runClientGameMessage: dt
        } = bt;
        dt(tt, jt)
      })).catch((jt => {
        console.error(`Game message ${tt} failed`, jt)
      })) : dt.k.kC("showPetUi", jt) : dt.k.kC("refetchCode")
    }
  },
  40548: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt
    });
    var dt = bt(10105),
      qt = bt(37988),
      Kt = bt(40550);
    const Wt = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Dt = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Qt(tt, jt) {
      if (tt instanceof qt.g) return {
        at: Wt[jt],
        code: 0
      };
      const bt = (0, dt.f)(tt),
        Qt = "number" === typeof bt ? bt : 0;
      return null !== (0, Kt.f)(Qt).name ? {
        at: "refused",
        code: Qt
      } : {
        at: Dt[jt],
        code: Qt
      }
    }
  },
  10105: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Wt,
      g: () => Dt,
      k: () => Ct,
      l: () => Qt
    });
    var dt = bt(182),
      qt = bt(5363);

    function Kt(tt) {
      return Wt(tt) === dt.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }

    function Dt(tt) {
      var jt;
      return null !== (jt = Object.keys(qt.b).find((jt => qt.b[jt] === tt))) && void 0 !== jt ? jt : null
    }

    function Qt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ct = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10097: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      d: () => Qt
    });
    var dt = bt(348);

    function qt(tt) {
      if (!tt.startsWith("{")) return tt;
      let jt;
      try {
        jt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, dt.Ne)(tt)) return !1;
        const {
          params: jt
        } = tt;
        return void 0 === jt || "object" === typeof jt && null !== jt && Object.values(jt).every((tt => "string" === typeof tt))
      }(jt) ? jt : tt
    }
    var Kt = bt(1204),
      Wt = bt(1274);

    function Dt(tt) {
      return (0, Kt.D)(Wt.g.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Qt(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt(jt)
    }

    function Ct(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt({
        translationKey: "moderation:kicked",
        params: {
          reason: Dt(jt)
        }
      })
    }
  },
  40496: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt
    });
    var dt = bt(1246),
      qt = bt(1412),
      Kt = bt(16),
      Wt = bt(1390),
      Dt = bt(1403),
      Qt = bt(1600),
      Ct = bt(37959);

    function Jt(tt) {
      let {
        CK: jt,
        JK: bt
      } = tt;
      const Jt = null !== jt && void 0 !== jt ? jt : (0, Dt.e)().gameNameWithVariation;
      (0, dt.E)(Jt) && ((0, Ct.j)(), (0, Wt.Z)((() => {
        console.log("Received matchmaking order from game server to game", jt), (0, Kt.j)("inGameReplay"), (0, Qt.navigatePreserveSearch)((0, qt.e)(Jt, null !== bt && void 0 !== bt ? bt : void 0))
      }), "video_start"))
    }
  },
  40493: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      h: () => Qt,
      k: () => Ct,
      l: () => Vt
    });
    var dt = bt(2063),
      qt = bt(19),
      Kt = bt(1461),
      Wt = bt(1290);
    const Dt = new Map;

    function Qt(tt, jt) {
      qt.k.kC("newUiRequest", {
        id: tt,
        clientParameters: jt
      }, !0)
    }

    function Ct(tt) {
      qt.k.kC("removeUiRequest", tt, !0);
      const jt = Dt.get(tt);
      jt && (jt.tearDownNotification(), Dt.delete(tt))
    }

    function Jt() {
      qt.k.kC("clearUiRequests");
      for (const tt of Dt.values()) tt.tearDownNotification();
      Dt.clear()
    }

    function Vt(tt, jt, bt, qt) {
      const Qt = "string" === typeof jt ? {
          translationKey: jt
        } : jt,
        Ct = Kt.NotificationProvider.showPromptPopup({
          title: Qt.translationKey,
          textOpts: {
            title: (0, Wt.h)(Qt.params, dt.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: bt,
          unlockPointerKey: "uiRequestPopup"
        });
      Dt.set(tt, Ct), Ct.getResult().then((jt => {
        Dt.delete(tt), "notificationTornDown" !== jt && qt(jt)
      }))
    }
  },
  40560: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => It,
      d: () => pt
    });
    const dt = "ue:",
      qt = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
      Kt = "[A-Za-z0-9]{1,24}",
      Wt = 15,
      Dt = new RegExp(`^${Kt}$`);
    new RegExp(`^${dt}(${[...qt,"other"].join("|")}):(?:n|k(${Kt})|b(0|[1-9][0-9]?)):([01])([01])$`);

    function Qt(tt, jt, bt, Kt, Qt) {
      const Ct = "string" === typeof tt && qt.includes(tt) ? tt : "other";
      let Jt = "n";
      return "string" === typeof jt ? Jt = Dt.test(jt) ? `k${jt}` : "n" : "number" === typeof bt && Number.isInteger(bt) && bt >= 0 && bt <= Wt && (Jt = `b${bt}`), `${dt}${Ct}:${Jt}:${Kt?1:0}${Qt?1:0}`
    }
    var Ct = bt(1799),
      Jt = bt(1882);
    let Vt = null;

    function pt(tt) {
      const jt = tt instanceof Element && tt !== document.body && tt !== document.documentElement && !(0, Ct.t)(tt) && !tt.closest("#root");
      return {
        editable: (0, Jt.d)(tt),
        outsideView: jt
      }
    }

    function It(tt) {
      return Vt ??= function(tt) {
        try {
          const {
            editable: jt,
            outsideView: bt
          } = pt(tt.target), dt = tt;
          return Qt(tt.type, dt.code, dt.button, jt, bt)
        } catch {
          return Qt(null, null, null, !1, !1)
        }
      }(tt), Vt
    }
  },
  40550: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Qt,
      j: () => Wt,
      l: () => qt
    });
    var dt = bt(182);

    function qt(tt) {
      const jt = tt.endsWith(dt.j);
      return {
        text: (jt ? tt.slice(0, -dt.j.length) : tt) || null,
        dropsCache: jt
      }
    }
    const Kt = "Either your internet isn't working or this is a bug.";

    function Wt(tt, jt) {
      const bt = Qt(tt);
      return null !== bt.name && "" === dt.b[bt.name].text && null !== jt ? jt : bt.reason
    }
    const Dt = "You were removed from the game.";

    function Qt(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const qt = null !== (jt = Object.keys(dt.b).find((jt => dt.b[jt].code === tt))) && void 0 !== jt ? jt : null;
      if (null === qt) return {
        code: tt,
        name: qt,
        reason: null !== bt && void 0 !== bt ? bt : `${Kt}\nCode: ${tt}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Wt,
        canReconnect: Qt = !1
      } = dt.b[qt], Ct = tt === dt.b.outdatedVersion.code || tt === dt.b.loadRecaptchaError.code;
      return {
        code: tt,
        name: qt,
        reason: "" !== Wt ? Wt : null !== bt && void 0 !== bt ? bt : tt === dt.b.gameOrPluginKick.code ? Dt : `Code: ${tt}`,
        canReconnect: Qt,
        automaticallyReconnect: tt === dt.b.customGameUpdated.code || tt === dt.b.duplicateLobbyNameError.code,
        requiresRefresh: Ct
      }
    }
  },
  40491: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const jt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dt of tt.vq) {
          let tt = this.members.get(dt.Oq);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(dt.Oq, tt), jt.added.push(dt.Oq)), null !== dt.Sq && (tt.name = dt.Sq), null !== dt.Mq || dt.Hq.length > 0) {
            const bt = null === dt.Mq ? {} : JSON.parse(dt.Mq);
            Object.assign(tt.settings, bt);
            for (const jt of dt.Hq) delete tt.settings[jt], bt[jt] = void 0;
            jt.settingChanges.push({
              playerId: dt.Oq,
              settings: bt
            })
          }
        }
        for (const dt of tt.cq) {
          const tt = this.members.get(dt);
          var bt;
          if (tt) this.members.delete(dt), jt.removed.push({
            playerId: dt,
            name: null !== (bt = tt.name) && void 0 !== bt ? bt : void 0
          })
        }
        return jt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var jt, bt;
        return null !== (jt = null === (bt = this.members.get(tt)) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : void 0
      }
      getSettings(tt) {
        var jt;
        return null === (jt = this.members.get(tt)) || void 0 === jt ? void 0 : jt.settings
      }
      getSetting(tt, jt) {
        var bt;
        return null === (bt = this.members.get(tt)) || void 0 === bt ? void 0 : bt.settings[jt]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  40520: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      c: () => qt
    });
    const dt = ["description", "label"];

    function qt(tt) {
      const jt = tt.type;
      return {
        type: jt,
        params: tt[jt]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);