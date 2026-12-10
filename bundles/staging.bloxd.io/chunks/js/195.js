export const id = 195;
export const ids = [195];
export const modules = {
  43153: (ss, ws, Gs) => {
    function us(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  43091: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(25),
      ns = Gs(2335);

    function cs(ss) {
      let {
        taskId: ws,
        progress: Gs
      } = ss;
      const us = ns.e.get("_tasks");
      null !== us && void 0 !== us && us[ws] && ns.e.apply({
        _tasks: {
          ...us,
          [ws]: {
            ...us[ws],
            progress: Gs
          }
        }
      })
    }
    us.j.subscribe("clientTaskProgress", (ss => {
      cs(ss)
    }))
  },
  43025: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => JG,
      c: () => cG,
      e: () => EG
    });
    var us = Gs(2979),
      ns = Gs(676),
      cs = Gs(838),
      Es = Gs(710),
      Ks = Gs(41),
      bs = Gs(2998),
      os = Gs(3099),
      Zs = Gs(3068),
      Us = Gs(394);
    const Ps = new WeakMap;
    class xs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          wPs: !0
        };
        this.callbacks = ws, this.options = Gs, this.CEs = void 0, this.sessionId = void 0, this.nD = [], this.GPs = !1, this.SP = !1, this.uPs = void 0, this.Wm = 0, this.Rp = 0, this.nPs = (ss, ws) => {
          if (this.SP) return;
          const Gs = Number(ss);
          this.GPs ? this.cPs(Gs, ws) : this.nD.push({
            id: Gs,
            payload: ws
          })
        }, this.dispose = () => {
          this.SP || (this.SP = !0, Ps.delete(this), this.nD.length = 0, this.uPs())
        }, this.CEs = ss, this.sessionId = ss.sessionId, Ps.set(this, []), this.uPs = this.EPs()
      }
      JPs(ss) {
        this.uPs(), this.CEs = ss, this.sessionId = ss.sessionId, this.Wm = 0, this.Rp = 0, this.uPs = this.EPs()
      }
      get Tm() {
        return this.Rp
      }
      EPs() {
        const ss = this.CEs.Ek("*", this.nPs);
        return this.options.wPs && this.CEs.YC(this.dispose), ss
      }
      cPs(ss, ws) {
        try {
          (0, os.nc)(ss) && (ws = (0, os.d)(ss, Zs.oo.from(ws)));
          const Gs = Ps.get(this)[ss];
          if ("function" !== typeof Gs) {
            if (this.callbacks.KPs) return void this.callbacks.KPs(ss, ws);
            throw new Error(`No onMessage handler registered for message id ${ss}`)
          }
          Gs(ws)
        } catch (Gs) {
          this.callbacks.jPs(`Error in onMessage ${ss} with payload ${JSON.stringify(ws)}`, Gs)
        } finally {
          this.Wm++
        }
      }
      bPs() {
        for (const {
            id: ss,
            payload: ws
          }
          of this.nD) {
          if (this.SP) break;
          this.cPs(ss, ws)
        }
        this.nD.length = 0
      }
      IH() {
        return this.SP
      }
      oPs() {
        if (this.GPs || this.SP) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          Ek: (ss, ws) => {
            if (this.GPs || this.SP) throw new Error("Trying to call onMessage after registration finished");
            this.Ek(ss, ws)
          },
          finishRegistration: () => {
            if (this.SP) throw new Error("Cannot finish message registration after disposal");
            this.GPs = !0, this.bPs()
          }
        }
      }
      Ek(ss, ws) {
        var Gs, us;
        null === (Gs = (us = this.callbacks).ZPs) || void 0 === Gs || Gs.call(us);
        const ns = Ps.get(this);
        for (; ss > ns.length;) ns[ns.length] = null;
        ns[ss] = ws
      }
      send(ss, ws) {
        this.UPs(), (0, Us.w)(ws) ? this.CEs.pD(ss, ws) : this.CEs.send(ss, ws)
      }
      UPs() {
        var ss, ws;
        (this.Rp++, 5 === qs++) && (!1 !== (null === (ss = (ws = this.callbacks).ZPs) || void 0 === ss ? void 0 : ss.call(ws)) && (qs = 0))
      }
      Jk() {
        this.dispose(), this.CEs.Jk()
      }
      leave() {
        this.dispose(), this.CEs.leave()
      }
    }
    let qs = 0;
    var ks = Gs(3006);
    class Qs extends xs {
      constructor(ss) {
        super(ss, {
          ZPs: () => ((0, Ks.o)(!0) && (0, us.qm)(), !Ks.l),
          jPs: (ss, ws) => {
            var Gs;
            null === (Gs = (0, bs.i)()) || void 0 === Gs || Gs.vx(ss, ws)
          }
        }, {
          wPs: !1
        }), (0, ks.f)(ss)
      }
      bD(ss, ws) {
        return !!(0, ks.k)((0, ks.d)(), this.CEs, ss, ws) && (this.UPs(), !0)
      }
      JPs(ss) {
        this.PPs(), super.JPs(ss), (0, ks.f)(ss)
      }
      Jk() {
        super.Jk(), this.PPs()
      }
      PPs() {
        this.CEs.pM.Mo.dL = void 0
      }
    }
    var Ms = Gs(25),
      ls = Gs(2335),
      Cs = Gs(2090),
      ms = Gs(40362),
      gs = Gs(43034),
      rs = Gs(42022),
      Ds = Gs(41802),
      ys = Gs(701),
      Fs = Gs(42380);

    function zs(ss, ws, Gs) {
      const us = function(ss) {
          const ws = new Int32Array(ss.length * Fs.d);
          return ss.forEach(((ss, Gs) => {
            const us = Gs * Fs.d;
            if (4 === ss.length) {
              const [Gs, ns, cs, Es] = ss;
              ws.set([Gs, ns, cs, Gs, ns, cs, Es], us)
            } else {
              const [Gs, ns, cs, Es, Ks, bs, os] = ss;
              ws.set([Gs, cs, Ks, ns, Es, bs, os], us)
            }
          })), ws
        }(Gs),
        ns = (ws, Gs, us, ns) => {
          ss.setBlockNoMulti(ws, Gs, us, ns, !0)
        };
      ss.client.gameRecorder.isCapturing() ? (0, Fs.qb)(us, (0, Fs.ob)(us), ns) : ss.YZ.Xo.aT(us, {
        xss: ns,
        isHookId: ws => ss.blockChangeHasHooks(ws),
        watched: () => function(ss, ws, Gs) {
          const us = [],
            ns = (ss, ws, Gs) => {
              us.push(ss, ws, Gs)
            },
            cs = new Set;
          for (let Es = 0; Es < Gs.length; Es += Fs.d)
            for (let ws = (0, ys.T)(Gs[Es]); ws <= (0, ys.T)(Gs[Es + 3]); ws++)
              for (let us = (0, ys.T)(Gs[Es + 1]); us <= (0, ys.T)(Gs[Es + 4]); us++)
                for (let Ks = (0, ys.T)(Gs[Es + 2]); Ks <= (0, ys.T)(Gs[Es + 5]); Ks++) {
                  const Gs = `${ws}|${us}|${Ks}`;
                  cs.has(Gs) || (cs.add(Gs), ss.blockDataOwner.forEachDataCell(ws, us, Ks, ns))
                }
          return ws.forEachCell(ns), Int32Array.from(us)
        }(ss, ws, us)
      }), ss.YZ.bns()
    }

    function Os(ss) {
      ss.oEs = new Set, ss.PEs = new Set, ss.ZEs = new Set, ss.xEs = new Set, ss.UEs = [], ss.qEs = [], ss.nss = new Set, ss.cG = [], ss.Ess = []
    }
    class Is {
      constructor(ss) {
        this.YZ = ss
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.V, (ss => {
          ws.Xo.oEs.add(ss), ws.Xo.PEs.delete(ss)
        })), ss.Ek(os.ab, (ss => {
          ws.Xo.PEs.add(ss), ws.Xo.oEs.delete(ss)
        })), ss.Ek(os.qe, (ss => {
          ws.Xo.PEs.delete(ss), ws.Xo.oEs.delete(ss)
        })), ss.Ek(os.$, (ss => {
          ws.Xo.ZEs.add(ss), ws.Xo.xEs.delete(ss)
        })), ss.Ek(os.eb, (ss => {
          ws.Xo.xEs.add(ss), ws.Xo.ZEs.delete(ss)
        })), ss.Ek(os.ue, (ss => {
          ws.Xo.xEs.delete(ss), ws.Xo.ZEs.delete(ss)
        })), ss.Ek(os.X, (ss => {
          (0, Us._)(ss, ws.Xo.qEs), (0, Us._)(ss, ws.Xo.UEs), ws.Xo.UEs.push(ss)
        })), ss.Ek(os.cb, (ss => {
          (0, Us._)(ss, ws.Xo.UEs), (0, Us._)(ss, ws.Xo.qEs), ws.Xo.qEs.push(ss)
        })), ss.Ek(os.re, (ss => {
          (0, Us._)(ss, ws.Xo.UEs), (0, Us._)(ss, ws.Xo.qEs)
        })), ss.Ek(os.Tf, (ss => {
          let {
            WG: Gs,
            VG: us
          } = ss;
          us ? ws.Xo.nss.delete(Gs) : ws.Xo.nss.add(Gs)
        })), ss.Ek(os.Qf, (ss => {
          let {
            cG: us,
            JG: ns
          } = ss;
          Gs.updateWalkThroughRect(ws.FY, us, ns)
        })), (0, us.onGameResetOnce)((() => {
          Os(ws.Xo)
        })), ss.Ek(os.hc, (ss => {
          rs.d.applyServerUpdate(ss)
        })), ss.Ek(os.jb, (ss => {
          Gs.applyServerBlocks((() => {
            ! function(ss, ws) {
              for (const {
                  Zc: Gs,
                  Uc: us
                }
                of ws) {
                const ws = Ds.d[us];
                if (ws) {
                  const {
                    compX: us,
                    compY: ns,
                    compZ: cs,
                    mainMultiblock: Es
                  } = ws;
                  ss.jk(Gs[0] - us, Gs[1] - ns, Gs[2] - cs, Es)
                }
              }
              for (const {
                  Zc: Gs,
                  Uc: us,
                  Pc: ns
                }
                of ws) ss.setBlockNoMulti(Gs[0], Gs[1], Gs[2], us, !0), ss.blockDataOwner.setBlockData(Gs[0], Gs[1], Gs[2], null === ns ? void 0 : JSON.parse(ns)), ss.blockAdded(Gs[0], Gs[1], Gs[2], us)
            }(Gs, ss)
          })), Ms.j.bo("changeBlockFail", ss), Ms.j.bo("blockChangeRefused"), Gs.client.triggerGameCallback("onChangeBlockFail", ss), Ms.j.bo("EditBoard", {
            pos: null
          }), Ms.j.bo("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const ns = ss => {
          Gs.applyServerBlocks((() => {
            zs(Gs, rs.d, ss)
          }))
        };
        ss.Ek(os.Ib, ns), ss.Ek(os.$b, ns), ss.Ek(os.Hf, (ss => {
          let {
            Nc: ws,
            Xc: us
          } = ss;
          if (Gs.Sss(ws[0], ws[1], ws[2])) {
            const ss = (0, bs.e)().uC(ws[0], ws[1], ws[2]);
            (0, bs.e)().updateMailboxContents(ws[0], ws[1], ws[2], ss, us)
          }
        })), ss.Ek(os.Pe, (ss => {
          let {
            pos: ws,
            data: us
          } = ss;
          Gs.blockDataOwner.setBlockData(ws[0], ws[1], ws[2], us), Gs.blockAdded(ws[0], ws[1], ws[2], Gs.uC(ws[0], ws[1], ws[2]))
        }))
      }
    }
    var es = Gs(41144),
      Bs = Gs(40192),
      Hs = Gs(11249),
      Ts = Gs(42049),
      hs = Gs(41912),
      Ss = Gs(42062);
    class ts {
      constructor(ss, ws) {
        this.YZ = ss, this.setUpQueuedEntity = ws
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.T, (ss => {
          let {
            gG: ws,
            rG: Gs
          } = ss;
          this.setUpQueuedEntity(ws), ws = (0, Bs.b)(ws), (0, bs.e)().client.gameRecorder.recordBulletShot(ws, Gs), Ms.j.bo(`bulletShot|${ws}`, {
            bulletDirections: Gs
          })
        })), ss.Ek(os.kc, (ss => {
          let {
            Mc: ws,
            lc: Gs
          } = ss;
          Ms.j.bo("damagedByOtherPlayer", {
            Mc: ws,
            direction: Gs
          }, !0)
        })), ss.Ek(os.Ld, (ss => {
          Ms.j.bo("playerKilled", ss, !0), (0, Bs.h)(ss.killerEId) && !(0, Bs.h)(ss.deadEId) && Ms.j.bo("sessionReplayPlayerKill", {
            killstreak: ss.killstreak
          }), (0, bs.e)().client.gameRecorder.recordPlayerKilled(ss.deadEId, ss.killerEId, ss.withItem, ss.killstreak)
        })), ss.Ek(os.Tb, (ss => {
          Ms.j.bo("customKillfeed", ss, !0), (0, bs.e)().client.gameRecorder.recordCustomKillfeed(ss.killer, ss.victim, ss.withItem)
        })), ss.Ek(os.Wd, (ss => {
          let {
            Xu: Gs,
            Au: us
          } = ss;
          this.setUpQueuedEntity(Gs);
          const ns = ws.JF.Lcs(Gs);
          null !== ns && void 0 !== ns && ns.isGun() && ns.reload(Date.now(), us)
        })), ss.Ek(os.Ie, (ss => {
          let {
            Cs: Gs,
            gs: us
          } = ss;
          const ns = us ? (0, Ss.h)(ws, us) : void 0;
          Ms.j.bo("sendHitmarker", {
            Cs: Gs,
            screenPos: ns
          }, !0)
        })), ss.Ek(os.Wc, (ss => {
          let {
            xG: us,
            qG: ns,
            QG: cs,
            MG: Es,
            lG: Ks,
            CG: bs,
            mG: os
          } = ss;
          this.setUpQueuedEntity(us), us = (0, Bs.b)(us);
          const Zs = ws.JF.Tcs(us);
          if (Zs && (Zs.lastHurtTime = performance.now()), (0, Ts.playRigHurt)(ws, us, bs), Ms.j.bo("lifeformHurt", {
              eId: us,
              mG: os
            }), ns) {
            const ss = (0, Ss.h)(ws, ns.gs);
            Ms.j.bo("yourAttackHit", {
              Cs: Es,
              screenPos: ss,
              hitSelf: us === ws.FY
            })
          }
          us === ws.FY && (Gs.shakePlayerCamera(us, Ks / 40, 200), Ms.j.bo("closeShopOnDamaged", null)), (0, Hs.c)(us, Bs.h) && Ms.j.bo("damagedByOtherPlayer", {
            Mc: null,
            direction: bs,
            lG: Ks
          }, !0);
          const Us = ws.JF.zC(us);
          if (Us && (cs || Es)) {
            const ss = [Us[0], Us[1] + 1, Us[2]];
            cs && (0, hs.f)(ws, hs.p, ss, 15), Es && (0, hs.f)(ws, hs.i, ss, 10)
          }
        })), ss.Ek(os.Tc, (ss => {
          let {
            vs: Gs,
            Ys: us,
            Ns: ns
          } = ss;
          (0, es.e)(ws).setHealthFrac((0, Bs.b)(Gs), ns), Ms.j.bo("lifeformHealthChanged", {
            eId: (0, Bs.b)(Gs),
            Ys: us,
            Ns: ns
          })
        })), ss.Ek(os.P, (ss => {
          let {
            ss: Gs,
            ws: us
          } = ss;
          (0, bs.e)().playerAttacked(ws.FY, Gs, us)
        })), ss.Ek(os.nb, (() => {
          const ss = ws.JF.Lcs(ws.FY);
          null !== ss && void 0 !== ss && ss.isChargeable() && ss.finishCharging(!1, Date.now())
        })), ss.Ek(os.Vb, (ss => {
          let {
            zG: ws,
            OG: Gs,
            IG: us,
            eG: ns,
            HG: cs,
            TG: Es
          } = ss;
          ws = (0, Bs.b)(ws), (0, bs.e)().client.updateEffect(ws, Gs, {
            displayName: us,
            icon: ns,
            duration: cs,
            level: Es
          })
        })), ss.Ek(os._d, (ss => {
          let {
            zG: ws,
            OG: Gs
          } = ss;
          ws = (0, Bs.b)(ws), (0, bs.e)().client.removeEffect(ws, Gs)
        })), ss.Ek(os.Df, (ss => {
          Ms.j.bo("ttbEffectMultiplier", ss)
        }))
      }
    }
    var Rs = Gs(43062),
      Ws = Gs(40331),
      Vs = Gs(3589),
      Ls = Gs(42075),
      ps = Gs(40176),
      vs = Gs(40179),
      Ys = Gs(41073),
      as = Gs(41161),
      fs = Gs(42083),
      Ns = Gs(43065);
    class Xs {
      constructor(ss, ws) {
        this.YZ = ss, this.setUpQueuedEntity = ws
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.kd, (ss => {
          let {
            eId: Gs,
            settings: us
          } = ss;
          (0, as.h)(Gs);
          for (const ws in us)(0, as.d)(Gs, ws, us[ws]);
          if ("canSee" in us && ws.JF.gns(Gs, "hidingMeshManager")) {
            const ss = ws.JF.getState(Gs, "hidingMeshManager");
            ss.canSee = (0, fs.e)("canSee", us.canSee), ss._forceUpdate = !0
          }
        })), ss.Ek(os.G, (ss => {
          let {
            YG: Gs,
            aG: us,
            animationScript: ns,
            fG: cs,
            NG: Es,
            XG: Ks,
            AG: os
          } = ss;
          Gs = (0, Bs.b)(Gs);
          const Zs = null === ns && null !== Ks ? (0, Rs.f)(Ks, os) : ns;
          (0, bs.e)().client.gameRecorder.recordAnimateEntity(Gs, us, Zs, cs, Es), (0, es.e)(ws).animations.animateEntity(Gs, us, ns, cs, Es, Ks, os), null !== ns || Gs === ws.FY && us === Ws.g.Emote && (0, bs.e)().client.cameraController.endTemporaryThirdPerson()
        })), ss.Ek(os.Ge, (ss => {
          (0, Ns.b)(ss)
        })), ss.Ek(os.Hd, (ss => {
          for (const ws of ss)(0, Ls.x)(ws);
          Ms.j.bo("playerCosmeticsUpdated", ss, !0)
        })), ss.Ek(os.M, (ss => {
          for (const Gs of ss)(0, Ys.g)(ws, Gs)
        })), ss.Ek(os.ld, (ss => {
          (0, hs.h)(ws, (0, Us.o)(ss))
        })), ss.Ek(os.od, (ss => {
          Vs.g[ss.vG] ? (0, hs.h)(ws, {
            ...Vs.g[ss.vG],
            pos1: ss.pos1,
            pos2: ss.pos2
          }) : console.error(`Unknown preset id: ${ss.vG}`)
        })), ss.Ek(os.Ed, (ss => {
          var ws, Gs;
          let {
            Rc: us,
            Wc: ns,
            Vc: cs,
            Lc: Es
          } = ss, {
            Yc: Ks,
            fc: os
          } = null !== Es && void 0 !== Es ? Es : {};
          const {
            vc: Zs
          } = null !== Es && void 0 !== Es ? Es : {};
          Ks = null !== (ws = Ks) && void 0 !== ws ? ws : void 0, os = null !== (Gs = os) && void 0 !== Gs ? Gs : void 0, "string" === typeof Zs && this.setUpQueuedEntity(Zs), (0, bs.e)().client.gameRecorder.recordPlaySound(us, ns, cs, Es), ps.c.play((0, vs.f)(us), ns, Zs, Ks, os).rate(cs)
        })), ss.Ek(os.If, (ss => {
          for (const ws in ss) {
            const us = ss[ws];
            for (const ss in us) Gs.client.meshCreator.handleParticleSystemUpdate(ws, ss, us[ss])
          }
        }))
      }
    }
    var As = Gs(41783),
      ds = Gs(41736);
    class is {
      constructor(ss) {
        this.YZ = ss
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();

        function us() {
          return ws.JF.qcs(ws.FY)
        }
        ss.Ek(os.Cc, (ss => {
          let {
            Gs: Gs,
            cs: us,
            Es: ns,
            Ks: cs,
            bs: Es,
            os: Ks,
            Zs: bs,
            Us: os,
            Ps: Zs
          } = ss;
          if (!ws.JF.gns(Gs, "itemState")) return void(0, As.l)(ws, Gs, [Es, Ks, bs], us, {
            amount: ns,
            attributes: JSON.parse(cs),
            Us: os,
            size: Zs
          });
          const Us = ws.JF.getState(Gs, "itemState");
          Us.amount = ns, Us.Us = os, Us.creationTime = Date.now(), (0, ds.setServerPosition)(ws.JF.getState(Gs, "smoothToServerPos"), Es, Ks, bs)
        })), ss.Ek(os.gb, (ss => {
          (0, es.e)(ws).setCantPickUp(ss, !0), ws.JF.gns(ss, "itemState") && (ws.JF.getState(ss, "itemState").Us = !0)
        })), ss.Ek(os.me, (ss => {
          (0, es.e)(ws).setCantPickUp(ss, !1), ws.JF.gns(ss, "itemState") && (ws.JF.getState(ss, "itemState").Us = !1)
        })), ss.Ek(os.Ad, (ss => {
          let {
            pickUpItems: ws,
            pickUpAckSeq: Gs
          } = ss;
          for (const {
              name: ns,
              amount: cs,
              attributes: Es
            }
            of ws) us().pickUpItem({
            name: ns,
            amount: cs,
            typeObj: As.s[ns],
            attributes: Es
          });
          (0, bs.e)().client.inventoryPrediction.serverChangeApplied(Gs)
        })), ss.Ek(os.af, (ss => {
          let {
            index: Gs,
            name: us,
            amount: ns,
            attributes: cs,
            setSlotAckSeq: Es
          } = ss;
          const Ks = ws.JF.kcs(ws.FY);
          (Gs < Ks.playerInventory.numSlots || Ks.Ss || Ks.inCreative) && Ks.setItemSlot(Gs, us, ns, cs), (0, bs.e)().client.inventoryPrediction.serverChangeApplied(Es)
        })), ss.Ek(os.zc, (ss => {
          (0, bs.e)().client.inventoryPrediction.acknowledge(ss)
        })), ss.Ek(os.C, (ss => {
          let {
            Jw: ws,
            Kw: Gs,
            jw: us,
            bw: ns
          } = ss;
          (0, bs.e)().client.itemDropPrediction.onActionItemDrops(ws, Gs, us, ns)
        })), ss.Ek(os.Db, (ss => {
          us().clearInventory(), (0, bs.e)().client.inventoryPrediction.serverChangeApplied(ss)
        })), ss.Ek(os.df, (ss => {
          Ms.j.bo("setSelectedInventorySlotI", ss, !0)
        })), ss.Ek(os.ub, (ss => {
          let {
            sn: Gs,
            wn: us,
            Gn: ns,
            un: cs,
            nn: Es,
            cn: Ks,
            En: os,
            Jn: Zs
          } = ss;
          const Us = ws.JF.kcs(ws.FY);
          if (Ks) {
            const {
              hs: ss,
              ps: ws
            } = Zs;
            return (0, bs.e)().client.inventoryPrediction.Bus(ws, (() => {
              Us.chestRefreshed(us, ns, cs, os, ss)
            })) && Ms.j.bo("chestToggleFromServer", !1, !0), void Ms.j.bo("chestRefreshedFromServer")
          }(Gs || Us.Ss) && (Gs ? (Us.chestOpened(us, ns, cs, Es, os), null !== Es && (0, bs.e)().client.ironChestPasskeyCache.onChestOpened(cs, Es)) : Us.chestClosed(), Ms.j.bo("chestToggleFromServer", Gs, !0))
        })), ss.Ek(os.Ub, (ss => {
          let {
            craftingRecipeItemName: us,
            recipesForItem: ns
          } = ss;
          us ? Gs.craftingManager.editRecipesForPlayer(ws.FY, us, ns) : Gs.craftingManager.resetAllPlayerRecipes(ws.FY), Ms.j.bo("craftingRecipesEdited", {
            itemName: us,
            recipesForItem: ns
          })
        })), ss.Ek(os.ee, (ss => {
          let {
            xc: ws,
            qc: Gs,
            kc: ns
          } = ss;
          us().removeItemName(ws, Gs), (0, bs.e)().client.inventoryPrediction.serverChangeApplied(ns)
        })), ss.Ek(os.ae, (ss => {
          let {
            Ac: us
          } = ss;
          Gs.craftingManager.removeRecipes(ws.FY, us), Ms.j.bo("craftingRecipesEdited", {
            itemName: us,
            recipesForItem: []
          })
        }))
      }
    }
    var sw = Gs(8698),
      ww = Gs(41586),
      Gw = Gs(431),
      uw = Gs.n(Gw),
      nw = Gs(6326),
      Ew = Gs(41664),
      Jw = Gs(42230),
      Kw = Gs(41579);
    class jw {
      constructor(ss, ws) {
        this.YZ = ss, this.setUpQueuedEntity = ws
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.wf, (ss => {
          let {
            ks: Gs,
            Qs: ns,
            Ms: cs,
            ls: Es
          } = ss;
          const Ks = [ns, cs, Es];
          ws.JF.setPosition(ws.FY, Ks), (0, us.sendColyMessage)(os.kh, {
            ub: Gs,
            nb: nw.i
          }), Ms.j.bo("localPlayerTeleported", {
            pos: Ks,
            isCorrection: !1
          })
        })), ss.Ek(os.td, (ss => {
          let {
            Uu: ws,
            Pu: Gs,
            xu: us,
            qu: ns
          } = ss;
          this.setUpQueuedEntity(ws);
          const cs = [Gs, us, ns];
          Ms.j.bo(`otherPlayerTeleported|${ws}`, {
            pos: cs
          })
        })), ss.Ek(os.Od, (ss => {
          let {
            cE: Gs,
            EE: ns,
            JE: cs,
            KE: Es,
            jE: Ks,
            bE: bs,
            oE: Zs,
            UE: Us,
            ZE: Ps,
            qE: xs
          } = ss;
          const qs = [ns, cs, Es];
          ws.JF.setPosition(ws.FY, qs);
          const ks = ws.JF.Vns(ws.FY),
            Qs = ws.JF.Kss(ws.FY);
          uw().set(Qs.W4, 0, 0, 0), uw().set(Qs.f4, 0, 0, 0), uw().set(Qs.Vq, Ks, bs, Zs), Qs.i4(), ks._flying = null !== xs, xs ? (ks.flyAccel.kE = xs.kE, ks.flyAccel.QE = xs.QE) : ks.flyAccel.reset(), Us && ks.movementType === sw.o.GLIDING && (ks.PE = Us.PE, uw().copy(ks.xE, Us.xE)), (0, us.sendColyMessage)(os.kh, {
            ub: Gs,
            nb: nw.i
          }), Ms.j.bo("localPlayerTeleported", {
            pos: qs,
            isCorrection: !0
          })
        })), ss.Ek(os.hf, (ss => {
          let {
            vehicleEId: ws,
            overrides: Gs
          } = ss;
          (0, bs.e)().applyRiddenVehicleSettingOverrides(ws, Gs)
        })), ss.Ek(os.Mf, (ss => {
          let {
            DG: Gs,
            yG: us,
            FG: ns
          } = ss;
          const cs = ws.JF.Vns(ws.FY).physicsState.type === sw.r.SLEEPING && Gs === sw.r.DEFAULT;
          (0, bs.e)().updatePositionAndPhysics(ws.FY, {
            type: Gs,
            tier: us
          }, !0, ns), cs && (0, bs.e)().updateHeldVehicleStatus(void 0, !0)
        })), ss.Ek(os.lb, (ss => {
          let {
            xs: Gs,
            qs: us
          } = ss;
          ws.JF.Ucs(ws.FY).setPose(Gs, us)
        })), ss.Ek(os.Te, (ss => {
          const {
            xo: Gs,
            dcs: us
          } = (0, ww.e)([ss[0], ss[1], ss[2]]);
          Kw.e.setLookDirection(ws, Gs, us), (0, Ew.t)(Gs, us);
          const ns = ws.JF.Ucs(ws.FY);
          ns && (ns.heading = Gs)
        })), ss.Ek(os.Ue, (ss => {
          Gs.client.cameraController.setCameraZoom(ss)
        })), ss.Ek(os.of, (ss => {
          let {
            du: us,
            iu: ns
          } = ss;
          Gs.shakePlayerCamera(ws.FY, us, ns)
        })), ss.Ek(os.Jc, (ss => {
          ws.JF.Ucs(ws.FY).jumpMultiplier.setMultiplierType("jumpEffectAmount", ss)
        })), (0, us.onGameResetOnce)((() => {
          ws.JF.Ucs(ws.FY).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ss.Ek(os.I, (ss => {
          ws.JF.Kss(ws.FY).applyImpulse(ss)
        })), ss.Ek(os.kf, (ss => {
          const Gs = ws.JF.Kss(ws.FY);
          uw().set(Gs.W4, 0, 0, 0), uw().set(Gs.f4, 0, 0, 0), uw().copy(Gs.Vq, ss), Gs.i4()
        })), (0, us.onGameResetOnce)((() => {
          (0, Jw.setFloatingYValue)(ws.JF.getState(ws.FY, "physics"), ws.JF.Gws(ws.FY), null)
        })), ss.Ek(os.Yb, (ss => {
          let {
            ow: Gs,
            Zw: us,
            Uw: ns
          } = ss;
          const cs = (0, Bs.b)(Gs);
          if (cs === ws.FY) {
            const ss = ws.JF.Gws(ws.FY).position;
            ns ??= Math.floor(ss[1]) - 1, (0, Jw.setFloatingYValue)(ws.JF.getState(ws.FY, "physics"), ws.JF.Gws(ws.FY), us ? ns : null)
          }(0, es.e)(ws).setFloating(cs, us, ns);
          const Es = ws.JF.getState(cs, "floating");
          Es && (Es.isFloating = us, Es.Uw = us ? ns : null)
        }))
      }
    }

    function bw(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ss.JF.xcs(ss.FY)) return console.log("Got resync inven but don't have inven component"), void ws.acknowledge(us);
      cs && console.error("Had to sync inven"), ws.Bus(us, ns) && Gs.bo("chestToggleFromServer", !1, !0), Gs.bo("syncedInvenFromServer")
    }
    var ow = Gs(43073),
      Zw = Gs(11508),
      Uw = Gs(43080),
      Pw = Gs(2344);
    var xw = Gs(6310);

    function qw(ss) {
      const ws = ss.Xo;
      let Gs = 0,
        ns = -1,
        Es = -1 / 0,
        Ks = null,
        bs = !0;
      const Zs = () => {
        if (++Gs % 10 !== 0) return;
        const Zs = (0, us.getLastReceivedPacketId)();
        if (Zs <= ns) return;
        const [Us, Ps, xs] = ss.JF.zC(ss.FY), qs = ! function(ss) {
          var ws;
          let Gs = null === (ws = ss.JF.uEs(ss.FY)) || void 0 === ws ? void 0 : ws.IP;
          if (void 0 === Gs) return !1;
          const us = new Set;
          for (; void 0 !== Gs && !us.has(Gs);) {
            var ns;
            us.add(Gs);
            const ws = ss.JF.getState(Gs, "smoothToServerPos"),
              cs = Array.isArray(ws) ? null : null === ws || void 0 === ws ? void 0 : ws.serverPosition;
            if (cs) {
              const ws = ss.JF.zC(Gs);
              if (Math.abs(ws[0] - cs[0]) > 10 || Math.abs(ws[1] - cs[1]) > 10 || Math.abs(ws[2] - cs[2]) > 10) return !0
            }
            Gs = null === (ns = ss.JF.uEs(Gs)) || void 0 === ns ? void 0 : ns.IP
          }
          return !1
        }(ss) && function(ss, ws, Gs, us) {
          const ns = cs.i.zo;
          for (let cs = 0; cs < ss.length; cs++) {
            const Es = ss[cs];
            if (!(0, xw.k)(ws, Gs, us, Es[0] * ns, Es[1] * ns, Es[2] * ns)) return !1
          }
          return !0
        }(ws.mq.qo, Us, Ps, xs), ks = null === Ks || Math.abs(Us - Ks[0]) > 8 || Math.abs(Ps - Ks[1]) > 8 || Math.abs(xs - Ks[2]) > 8, Qs = !bs || ks || performance.now() - Es >= 1e4;
        bs = qs, qs && Qs && (ns = Zs, Es = performance.now(), Ks = [Us, Ps, xs], (0, us.sendColyMessage)(os.Qg, {
          wb: Zs
        }))
      };
      return ss.on("vo", Zs), () => {
        ss.off("vo", Zs)
      }
    }
    var kw = Gs(43085),
      Qw = Gs(1817),
      Mw = Gs(5123),
      lw = Gs(2182),
      Cw = Gs(5306),
      mw = Gs(7055);
    class gw {
      constructor(ss, ws, Gs) {
        this.YZ = ss, this.gameNameWithVariation = ws, this.connectionResume = Gs, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        mw.c.reset(), (0, ow.e)()
      }
      startChunkReports() {
        const ss = function(ss) {
            let ws = null,
              Gs = -1 / 0,
              ns = null;
            const cs = () => {
                ns = null;
                const cs = Math.ceil(ss.oV[0]),
                  Es = Math.ceil(ss.oV[1]);
                ws && ws[0] === cs && ws[1] === Es || (ws = [cs, Es], Gs = performance.now(), (0, us.sendColyMessage)(os.Pg, {
                  Ko: cs,
                  jo: Es
                }))
              },
              Es = () => {
                null === ns && (ns = setTimeout(cs, Math.max(0, Gs + 250 - performance.now())))
              };
            return cs(), ss.on("addRemoveDistanceChanged", Es), () => {
              ss.off("addRemoveDistanceChanged", Es), null !== ns && (clearTimeout(ns), ns = null)
            }
          }(this.YZ.Xo),
          ws = qw(this.YZ);
        this.stopChunkReports = () => {
          ss(), ws()
        }
      }
      restartChunkStreaming() {
        (0, Ew.i)(this.YZ, (0, bs.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - kw.e)), this.startChunkReports()
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.gd, (ss => {
          ls.e.applyNewClientOptions(ss)
        })), ss.Ek(os.Cd, (ss => {
          Mw.d.onReceiveColyseusPing(ss)
        })), ss.Ek(os.Xe, (ss => {
          let {
            key: ws,
            value: Gs
          } = ss;
          (0, Cs.setCookie)(this.gameNameWithVariation, ws, Gs)
        })), ss.Ek(os._e, (ss => {
          Ms.j.bo("setDiscordReportKey", ss)
        })), (0, us.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ss.Ek(os.rc, (ns => {
          const {
            rs: cs,
            Ds: Es
          } = ns;
          if ((0, us.setAdjustment)(Es), this.connectionResume.onInitialInfo(ns.ys, ns.Fs), us.offlineInputReplay.Rm(ns.zs), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", cs);
            try {
              null === ns.Os && (0, bs.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Os(ws.Xo), ls.e.apply({
                shopInfo: null,
                _shopVersion: Pw.e
              });
              const Gs = ws.JF.kcs(ws.FY);
              Gs.Ss && (Gs.chestClosed(), Ms.j.bo("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Ms.j.bo("initInfoReceived", ss)
            } finally {
              const ss = null === ns.Os ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ss, this.connectionResume.onResumeInitialInfo(ns.Os, (() => {
                ss.endSeq = (0, bs.e)().client.inventoryPrediction.lastActionSeq
              })), null === ss && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", cs), Ms.j.bo("sessionReplayJoinTicket", ns.Hs), lw.b.markAdmitted(), (0, Ew.j)(ws), Ms.j.bo("loadingScreenState", "loadingPage:loadingWorld"), ws.mY = cs, ws.JF.gns(ws.FY, ws.JF.names.entityName) && ws.JF.E_(ws.FY, ws.JF.names.entityName), (0, bs.e)().setEntityName(ws.mY, (0, bs.e)().getRawEntityName(ws.FY)), ws.Kk[ws.mY] = {}, ws.JF.n_(ws.FY, ws.JF.names.entityName), Ms.j.bo("initInfoReceived", ss), this.startChunkReports(), Gs.client.onServerConnectionFinalised()
        })), ss.Ek(os.Ee, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ss = this.replayResume;
            if (this.replayResume = null, !ss) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: Gs
            } = (0, bs.e)().client, {
              sync: ns
            } = ss, cs = new Set(us.offlineInputReplay.takeDroppedActions());
            if (ns) {
              var Es;
              const us = null !== (Es = ss.endSeq) && void 0 !== Es ? Es : Gs.lastActionSeq;
              Gs.forget((ss => ss > ns.ps && ss <= us || cs.has(ss))), bw(ws, Gs, Ms.j, ns.ps, ns.load)
            } else Gs.dropPending(), Gs.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ss.Ek(os.tf, (ss => {
          let {
            Ts: Gs,
            Ls: us,
            ps: ns
          } = ss;
          const {
            inventoryPrediction: cs
          } = (0, bs.e)().client, Es = () => {
            ws.JF.kcs(ws.FY).loadFromString(Gs)
          };
          this.replayResume && (this.replayResume.sync = {
            ps: ns,
            load: Es
          }), bw(ws, cs, Ms.j, ns, Es, us)
        })), ss.Ek(os.Sd, (ss => {
          let {
            type: ws,
            location1: Gs,
            location2: us,
            location3: ns,
            score: cs
          } = ss;
          (0, Cw.logProgressionEvent)({
            type: ws,
            location1: Gs,
            location2: us,
            location3: ns,
            score: cs
          })
        })), ss.Ek(os.Ae, (ss => {
          let {
            type: ws,
            resourceType: Gs,
            amount: us,
            category: ns,
            itemName: cs
          } = ss;
          (0, Cw.logResourceEvent)({
            type: ws,
            resourceType: Gs,
            amount: us,
            category: ns,
            itemName: cs
          })
        })), ss.Ek(os.Rc, (ss => {
          let {
            leaveEventType: ws,
            category: Gs,
            subCategory: us,
            value: ns
          } = ss;
          (0, Cw.updateLeaveValue)({
            leaveEventType: ws,
            category: Gs,
            subCategory: us,
            value: ns
          })
        })), ss.Ek(os.Pb, (ss => {
          let {
            cat1: ws,
            cat2: Gs,
            cat3: us,
            value: ns
          } = ss;
          (0, Cw.logCustomAnalyticsEvent)({
            cat1: ws,
            cat2: Gs,
            cat3: us,
            value: ns
          })
        })), ss.Ek(os.Kc, (ss => {
          (0, bs.e)().client.leaveGameUnwanted({
            reason: (0, Zw.e)(ss),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, Qw.navigatePreserveSearch)("/")
        })), ss.Ek(os.Me, (ss => {
          Ms.j.bo("serverUpdating", Date.now() + ss, !0)
        })), ss.Ek(os.dd, Uw.d), ss.Ek(os.Zc, (ss => {
          console.error(`[logErrorToConsole]: ${ss}`)
        }))
      }
    }
    var rw = Gs(43091),
      Dw = Gs(43094),
      yw = Gs(716),
      Fw = Gs(40814),
      zw = Gs(3872),
      Ow = Gs(4746);
    class Iw {
      constructor(ss, ws) {
        this.YZ = ss, this.clientApi = ws
      }
      register(ss) {
        const ws = this.YZ,
          Gs = (0, bs.e)();
        ss.Ek(os.tb, (ss => {
          let {
            chatMsgId: ws,
            worldCodeLineId: Gs,
            content: us,
            chatterEId: ns,
            chatterObjectsToReplay: cs
          } = ss;
          Ms.j.bo("chat", {
            serverChatMsgId: ws,
            worldCodeLineId: Gs,
            content: us,
            chatterEId: ns,
            chatterObjectsToReplay: cs
          }, !0)
        })), ss.Ek(os.rb, (ss => {
          let {
            chatMsgId: ws
          } = ss;
          Ms.j.bo("chatRemoved", ws, !0)
        })), ss.Ek(os.zf, (ss => {
          Ms.j.bo("TopRightHelper", ss, !0)
        })), ss.Ek(os.vf, (ss => {
          (0, rw.e)(ss)
        })), ss.Ek(os.Nc, (ss => {
          let {
            category: ws,
            timeframe: Gs,
            seeTop: us,
            data: ns
          } = ss;
          Ms.j.bo("leaderboardResponse", {
            category: ws,
            timeframe: Gs,
            seeTop: us,
            data: ns
          })
        })), ss.Ek(os.sf, (() => {
          Ms.j.bo("showShopTutorial", null, !0)
        })), ss.Ek(os.Rd, (ss => {
          Ms.j.bo("progressBarUpdate", ss, !0)
        })), ss.Ek(os.vc, (ss => {
          Ms.j.bo("middleScreenBarInitiate", {
            duration: ss.bu,
            ou: ss.ou,
            horizBarRemOffset: ss.Zu
          }, !0)
        })), ss.Ek(os.fe, (() => {
          Ms.j.bo("middleScreenBarRemove", !0)
        })), ss.Ek(os.Ye, (ss => {
          let {
            id: ws,
            position: Gs,
            style: us,
            ww: ns,
            Ew: cs
          } = ss;
          Ms.j.bo("setDirectionArrow", {
            id: ws,
            position: Gs,
            style: us,
            text: (0, os.v)(ns),
            Ew: cs
          }, !0)
        })), ss.Ek(os.Ab, (ss => {
          let {
            id: ws
          } = ss;
          Ms.j.bo("clearDirectionArrow", {
            id: ws
          }, !0)
        })), ss.Ek(os.Lb, (ss => {
          (0, Ow.onCosmeticPackGranted)(ss)
        })), ss.Ek(os.rd, (ss => {
          let {
            id: ws,
            Dn: Gs
          } = ss;
          const {
            type: ns,
            params: cs
          } = (0, Dw.f)(Gs), Es = {
            ...cs
          };
          for (const us of Dw.b) us in Es && Es[us] && (Es[us] = (0, os.v)(Es[us]));
          mw.c.queueQTE(ws, ns, Es).getResult().then((ss => {
            "boolean" === typeof ss && (0, us.sendColyMessage)(os.Ii, {
              qteId: ws,
              qteResponse: ss
            })
          }))
        })), ss.Ek(os.ge, (ss => {
          mw.c.cancelQTE(ss)
        })), (0, us.onGameResetOnce)((() => {
          mw.c.reset()
        })), ss.Ek(os.sd, (ss => {
          let {
            id: ws,
            clientParameters: Gs
          } = ss;
          (0, ow.g)(ws, Gs)
        })), ss.Ek(os.ie, (ss => {
          (0, ow.k)(ss)
        })), ss.Ek(os.Gf, (ss => {
          let {
            text: ws,
            id: Gs,
            destructive: ns
          } = ss;
          (0, ow.n)(Gs, ws, ns, (ss => {
            (0, us.sendColyMessage)(os.ek, {
              yb: Gs,
              Fb: ss,
              zb: 5
            })
          }))
        })), ss.Ek(os.xd, (ss => {
          let {
            info: ws
          } = ss;
          Ms.j.bo("overShopInfo", ws, !0)
        })), ss.Ek(os.dc, (ss => {
          let {
            LG: Gs,
            pG: us
          } = ss;
          this.clientApi.openShop(ws.FY, Gs, us)
        })), ss.Ek(os.bc, (ss => {
          let {
            hc: ws,
            Sc: Gs,
            tc: us
          } = ss;
          Ms.j.bo("flyingMiddleMessage", {
            content: (0, os.v)(ws),
            Sc: Gs,
            tc: us
          }, !0)
        })), ss.Ek(os.Uf, (ss => {
          const ws = ss === yw.d ? null : {
            message: `Currently loaded as variation: ${ss}`,
            type: "Warning"
          };
          Ms.j.bo("showPermanentBottomMessage", ws, !0)
        })), ss.Ek(os.fc, (ss => {
          let {
            messageType: ws,
            data: us
          } = ss;
          (0, Fw.c)(ws) ? (0, Fw.b)(ws, us) : ("freeCamPerms" === ws && Gs.client.freeCameraController.setPerms(us.key, us.value), Gs.client.triggerGameCallback("onReceivedMessageFromServer", ws, us))
        })), ss.Ek(os.Eb, zw.i)
      }
    }
    class ew {
      constructor(ss, ws, Gs, us) {
        this.gameNameWithVariation = ss, this.YZ = Gs, this.connectionResume = us, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new gs.e(ws, this.YZ)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, us.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      JPs(ss) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new gs.e(ss, this.YZ), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ss, ws) {
        const Gs = this.YZ,
          us = ss => {
            this.stateReplicationHandler.setUpIfQueued(ss)
          };
        new gw(Gs, this.gameNameWithVariation, this.connectionResume).register(ss), new Is(Gs).register(ss), new is(Gs).register(ss), new ts(Gs, us).register(ss), new Xs(Gs, us).register(ss), new Iw(Gs, ws).register(ss), new jw(Gs, us).register(ss)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Bw = Gs(43098),
      Hw = Gs(43106),
      Tw = Gs(1005),
      hw = Gs(2132);
    class Sw {
      constructor(ss, ws, Gs, us) {
        this.msgHandler = Gs, this.listener = us, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Bw.c({
          reconnect: ss,
          isLive: () => us.isLive(),
          onReconnected: ss => {
            this.resumeOnRoom(ss)
          },
          onGaveUp: (ss, ws) => {
            us.onGaveUp(ss, ws)
          },
          freeze: ws,
          releaseSeat: ws => {
            ss(ws).then((ss => {
              ss.leave(!0)
            }), (ss => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ss)
            }))
          }
        })
      }
      onInitialInfo(ss, ws) {
        this.session.onInitialInfo(ss, ws)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ss, ws) {
        if (this.session.onResuming(), null === ss) {
          try {
            (0, bs.e)().client.itemDropPrediction.reset()
          } catch (Gs) {
            console.error("Error dropping the item drop predictions on resuming", Gs)
          }
          return us.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, bs.e)().client.itemDropPrediction.onResumeReplayOffered(), us.offlineInputReplay.replayFrom(ss.es, ws)
      }
      onResumed(ss) {
        this.setSuspended(!1), (0, us.resendBeacons)();
        try {
          ss()
        } catch (ws) {
          console.error("Error completing the resume", ws)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ss) {
        const ws = (0, Tw.onVisitSessionGameServerConnected)((() => ss.connection.isOpen));
        ss.YC(ws);
        const Gs = new Hw.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ss, "silent"), ss.leave(!1))
        }));
        ss.onStateChange((() => {
          Gs.heard()
        }));
        const us = ws => {
          ws.persisted || ss.leave(!0)
        };
        window.addEventListener("pagehide", us), ss.YC(((ws, Gs) => {
          if (ss === this.attachedRoom && this.listener.isLive()) return (0, cs.k)(ws) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${ws}, reconnecting`), this.listener.onDropped(ws, Gs), void this.onConnectionDropped(ss, String(ws))) : void this.listener.onRoomLeft(ws, Gs)
        })), this.attachedRoom = ss, this.detachRoomListeners = () => {
          ws(), Gs.dispose(), window.removeEventListener("pagehide", us)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ss) {
        ss !== this.suspended && (this.suspended = ss, (0, us.setConnectionSuspended)(ss), (0, bs.e)().client.itemDropPrediction.setSuspended(ss))
      }
      detachRoom() {
        var ss;
        null === (ss = this.detachRoomListeners) || void 0 === ss || ss.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ss, ws) {
        (0, hw.reportClientError)("disconnect", "Left room", ws), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), us.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ss.reconnectionToken)
      }
      resumeOnRoom(ss) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ss.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Ns.p)(), us.offlineInputReplay.onConnectionReplaced(), this.msgHandler.JPs(ss), this.listener.onReconnected(ss), this.attachRoom(ss)
      }
    }
    var tw = Gs(3084),
      Rw = Gs(3092),
      Ww = Gs(1593),
      Vw = Gs(1505),
      Lw = Gs(6607),
      pw = Gs(5490),
      vw = Gs(1510),
      Yw = Gs(41688),
      aw = Gs(43108),
      fw = Gs(11514),
      Nw = Gs(43114),
      Xw = Gs(1412),
      Aw = Gs(8727),
      dw = Gs(39975),
      iw = Gs(2071),
      sG = Gs(5127),
      wG = Gs(1601),
      GG = Gs(1798);

    function uG(ss) {
      var ws, Gs;
      if ("object" !== typeof ss || null === ss) return {
        errType: typeof ss
      };
      const us = ss;
      return {
        errType: null !== (ws = null === (Gs = ss.constructor) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : "",
        errName: "string" === typeof us.name ? us.name : "",
        eventType: "string" === typeof us.type ? us.type : "",
        errStack: "string" === typeof us.stack ? us.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function nG(ss) {
      if ("undefined" !== typeof ProgressEvent && ss instanceof ProgressEvent) return !0;
      if (!(ss instanceof Error)) return !1;
      const ws = ss.code;
      return "ServerError" === ss.name && void 0 === ws || "AbortError" === ss.name || "seat reservation expired." === ss.message || "early_leave" === ss.message
    }(0, ks.m)((ss => {
      (0, hw.reportClientError)("wasm_net", ss)
    }));
    let cG = !0;

    function EG() {
      cG = !1
    }
    class JG {
      constructor(ss) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.YZ = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ss.gameNameWithVariation, this.lobbyName = ss.lobbyName, this.colyClient = ss.colyClient, this.userContext = ss.userContext
      }
      async connectToServer(ss, ws, Gs) {
        ls.e.reset(), ss.Kk = {
          [ss.FY]: {}
        }, ss.mY = void 0, (0, Ns.p)(), (0, bs.e)().removeAllEntityNames(), (0, bs.e)().setEntityName(ss.FY, this.userContext.getPlayerName()), (0, Ww.q)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, iw.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Es = performance.now();
        Gs.aborted || (0, Vw.N)("wasm_core_ready", Es);
        const Ks = (0, Nw.g)(this.userContext, (() => {
          const {
            roomName: us,
            joinOptions: ns
          } = (0, ms.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, ws, (ss => pw.c.isUsingCustomGameTexturePack(ss)));
          return ns.joinAdHold = this.joinAdHold, ns.renderBackend = (0, sG.b)(ss.Vo), (0, wG.i)((() => (0, sG.b)(ss.Vo))), (0, aw.f)((() => this.colyClient.joinOrCreateUntil(Gs, us, ns)), Gs)
        }));
        return Ms.j.bo("loadingScreenState", "loadingPage:joiningLobby"), await Ks.then((ws => {
          if (this.joinedAt = performance.now(), (0, Vw.N)("wasm_joined", this.joinedAt), this.YZ = ss, this.joinAdHold) {
            const ss = (0, iw.r)((() => {
              ws.send(ns.g), (0, Vw.z)(), lw.b.markJoinAdEnded()
            }));
            ws.YC(ss), (0, us.onGameResetOnce)(ss)
          }
          const Gs = new Qs(ws);
          this.connectionResume = new Sw((ss => this.colyClient.reconnect(ss)), (ws => {
            ss.KV(ws)
          }), Gs, {
            isLive: () => (0, bs.e)().client.getMsgHandler() === Gs,
            onDropped: (ss, ws) => {
              (0, Rw.k)(ss) || this.logUnrecognisedConnectionLoss(ss, void 0, {
                site: "drop",
                closeReason: null !== ws && void 0 !== ws ? ws : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ss, ws) => {
              this.onRoomLeft(ss, ws)
            },
            onReconnected: ss => {
              this.incomingMsgInitialisor.JPs(ss), this.checkSendPath = (0, Yw.i)(Gs, ss, ks.n)
            },
            onGaveUp: (ss, ws) => {
              this.onResumeGaveUp(ss, ws)
            }
          }), this.connectionResume.attachRoom(ws), (0, us.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const cs = Gs.send,
            Es = Gs.Ek,
            Ks = Gs.CEs.send,
            os = Gs.CEs.Ek,
            Zs = Gs.cPs;
          this.checkSendPath = (0, Yw.i)(Gs, ws, ks.n);
          const Us = setInterval((() => {
            cs === Gs.send && Es === Gs.Ek && Ks === Gs.CEs.send && os === Gs.CEs.Ek && Zs === Gs.cPs || EG(), this.checkSendPath()
          }), 1e4);
          return (0, us.onGameResetOnce)((() => {
            clearInterval(Us)
          })), {
            success: !0,
            successDetails: Gs
          }
        })).catch((ws => {
          if (Gs.aborted && ws === (0, Xw.g)(Gs)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (ws instanceof Aw.f) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: ws.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, dw.c)(ws, ws.leg)
            }
          };
          ss.vx(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${ws.code}\n`, ws);
          const us = ws.code;
          return us !== cs.e.serverUpdating.code || (0, Ww.h)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(us, ws.message, {
                site: "join",
                sinceJoinStart: (0, Rw.e)(performance.now() - Es),
                ...uG(ws)
              }, nG(ws)),
              rematch: (0, aw.e)(ws),
              gameRefused: (0, fw.d)(ws),
              joinFailure: (0, dw.c)(ws, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: cs.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(ss, ws, Gs) {
        Ms.j.bo("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new ew(this.gameNameWithVariation, ws.CEs, ss, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const ns = ws.oPs();
        this.incomingMsgInitialisor.setupOnMessageListeners(ns, Gs), (0, us.onConnectionToServerReady)(ns, ws), this.joinAdHold && lw.b.markAdmissionAwaited(), ns.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ss, ws) {
        (0, vw.Yx)(new Error("Reconnect failed"), {
          ...(0, tw.s)(ws),
          game: this.gameNameWithVariation
        }), (0, hw.reportClientError)("disconnect", "Reconnect failed", ws.reason), (0, bs.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ss,
          canPlayAgain: ss,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, Qw.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, Rw.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ss, ws) {
        var Gs;
        if (ss === cs.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ss}`), ss === cs.e.serverUpdating.code && !(0, Ww.h)()) return (0, hw.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, bs.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.YZ.vx(`Kicked from server with code ${ss}`, new Error);
        const us = Object.keys(cs.e).find((ws => cs.e[ws].code === ss));
        (0, hw.reportClientError)("disconnect", "Left room", null !== us && void 0 !== us ? us : String(ss)), GG.e.leftGame(this.gameNameWithVariation, ss);
        const ns = this.onConnectionToServerLost(ss, void 0, {
          site: "leave",
          closeReason: null !== ws && void 0 !== ws ? ws : "",
          sinceJoined: this.sinceJoined()
        });
        (0, bs.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${ns.reason}`,
          canReconnect: ns.canReconnect,
          requiresRefresh: ns.requiresRefresh,
          automaticallyReconnect: null !== (Gs = ns.automaticallyReconnect) && void 0 !== Gs && Gs,
          leaveCode: ss
        }), (0, Qw.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, Lw.o)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, Qw.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ss, ws, Gs) {
        var us;
        let ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (us = ws) && void 0 !== us && us.endsWith(cs.n) && (this.userContext.invalidateTrafficCode(), ws = ws.replace(cs.n, "")), ss === cs.e.outdatedVersion.code) return console.error("Outdated client with version ", Es.e, ", refreshing page"), (0, Cs.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ss === cs.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Cs.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Es in cs.e) {
          const {
            code: Gs,
            text: us,
            canReconnect: ns
          } = cs.e[Es];
          if (Gs === ss) {
            console.log("matched known error", ss, "leaving game");
            return {
              reason: "" !== us ? us : ws || `Code: ${ss}`,
              requiresRefresh: !1,
              canReconnect: ns,
              automaticallyReconnect: (0, tw.m)(Gs)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, Rw.g)(ss) || ns ? console.warn("Connection lost", ss, ws) : this.logUnrecognisedConnectionLoss(ss, ws, Gs), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: ns ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ss, ws, Gs) {
        (0, vw.Yx)(new Error("Unrecognised connection loss"), {
          code: String(ss),
          cause: null !== ws && void 0 !== ws ? ws : "",
          ...Gs,
          game: this.gameNameWithVariation,
          ...(0, Rw.l)()
        })
      }
    }
  },
  43034: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => XG,
      i: () => Gu
    });
    var us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, Ls, ps, vs, Ys, as, fs, Ns, Xs, As, ds, is, sw, ww, Gw, uw, nw, Ew, Jw, Kw, jw, bw, ow, Zw, Uw, Pw, xw, qw, kw, Qw, Mw, lw, Cw, mw, gw, rw, Dw, yw, Fw, zw, Ow, Iw, ew, Bw, Hw, Tw, hw, Sw, tw, Rw, Ww, Vw, Lw, pw, vw, Yw, aw, fw, Nw, Xw, Aw, dw, iw, sG, wG = Gs(25),
      GG = Gs(41144),
      uG = Gs(43049),
      nG = Gs(43056),
      cG = Gs(11761),
      EG = Gs(692),
      JG = Gs(683),
      KG = Gs(40245);
    let jG = (us = (0, cG.type)("number"), ns = (0, cG.type)("number"), cs = (0, cG.type)("number"), Es = (0, cG.type)("number"), Ks = (0, cG.type)("number"), bs = (0, cG.type)("number"), os = (0, cG.type)("string"), Zs = class extends cG.Schema {
        constructor() {
          super(...arguments), (0, uG.e)(this, "id", Us, this), (0, uG.e)(this, "amount", Ps, this), (0, uG.e)(this, "x", xs, this), (0, uG.e)(this, "y", qs, this), (0, uG.e)(this, "z", ks, this), (0, uG.e)(this, "size", Qs, this), (0, uG.e)(this, "attributes", Ms, this)
        }
      }, Us = (0, nG.c)(Zs.prototype, "id", [us], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ps = (0, nG.c)(Zs.prototype, "amount", [ns], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xs = (0, nG.c)(Zs.prototype, "x", [cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qs = (0, nG.c)(Zs.prototype, "y", [Es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ks = (0, nG.c)(Zs.prototype, "z", [Ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Qs = (0, nG.c)(Zs.prototype, "size", [bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Ms = (0, nG.c)(Zs.prototype, "attributes", [os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Zs),
      bG = (ls = (0, cG.type)("string"), Cs = (0, cG.type)("string"), ms = class extends cG.Schema {
        constructor() {
          super(...arguments), (0, uG.e)(this, "itemName", gs, this), (0, uG.e)(this, "enchantmentTier", rs, this)
        }
      }, gs = (0, nG.c)(ms.prototype, "itemName", [ls], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), rs = (0, nG.c)(ms.prototype, "enchantmentTier", [Cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ms),
      oG = (Ds = (0, cG.type)("string"), ys = (0, cG.type)("string"), Fs = (0, cG.type)("number"), zs = (0, cG.type)("number"), Os = (0, cG.type)("number"), Is = (0, cG.type)("float32"), es = (0, cG.type)("float32"), Bs = (0, cG.type)("float32"), Hs = (0, cG.type)("string"), Ts = (0, cG.type)(["number"]), hs = (0, cG.type)("boolean"), Ss = class extends cG.Schema {
        constructor() {
          super(...arguments), (0, uG.e)(this, "type", ts, this), (0, uG.e)(this, "name", Rs, this), (0, uG.e)(this, "x", Ws, this), (0, uG.e)(this, "y", Vs, this), (0, uG.e)(this, "z", Ls, this), (0, uG.e)(this, "xRotation", ps, this), (0, uG.e)(this, "yRotation", vs, this), (0, uG.e)(this, "zRotation", Ys, this), (0, uG.e)(this, "followingEId", as, this), (0, uG.e)(this, "followingOffset", fs, this), (0, uG.e)(this, "shouldMatchFollowingEntityRotation", Ns, this)
        }
      }, ts = (0, nG.c)(Ss.prototype, "type", [Ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Rs = (0, nG.c)(Ss.prototype, "name", [ys], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Ws = (0, nG.c)(Ss.prototype, "x", [Fs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Vs = (0, nG.c)(Ss.prototype, "y", [zs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ls = (0, nG.c)(Ss.prototype, "z", [Os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ps = (0, nG.c)(Ss.prototype, "xRotation", [Is], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vs = (0, nG.c)(Ss.prototype, "yRotation", [es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ys = (0, nG.c)(Ss.prototype, "zRotation", [Bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), as = (0, nG.c)(Ss.prototype, "followingEId", [Hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), fs = (0, nG.c)(Ss.prototype, "followingOffset", [Ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cG.ArraySchema(0, 0, 0)
        }
      }), Ns = (0, nG.c)(Ss.prototype, "shouldMatchFollowingEntityRotation", [hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Ss),
      ZG = (Xs = (0, cG.type)("float32"), As = (0, cG.type)("float32"), ds = (0, cG.type)("boolean"), is = (0, cG.type)("boolean"), sw = (0, cG.type)("float32"), ww = (0, cG.type)("boolean"), Gw = (0, cG.type)("string"), uw = (0, cG.type)("string"), nw = (0, cG.type)("string"), Ew = (0, cG.type)("string"), Jw = (0, cG.type)(["number"]), Kw = (0, cG.type)("number"), jw = (0, cG.type)({
        map: bG
      }), bw = class extends oG {
        constructor() {
          super(...arguments), (0, uG.e)(this, "scale", ow, this), (0, uG.e)(this, "speed", Zw, this), (0, uG.e)(this, "jumping", Uw, this), (0, uG.e)(this, "crouching", Pw, this), (0, uG.e)(this, "cameraPitch", xw, this), (0, uG.e)(this, "armSwinging", qw, this), (0, uG.e)(this, "heldItemName", kw, this), (0, uG.e)(this, "heldItemEnchantmentTier", Qw, this), (0, uG.e)(this, "pose", Mw, this), (0, uG.e)(this, "ridingVehicleEId", lw, this), (0, uG.e)(this, "meshOffset", Cw, this), (0, uG.e)(this, "baseRenderHeading", mw, this), (0, uG.e)(this, "armour", gw, this)
        }
      }, ow = (0, nG.c)(bw.prototype, "scale", [Xs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Zw = (0, nG.c)(bw.prototype, "speed", [As], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Uw = (0, nG.c)(bw.prototype, "jumping", [ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Pw = (0, nG.c)(bw.prototype, "crouching", [is], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), xw = (0, nG.c)(bw.prototype, "cameraPitch", [sw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qw = (0, nG.c)(bw.prototype, "armSwinging", [ww], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), kw = (0, nG.c)(bw.prototype, "heldItemName", [Gw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Qw = (0, nG.c)(bw.prototype, "heldItemEnchantmentTier", [uw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Mw = (0, nG.c)(bw.prototype, "pose", [nw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), lw = (0, nG.c)(bw.prototype, "ridingVehicleEId", [Ew], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Cw = (0, nG.c)(bw.prototype, "meshOffset", [Jw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cG.ArraySchema(0, 0, 0)
        }
      }), mw = (0, nG.c)(bw.prototype, "baseRenderHeading", [Kw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gw = (0, nG.c)(bw.prototype, "armour", [jw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new cG.MapSchema
        }
      }), bw),
      UG = (rw = (0, cG.type)("string"), Dw = (0, cG.type)("string"), yw = (0, cG.type)("string"), Fw = (0, cG.type)("uint8"), zw = class extends ZG {
        constructor() {
          super(...arguments), (0, uG.e)(this, "variation", Ow, this), (0, uG.e)(this, "ownerDbId", Iw, this), (0, uG.e)(this, "metaInfo", ew, this), (0, uG.e)(this, "aiState", Bw, this)
        }
      }, Ow = (0, nG.c)(zw.prototype, "variation", [rw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), Iw = (0, nG.c)(zw.prototype, "ownerDbId", [Dw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), ew = (0, nG.c)(zw.prototype, "metaInfo", [yw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Bw = (0, nG.c)(zw.prototype, "aiState", [Fw], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zw);
    Hw = (0, cG.type)("string"), Tw = (0, cG.type)("string"), hw = (0, cG.type)("string"), Sw = (0, cG.type)("string"), tw = class extends oG {
      constructor() {
        super(...arguments), (0, uG.e)(this, "meshKind", Rw, this), (0, uG.e)(this, "meshOpts", Ww, this), (0, uG.e)(this, "pose", Vw, this), (0, uG.e)(this, "leaderboardTop", Lw, this)
      }
    }, Rw = (0, nG.c)(tw.prototype, "meshKind", [Hw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Ww = (0, nG.c)(tw.prototype, "meshOpts", [Tw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Vw = (0, nG.c)(tw.prototype, "pose", [hw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Lw = (0, nG.c)(tw.prototype, "leaderboardTop", [Sw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function PG(ss) {
      return Object.keys(cG.Metadata.getFields(ss))
    }
    const xG = PG(UG);
    for (const uu of EG.n)
      if (!xG.includes(uu)) throw new Error(`Mob Schema is missing a networked property: "${uu}"`);
    const qG = PG((pw = (0, cG.type)("string"), vw = (0, cG.type)("float32"), Yw = (0, cG.type)("float32"), aw = (0, cG.type)("float32"), fw = (0, cG.type)("float32"), Nw = class extends oG {
      constructor() {
        super(...arguments), (0, uG.e)(this, "soundName", Xw, this), (0, uG.e)(this, "volume", Aw, this), (0, uG.e)(this, "refDistance", dw, this), (0, uG.e)(this, "maxHearDist", iw, this), (0, uG.e)(this, "rate", sG, this)
      }
    }, Xw = (0, nG.c)(Nw.prototype, "soundName", [pw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), Aw = (0, nG.c)(Nw.prototype, "volume", [vw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), dw = (0, nG.c)(Nw.prototype, "refDistance", [Yw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return KG.j
      }
    }), iw = (0, nG.c)(Nw.prototype, "maxHearDist", [aw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return KG.e
      }
    }), sG = (0, nG.c)(Nw.prototype, "rate", [fw], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Nw));
    for (const uu of JG.f)
      if (!qG.includes(uu)) throw new Error(`AudioEntity Schema is missing a replicated property: "${uu}"`);
    var kG = Gs(42398),
      QG = Gs(743),
      MG = Gs(701),
      lG = Gs(42181),
      CG = Gs(3603),
      mG = Gs(418),
      gG = Gs(41189),
      rG = Gs(42075),
      DG = Gs(2930),
      yG = Gs(41161),
      FG = Gs(42428),
      zG = Gs(41570),
      OG = Gs(431),
      IG = Gs.n(OG),
      eG = Gs(41937),
      BG = Gs(41076),
      HG = Gs(42052),
      TG = Gs(42091);
    class hG {
      constructor(ss, ws) {
        this.bloxd = ss, this.eId = ws, this.YZ = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.SP = !1, this.YZ = ss.YZ
      }
      initClient(ss) {
        var ws, Gs, us;
        this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.YZ.JF.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.YZ.JF.n_(this.eId, "smoothToServerPos");
        const ns = "Person" === this.meshKind;
        this.YZ.JF.n_(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...ns ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: ns ? [{
            nodeName: "HeadMesh",
            softTolerance: FG.l,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = wG.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
          this.updateHidingMeshMgr()
        }));
        const cs = () => {
          const ss = this.YZ.JF.Jcs(this.eId);
          if (!ss) return;
          const ws = (0, zG.j)(this.eId);
          if ("number" === typeof ss.mN) {
            var Gs, us, ns, cs;
            const Es = null === (Gs = (0, DG.n)("head", null === (ns = this.getSpec()) || void 0 === ns || null === (cs = ns.opts.textures) || void 0 === cs ? void 0 : cs.head)) || void 0 === Gs || null === (us = Gs.personModel) || void 0 === us ? void 0 : us.fullBody;
            return this.YZ.Vo.lN.setPickable(ss.mN, ws && !Es), void(0, BG.updatePersonAttachmentPickability)(this.YZ, this.eId, ws)
          }
          const Es = ss.mesh;
          if (Es)
            for (const Ks of [Es, ...Es.getChildMeshes(!1)]) "Pq" in Ks && !Ks.name.startsWith("Cape|") && (Ks.Pq = ws)
        };
        this.canAttackSub = wG.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, cs), this.interactableSub = wG.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, cs), this.overlayColourSub = wG.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ss => {
          this.updateOverlayColour(ss)
        })), this.opacitySub = wG.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
          this.updateOpacity(ss)
        })), this.zIndexSub = wG.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
          this.updateZIndex(ss)
        }));
        const Es = this.YZ.Kk[this.YZ.FY][this.eId];
        this.updateOverlayColour(null !== (ws = null === Es || void 0 === Es ? void 0 : Es.overlayColour) && void 0 !== ws ? ws : null), this.updateOpacity(null !== (Gs = null === Es || void 0 === Es ? void 0 : Es.opacity) && void 0 !== Gs ? Gs : 1), this.updateZIndex(null !== (us = null === Es || void 0 === Es ? void 0 : Es.zIndex) && void 0 !== us ? us : 0), this.multilineTextBoxSub = (0, yG.u)(this.YZ, this.eId)
      }
      onChangeClient(ss, ws) {
        if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, yG.x)(this.YZ, this.eId, ss, ws);
        else if ("pose" === ss) {
          const ss = this.YZ.JF.Ucs(this.eId);
          ss && (ss.pose = ws || "standing")
        } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = ws, this.queueMeshRebuild()) : "name" === ss && "" !== ws ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = ws, wG.j.bo(`leaderboardTop|${this.eId}`, ws))
      }
      disposeClient() {
        this.SP = !0, this.YZ.JF.deleteEntity(this.eId), wG.j.unsubscribe(this.canSeeSub), wG.j.unsubscribe(this.canAttackSub), wG.j.unsubscribe(this.interactableSub), wG.j.unsubscribe(this.overlayColourSub), wG.j.unsubscribe(this.opacitySub), wG.j.unsubscribe(this.zIndexSub), wG.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ss, ws;
        return {
          canSee: null !== (ss = null === (ws = this.YZ.Kk[this.YZ.FY][this.eId]) || void 0 === ws ? void 0 : ws.canSee) && void 0 !== ss && ss,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ss, ws, Gs;
        const {
          YZ: us
        } = this, {
          JF: ns
        } = us, cs = this.getCurrentHidingMeshMgrState();
        if ((0, mG.te)(this.previousHidingMeshManagerState, cs)) return;
        if (this.previousHidingMeshManagerState = cs, ns.E_(this.eId, "hidingMeshManager"), null === (ss = us.Kk[us.FY][this.eId]) || void 0 === ss || !ss.canSee) return;
        const Es = this.getSpec();
        if (!Es) return;
        const {
          type: Ks,
          opts: bs
        } = Es;
        "Person" === Ks && (bs.textures = (0, DG.x)(bs.textures)), bs.eId = this.eId, ns.n_(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ss, ws, Gs;
            "Leaderboard" === Ks && (bs.leaderboardTop = this.leaderboardTop);
            const cs = this.bloxd.client.meshCreator.getEntityMesh(Ks, bs, (ss => {
              var ws, Gs;
              if ("number" === typeof ss) {
                var ns, cs, Es;
                const ws = us.Vo.lN;
                ws.setEntityId(ss, this.eId);
                const Gs = "Person" === Ks && (null === (ns = (0, DG.n)("head", null === (Es = bs.textures) || void 0 === Es ? void 0 : Es.head)) || void 0 === ns || null === (cs = ns.personModel) || void 0 === cs ? void 0 : cs.fullBody);
                return void ws.setPickable(ss, (0, zG.j)(this.eId) && !Gs)
              }
              const os = ss;
              for (const Ks of [os, ...os.getChildMeshes(!1)]) void 0 === Ks.Pq || Ks.name.startsWith("Cape|") || (Ks.Pq = (0, zG.j)(this.eId), Ks.metadata ??= new us.Vo.xq, Ks.metadata.eId = this.eId);
              this.updateOpacity(null !== (ws = null === (Gs = us.Kk[us.FY][this.eId]) || void 0 === Gs ? void 0 : Gs.opacity) && void 0 !== ws ? ws : 1)
            }));
            if (!cs) return;
            const {
              mN: Es,
              mesh: os,
              meshOffset: Zs,
              nameYOffset: Us,
              modelLoaded: Ps
            } = cs;
            null === Ps || void 0 === Ps || Ps.then((() => {
              var ss;
              (null === (ss = ns.Jcs(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === os && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const xs = null === Es ? null : us.Vo.lN.WEs(Es, 0);
            if (ns.n_(this.eId, ns.names.mesh, {
                mN: Es,
                yEs: xs,
                mesh: os,
                Dos: !1,
                yos: "Leaderboard" !== Ks,
                offset: Zs.slice(),
                ros: "ParticleEmitter" === Ks && bs.followTargetMeshOffset ? ss => {
                  var ws;
                  IG().copy(ss, Zs);
                  const Gs = null === (ws = ns.uEs(this.eId)) || void 0 === ws ? void 0 : ws.IP,
                    us = void 0 === Gs ? null : ns.Ucs(Gs);
                  if (us) {
                    var cs, Es;
                    const ws = this.bloxd.getEntityHeading(null !== (cs = us.ridingVehicleEId) && void 0 !== cs ? cs : Gs, !0),
                      ns = Math.sin(ws),
                      Ks = Math.cos(ws);
                    ss[0] += us.meshOffset[0] * Ks + us.meshOffset[2] * ns, ss[1] += us.meshOffset[1], ss[2] += us.meshOffset[2] * Ks - us.meshOffset[0] * ns;
                    const bs = null !== (Es = us.ridingVehicleEId) && void 0 !== Es ? Es : null;
                    null !== bs && (0, TG.d)(this.YZ, bs, ss)
                  }
                } : null
              }), "Person" === Ks) {
              var qs, ks, Qs, Ms;
              ns.n_(this.eId, ns.names.meshAttachments, {
                personFullBody: null !== (qs = null === (ks = (0, DG.n)("head", null === (Ms = bs.textures) || void 0 === Ms ? void 0 : Ms.head)) || void 0 === ks || null === (Qs = ks.personModel) || void 0 === Qs ? void 0 : Qs.fullBody) && void 0 !== qs && qs
              });
              for (const ss of QG.r) {
                var ls, Cs, ms;
                const ws = null === (ls = bs.textures) || void 0 === ls ? void 0 : ls[ss];
                ws && null !== (Cs = (0, DG.n)(ss, ws)) && void 0 !== Cs && null !== (ms = Cs.attachments) && void 0 !== ms && ms.length && rG.e.Player.meshApi.updatePlayerCosmetic(this.eId, Es, ss, ws)
              }
              ns.n_(this.eId, ns.names.moveState), ns.n_(this.eId, "updateWalkingState", {
                mN: Es,
                yEs: xs,
                walkingLegSwingDuration: FG.r
              }), ns.n_(this.eId, "humanoidMesh", {
                mN: Es,
                yEs: xs,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), ns.n_(this.eId, "animator", {
                mN: Es,
                yEs: xs,
                modelLifeformType: "Player"
              }), HG.c.hasAnimation("Person") && ns.n_(this.eId, "rigAnimation", {
                target: "Person",
                mN: Es
              }), ns.Ucs(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Ks && null !== Es) {
              ns.n_(this.eId, "animator", {
                mN: Es,
                yEs: xs,
                modelLifeformType: null
              });
              const ss = (0, lG.z)(bs.blockName);
              null !== ss && ns.n_(this.eId, "rigAnimation", {
                target: ss,
                mN: Es
              })
            }
            ns.GZs(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Us
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === bs.autoRotate && (ns.E_(this.eId, "meshRotation"), ns.n_(this.eId, "autoRotate"));
            const {
              lineToEId: gs
            } = bs;
            (0, MG.H)(gs) || ns.n_(this.eId, "lineToEntity", {
              lineToEId: gs
            });
            const rs = us.Kk[us.FY][this.eId];
            this.updateOverlayColour(null !== (ss = null === rs || void 0 === rs ? void 0 : rs.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (ws = null === rs || void 0 === rs ? void 0 : rs.opacity) && void 0 !== ws ? ws : 1), this.updateZIndex(null !== (Gs = null === rs || void 0 === rs ? void 0 : rs.zIndex) && void 0 !== Gs ? Gs : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Ks && "BloxdBlock" !== Ks || ns.E_(this.eId, "rigAnimation"), ns.E_(this.eId, ns.names.mesh), ns.gns(this.eId, ns.names.meshAttachments) && ns.E_(this.eId, ns.names.meshAttachments), ns.E_(this.eId, "entityName"), ns.E_(this.eId, "autoRotate"), ns.E_(this.eId, "lineToEntity"), "Person" === Ks ? (ns.E_(this.eId, ns.names.moveState), ns.E_(this.eId, "updateWalkingState"), ns.E_(this.eId, "humanoidMesh"), ns.E_(this.eId, "animator")) : "BloxdBlock" === Ks && ns.E_(this.eId, "animator")
          },
          hideDist: null !== (ws = bs.hideDist) && void 0 !== ws ? ws : 80,
          movingHideDist: null !== (Gs = bs.hideDist) && void 0 !== Gs ? Gs : 120,
          displayOutsideLoadedChunk: bs.hideDist > 100,
          immediatelyUpdate: !0,
          pb: "BloxdBlock" === Ks ? bs.blockName : Ks
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.SP || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, CG.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ss) {
        var ws, Gs;
        if ("Person" !== this.meshKind) return;
        let us = new gG.d(0, 0, 0, 0);
        if (null !== ss) {
          const ws = (0, mG.U)(ss);
          us = new gG.d(ws[0] / 255, ws[1] / 255, ws[2] / 255, .5)
        }
        const ns = null !== (ws = null === (Gs = this.YZ.JF.Jcs(this.eId)) || void 0 === Gs ? void 0 : Gs.mN) && void 0 !== ws ? ws : null;
        null !== ns && rG.e.Player.meshApi.updateMeshOverlayColour(ns, us)
      }
      updateZIndex(ss) {
        var ws;
        if ("Person" !== this.meshKind) return;
        const Gs = null === (ws = this.YZ.JF.Jcs(this.eId)) || void 0 === ws ? void 0 : ws.mN;
        "number" === typeof Gs && this.YZ.Vo.lN.setRenderingGroupId(Gs, ss)
      }
      updateOpacity(ss) {
        const ws = this.YZ.JF.Jcs(this.eId);
        ws && ("number" !== typeof ws.mN ? ws.mesh && "ParticleEmitter" !== this.meshKind && (0, eG.i)(ws.mesh, ss) : rG.e.Player.meshApi.updateMeshOpacity(ws.mN, ss))
      }
    }
    var SG = Gs(43041);
    class tG {
      constructor(ss, ws) {
        this.eId = ws, this.YZ = void 0, this.schema = void 0, this.YZ = ss.YZ
      }
      initClient(ss) {
        this.schema = ss, this.YZ.JF.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.YZ.JF.n_(this.eId, "smoothToServerPos"), SG.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(ss) {
        JG.f.includes(ss) && SG.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        SG.e.remove(this.eId), this.YZ.JF.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ss,
          volume: ws,
          refDistance: Gs,
          maxHearDist: us,
          rate: ns
        } = this.schema;
        return {
          soundName: ss,
          volume: ws,
          refDistance: Gs,
          maxHearDist: us,
          rate: ns
        }
      }
    }
    var RG = Gs(2979),
      WG = Gs(40192),
      VG = Gs(8698),
      LG = Gs(41783),
      pG = Gs(2998),
      vG = Gs(42129),
      YG = Gs(11723),
      aG = Gs(42437),
      fG = Gs(41736),
      NG = Gs(2132);
    class XG {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.CEs = ss, this.YZ = ws, this.setupBudgetMs = Gs, this.now = us, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.SP = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.mC = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ss of this.promotedSetups) {
            this.promotedSetups.delete(ss);
            const ws = this.queuedSetups.get(ss);
            ws && (this.queuedSetups.delete(ss), this.timedSetup(ws, ss))
          }
        }, this.createStateCallbacks = (0, YG.getStateCallbacks)(ss), this.roomStateCallbacks = this.createStateCallbacks(ss.state), this.roomState = ss.state, this.setupBudgetLeftMs = Gs, this.lastRefillMs = us()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.CEs.onStateChange(this.setUpPromoted), this.YZ.on("beforeInputs", this.onFrame), this.YZ.on("vo", this.mC)
      }
      setUpQueuedEntities(ss) {
        var ws;
        if ((null === (ws = (0, pG.e)().client.getMsgHandler()) || void 0 === ws ? void 0 : ws.CEs) !== this.CEs) return this.YZ.off("beforeInputs", this.onFrame), this.YZ.off("vo", this.mC), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ss && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (IG().copy(AG, this.YZ.JF.zC(this.YZ.FY)); this.setupBudgetLeftMs > 0;) {
            const ss = this.nearestQueued(AG);
            if (null === ss) return;
            this.setUpIfQueued(ss), this.setUpPromoted()
          }
      }
      nearestQueued(ss) {
        let ws = null,
          Gs = 1 / 0;
        return this.queuedSetups.forEach(((us, ns) => {
          const cs = function(ss, ws) {
            return (ws.x - ss[0]) ** 2 + (ws.y - ss[1]) ** 2 + (ws.z - ss[2]) ** 2
          }(ss, us);
          (null === ws || cs < Gs) && (ws = ns, Gs = cs)
        })), ws
      }
      setUpOrQueue(ss, ws) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ss, ws) ? this.timedSetup(ss, ws) : this.queuedSetups.set(ws, ss)
      }
      mustSetUpNow(ss, ws) {
        const Gs = this.YZ.mY;
        if (ws === Gs) return !0;
        const us = this.roomState.entities.get(Gs);
        return !(!us || us.ridingVehicleEId !== ws && us.followingEId !== ws) || (dG(ss.type) === kG.d || (0, pG.e)().getFollowingEntities(ws).length > 0)
      }
      setUpIfQueued(ss) {
        const ws = this.queuedSetups.get(ss);
        ws && (this.queuedSetups.delete(ss), this.timedSetup(ws, ss))
      }
      promoteIfQueued(ss) {
        null !== ss && this.queuedSetups.has(ss) && this.promotedSetups.add(ss)
      }
      timedSetup(ss, ws) {
        const Gs = this.now();
        this.setupEntity(ss, ws), this.setupBudgetLeftMs -= this.now() - Gs
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.uF(((ss, ws) => {
          this.YZ.mY ? this.setUpOrQueue(ss, ws) : this.deferEntitySetupUntilInitInfo(ss, ws)
        })), this.roomStateCallbacks.entities.uL(((ss, ws) => {
          const Gs = this.deferredSetups.get(ws);
          Gs && (wG.j.unsubscribe(Gs), this.deferredSetups.delete(ws)), this.queuedSetups.delete(ws), this.detach(ws), (0, pG.e)().client.disposeEntity(ws)
        }))
      }
      deferEntitySetupUntilInitInfo(ss, ws) {
        const Gs = wG.j.Nk("initInfoReceived", (() => {
          this.deferredSetups.delete(ws), this.setUpOrQueue(ss, ws)
        }));
        this.deferredSetups.set(ws, Gs), (0, RG.onGameResetOnce)((() => {
          this.deferredSetups.get(ws) === Gs && (wG.j.unsubscribe(Gs), this.deferredSetups.delete(ws)), (0, pG.e)().updatePositionAndPhysics(this.YZ.FY, {
            type: VG.r.DEFAULT,
            tier: null
          }, !0), (0, pG.e)().takeHeldPlayerBodySize(this.YZ.FY);
          const ss = this.YZ.JF.Vns(this.YZ.FY);
          ss && (ss.movementType = VG.o.NORMAL)
        }))
      }
      setupEntity(ss, ws) {
        const Gs = ws === this.YZ.mY;
        if (Gs)(0, pG.e)().client.wws(this.YZ.FY, null, null);
        else {
          const {
            type: Gs
          } = ss, us = dG(Gs);
          if (void 0 === us) return void
          function(ss, ws) {
            const Gs = String(ss);
            if (iG.has(Gs)) return;
            iG.add(Gs);
            const us = Gs.length > 80 ? `${Gs.slice(0,80)}...` : Gs,
              ns = `No client handler for entity type ${JSON.stringify(us)}, so entity ${ws} is not set up`;
            console.warn(ns), (0, NG.reportClientError)("uncaught", ns, "unknown_entity_type")
          }(Gs, ws);
          (0, pG.e)().client.wws(ws, ss, new us((0, pG.e)(), ws, Gs))
        }
        const us = this.createStateCallbacks(ss);
        if (Gs) return this.setupMapSchemaCallbacks(ws, ss, us, "armour"), this.setupScalarField(ws, ss, us, "scale"), this.setupScalarField(ws, ss, us, "ridingVehicleEId"), this.setupScalarField(ws, ss, us, "followingEId"), this.setupScalarField(ws, ss, us, "followingOffset"), void this.setupScalarField(ws, ss, us, "shouldMatchFollowingEntityRotation");
        for (const ns of PG(ss.constructor)) ss[ns] instanceof cG.MapSchema ? this.setupMapSchemaCallbacks(ws, ss, us, ns) : this.setupScalarField(ws, ss, us, ns)
      }
      setupMapSchemaCallbacks(ss, ws, Gs, us) {
        const ns = Gs[us],
          cs = new Map;
        ns.uF(((Gs, ns) => {
          if (this.onEntityFieldChange(ss, ws, us, {
              key: ns,
              value: Gs
            }), !(Gs instanceof cG.Schema)) return;
          const Es = this.createStateCallbacks(Gs),
            Ks = [];
          for (const cs of PG(Gs.constructor)) Ks.push(this.listenForFutureChanges(Es, cs, (() => {
            this.onEntityFieldChange(ss, ws, us, {
              key: ns,
              value: Gs
            })
          })));
          cs.set(ns, (() => {
            for (const ss of Ks) ss()
          }))
        })), ns.uL(((Gs, ns) => {
          var Es;
          null === (Es = cs.get(ns)) || void 0 === Es || Es(), cs.delete(ns), this.onEntityFieldChange(ss, ws, us, {
            key: ns,
            value: null
          })
        })), this.addDetacher(ss, (() => {
          for (const ss of cs.values()) ss();
          cs.clear()
        }))
      }
      setupScalarField(ss, ws, Gs, us) {
        this.onEntityFieldChange(ss, ws, us, ws[us]);
        const ns = this.listenForFutureChanges(Gs, us, (Gs => {
          this.onEntityFieldChange(ss, ws, us, Gs)
        }));
        this.addDetacher(ss, ns)
      }
      addDetacher(ss, ws) {
        let Gs = this.detachers.get(ss);
        Gs || (Gs = [], this.detachers.set(ss, Gs)), Gs.push(ws)
      }
      detach(ss) {
        for (const Gs of null !== (ws = this.detachers.get(ss)) && void 0 !== ws ? ws : []) {
          var ws;
          Gs()
        }
        this.detachers.delete(ss)
      }
      listenForFutureChanges(ss, ws, Gs) {
        return ss.listen(ws, Gs, !1)
      }
      onEntityFieldChange(ss, ws, Gs, us) {
        switch (Gs) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(us);
            const ws = this.YZ.JF.Ucs((0, WG.b)(ss));
            ws && (ws.ridingVehicleEId = us);
            break
          }
          case "armour":
            this.handleArmourChange(ss, us);
            break;
          case "followingEId":
            this.promoteIfQueued(us), this.handleFollowingEIdChange(ss, ws, us);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ss, Gs, us);
            break;
          case "scale":
            this.handleScaleChange(ss, us);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ss, us);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ss, us);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ss, us);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ss, Gs, us)
        }(0, pG.e)().client.updateEntityField(ss, Gs, us)
      }
      handleArmourChange(ss, ws) {
        var Gs, us;
        const {
          key: ns,
          value: cs
        } = ws;
        (0, rG.v)(ss, ns, null !== (Gs = null === cs || void 0 === cs ? void 0 : cs.itemName) && void 0 !== Gs ? Gs : null, null !== (us = null === cs || void 0 === cs ? void 0 : cs.enchantmentTier) && void 0 !== us ? us : null)
      }
      handleFollowingEIdChange(ss, ws, Gs) {
        const us = (0, WG.b)(ss),
          ns = us === this.YZ.FY;
        if (this.YZ.JF.E_(us, this.YZ.JF.names.Wy), Gs) this.YZ.JF.E_(us, "smoothToServerPos"), this.YZ.JF.n_(us, this.YZ.JF.names.Wy, {
          IP: (0, WG.b)(Gs),
          offset: Array.from(ws.followingOffset),
          nEs: ws.shouldMatchFollowingEntityRotation,
          KEs: !0,
          jEs: (ss, us) => {
            if (IG().copy(ss, ws.followingOffset), ws.ridingVehicleEId === Gs) {
              const ws = (0, WG.b)(Gs),
                ns = (0, pG.e)().getEntityHeading(ws, us);
              IG().Fq(ss, ss, IG().ZERO, ns)
            }
          }
        });
        else if (!ns) {
          this.YZ.JF.gns(us, "smoothToServerPos") || this.YZ.JF.n_(us, "smoothToServerPos");
          const ss = this.YZ.JF.getState(us, "smoothToServerPos"),
            ws = this.YZ.JF.Gws(us).position;
          (0, fG.setServerPosition)(ss, ws[0], ws[1], ws[2])
        }
      }
      handleRotationChange(ss, ws, Gs) {
        const us = "xRotation" === ws ? 0 : "yRotation" === ws ? 1 : 2;
        for (const ns of (0, pG.e)().getFollowingEntities(ss)) {
          const ss = this.YZ.JF.getState(ns, "meshRotation"),
            ws = this.YZ.JF.uEs(ns);
          ss && ws.nEs && (ss.serverSetRotation[us] = Gs)
        }
      }
      handleScaleChange(ss, ws) {
        const Gs = (0, WG.b)(ss);
        if (wG.j.bo(`entityScale|${Gs}`, ws), Gs === this.YZ.FY) {
          var us;
          (0, pG.e)().removeFromEyeHeightCache(Gs);
          const ss = this.YZ.JF.Vns(this.YZ.FY),
            ws = null !== (us = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== us ? us : {
              type: VG.r.DEFAULT,
              tier: null
            };
          return void(0, pG.e)().updatePositionAndPhysics(this.YZ.FY, ws, !1)
        }
        const ns = (0, pG.e)().getLifeformType(Gs);
        if (null === ns) return;
        const {
          physicsBodyWidth: cs,
          physicsBodyHeight: Es
        } = (0, aG.f)(ws, ns);
        this.YZ.JF.wEs(Gs, cs, Es, cs)
      }
      handleBaseRenderHeadingChange(ss, ws) {
        const Gs = this.YZ.JF.getState(ss, "meshRotation");
        Gs && (Gs.baseRenderRotation[1] = ws);
        for (const us of (0, pG.e)().getFollowingEntities(ss)) {
          const ss = this.YZ.JF.getState(us, "meshRotation"),
            Gs = this.YZ.JF.uEs(us);
          ss && Gs.nEs && (ss.baseRenderRotation[1] = ws)
        }
      }
      handleFollowingOffsetChange(ss, ws) {
        const Gs = this.YZ.JF.uEs((0, WG.b)(ss));
        if (Gs && Gs.offset) {
          const ss = ws ? Array.from(ws) : IG().ZERO;
          Gs.offset[0] = ss[0], Gs.offset[1] = ss[1], Gs.offset[2] = ss[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ss, ws) {
        const Gs = this.YZ.JF.uEs((0, WG.b)(ss));
        Gs && (Gs.nEs = null === ws || void 0 === ws || ws)
      }
      handlePositionChange(ss, ws, Gs) {
        if (this.YZ.JF.gns(ss, "smoothToServerPos")) {
          const us = this.YZ.JF.getState(ss, "smoothToServerPos");
          (0, fG.setServerPositionAxis)(us, su[ws], Gs)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.uF(((ss, ws) => {
          this.allItems[ws] = ss, (0, LG.l)(this.YZ, ws, [ss.x, ss.y, ss.z], ss.id, {
            amount: ss.amount,
            attributes: JSON.parse(ss.attributes),
            Us: (0, GG.e)(this.YZ).cantPickUpItem(ws),
            size: ss.size,
            predictedAt: (0, pG.e)().client.itemDropPrediction.onServerItemAdded(ws)
          });
          const Gs = this.createStateCallbacks(ss);
          for (const us of PG(jG)) this.onItemFieldChange(ws, us, ss[us]), this.addDetacher(ws, this.listenForFutureChanges(Gs, us, (ss => {
            this.onItemFieldChange(ws, us, ss)
          })))
        })), this.roomStateCallbacks.items.uL(((ss, ws) => {
          delete this.allItems[ws], this.detach(ws), (0, pG.e)().client.itemDropPrediction.onServerItemRemoved(ws), this.YZ.JF.gns(ws, this.YZ.JF.names.itemState) && this.YZ.JF.deleteEntity(ws), (0, GG.e)(this.YZ).disposeEntity(ws)
        }))
      }
      onItemFieldChange(ss, ws, Gs) {
        if (ws in su) {
          if (this.YZ.JF.gns(ss, "itemState")) {
            const us = this.YZ.JF.getState(ss, "smoothToServerPos");
            (0, fG.setServerPositionAxis)(us, su[ws], Gs), (0, pG.e)().client.itemDropPrediction.onServerItemMoved(ss)
          }
          return
        }
        if (!this.YZ.JF.gns(ss, "itemState")) return;
        const us = this.YZ.JF.getState(ss, "itemState");
        "amount" === ws && Gs !== us.amount && (us.creationTime = Date.now()), us[ws] = "attributes" === ws ? JSON.parse(Gs) : Gs
      }
      dispose() {
        if (!this.SP) {
          this.SP = !0, this.YZ.off("beforeInputs", this.onFrame), this.YZ.off("vo", this.mC), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ss of this.deferredSetups.values()) wG.j.unsubscribe(ss);
          this.deferredSetups.clear(), this.YZ.JF.E_(this.YZ.FY, this.YZ.JF.names.Wy);
          for (const ss in this.allItems) this.YZ.JF.deleteEntity(ss), delete this.allItems[ss];
          for (const ss of [...this.detachers.keys()]) this.detach(ss);
          (0, GG.e)(this.YZ).clear();
          for (const ss of (0, pG.e)().client.iterateEntityIds())(0, pG.e)().client.disposeEntity(ss)
        }
      }
    }
    const AG = [0, 0, 0];

    function dG(ss) {
      if ("string" !== typeof ss) return;
      const ws = ss.indexOf("|"),
        Gs = -1 === ws ? ss : ss.slice(0, ws),
        us = Gu();
      return Object.hasOwn(us, Gs) ? us[Gs] : void 0
    }
    const iG = new Set;
    const su = {
      x: 0,
      y: 1,
      z: 2
    };
    let wu = null;

    function Gu() {
      return null !== wu || (wu = {
        ...Object.fromEntries(JG.h.map((ss => {
          const {
            pb: ws
          } = (0, vG.e)(ss);
          return [ss, ws]
        }))),
        Pebble: kG.d,
        Snowball: kG.d,
        "Snowball Launcher": kG.d,
        "Reinforced Pebble": kG.d,
        Bullet: kG.d,
        "Reinforced Ball": kG.d,
        Ball: kG.d,
        Mango: kG.d,
        "Moonstone Orb": kG.d,
        ...Object.fromEntries(EG.o.map((ss => [(0, mG.ic)(ss), kG.d]))),
        Arrow: kG.d,
        "Arrow of Speed": kG.d,
        "Arrow of Poison": kG.d,
        "Arrow of Slowness": kG.d,
        "Arrow of Weakness": kG.d,
        "Arrow of Knockback": kG.d,
        "Arrow of Strength": kG.d,
        "Arrow of Invisibility": kG.d,
        "Arrow of Jumping": kG.d,
        "Arrow of Defense": kG.d,
        "Arrow of Instant Healing": kG.d,
        "Arrow of Instant Damage": kG.d,
        "Arrow of Regeneration": kG.d,
        "Arrow of Haste": kG.d,
        "Arrow of Shield": kG.d,
        "Arrow of Double Jump": kG.d,
        "Arrow of Heat Resistance": kG.d,
        "Arrow of X-Ray Vision": kG.d,
        "Arrow of Mining Yield": kG.d,
        "Arrow of Brain Rot": kG.d,
        "Arrow of Milk": kG.d,
        Fireball: kG.d,
        "Bouncy Bomb": kG.d,
        RPG: kG.d,
        "Obby RPG": kG.d,
        "Super RPG": kG.d,
        "Grenade Launcher": kG.d,
        Iceball: kG.d,
        Coconut: kG.d,
        "Splash Speed Potion": kG.d,
        "Splash Defense Potion": kG.d,
        "Splash Strength Potion": kG.d,
        "Splash Invisibility Potion": kG.d,
        "Splash Jump Potion": kG.d,
        "Splash Knockback Potion": kG.d,
        "Splash Poison Potion": kG.d,
        "Splash Speed Potion II": kG.d,
        "Splash Defense Potion II": kG.d,
        "Splash Strength Potion II": kG.d,
        "Splash Jump Potion II": kG.d,
        "Splash Knockback Potion II": kG.d,
        "Splash Poison Potion II": kG.d,
        "Splash Slowness Potion": kG.d,
        "Splash Slowness Potion II": kG.d,
        "Splash Weakness Potion": kG.d,
        "Splash Weakness Potion II": kG.d,
        "Splash Milk Potion": kG.d,
        "Splash Instant Damage Potion": kG.d,
        "Splash Instant Damage Potion II": kG.d,
        "Splash Instant Healing Potion": kG.d,
        "Splash Instant Healing Potion II": kG.d,
        "Splash Regeneration Potion": kG.d,
        "Splash Regeneration Potion II": kG.d,
        "Splash Haste Potion": kG.d,
        "Splash Haste Potion II": kG.d,
        "Splash Shield Potion": kG.d,
        "Splash Shield Potion II": kG.d,
        "Splash Double Jump Potion": kG.d,
        "Splash Heat Resistance Potion": kG.d,
        "Splash X-Ray Vision Potion": kG.d,
        "Splash Mining Yield Potion": kG.d,
        "Splash Mining Yield Potion II": kG.d,
        "Splash Brain Rot Potion": kG.d,
        "Yellow Paintball Gun": kG.d,
        "White Paintball Gun": kG.d,
        "Red Paintball Gun": kG.d,
        "Purple Paintball Gun": kG.d,
        "Pink Paintball Gun": kG.d,
        "Orange Paintball Gun": kG.d,
        "Magenta Paintball Gun": kG.d,
        "Lime Paintball Gun": kG.d,
        "Light Gray Paintball Gun": kG.d,
        "Light Blue Paintball Gun": kG.d,
        "Green Paintball Gun": kG.d,
        "Gray Paintball Gun": kG.d,
        "Cyan Paintball Gun": kG.d,
        "Brown Paintball Gun": kG.d,
        "Blue Paintball Gun": kG.d,
        "Black Paintball Gun": kG.d,
        "Yellow Heavy Paintball Gun": kG.d,
        "White Heavy Paintball Gun": kG.d,
        "Red Heavy Paintball Gun": kG.d,
        "Purple Heavy Paintball Gun": kG.d,
        "Pink Heavy Paintball Gun": kG.d,
        "Orange Heavy Paintball Gun": kG.d,
        "Magenta Heavy Paintball Gun": kG.d,
        "Lime Heavy Paintball Gun": kG.d,
        "Light Gray Heavy Paintball Gun": kG.d,
        "Light Blue Heavy Paintball Gun": kG.d,
        "Green Heavy Paintball Gun": kG.d,
        "Gray Heavy Paintball Gun": kG.d,
        "Cyan Heavy Paintball Gun": kG.d,
        "Brown Heavy Paintball Gun": kG.d,
        "Blue Heavy Paintball Gun": kG.d,
        "Black Heavy Paintball Gun": kG.d,
        "Toxin Ball": kG.d,
        "Splash Aura XP Potion": kG.d,
        "Splash Aura XP Potion II": kG.d,
        "Arrow of Aura XP": kG.d,
        Firecracker: kG.d,
        "Rainbow Firecracker": kG.d,
        "White Firecracker": kG.d,
        "Orange Firecracker": kG.d,
        "Magenta Firecracker": kG.d,
        "Light Blue Firecracker": kG.d,
        "Yellow Firecracker": kG.d,
        "Lime Firecracker": kG.d,
        "Pink Firecracker": kG.d,
        "Gray Firecracker": kG.d,
        "Light Gray Firecracker": kG.d,
        "Cyan Firecracker": kG.d,
        "Purple Firecracker": kG.d,
        "Blue Firecracker": kG.d,
        "Brown Firecracker": kG.d,
        "Green Firecracker": kG.d,
        "Red Firecracker": kG.d,
        "Black Firecracker": kG.d,
        "Firecracker Pebble": kG.d,
        "Rainbow Firecracker Pebble": kG.d,
        "White Firecracker Pebble": kG.d,
        "Orange Firecracker Pebble": kG.d,
        "Magenta Firecracker Pebble": kG.d,
        "Light Blue Firecracker Pebble": kG.d,
        "Yellow Firecracker Pebble": kG.d,
        "Lime Firecracker Pebble": kG.d,
        "Pink Firecracker Pebble": kG.d,
        "Gray Firecracker Pebble": kG.d,
        "Light Gray Firecracker Pebble": kG.d,
        "Cyan Firecracker Pebble": kG.d,
        "Purple Firecracker Pebble": kG.d,
        "Blue Firecracker Pebble": kG.d,
        "Brown Firecracker Pebble": kG.d,
        "Green Firecracker Pebble": kG.d,
        "Red Firecracker Pebble": kG.d,
        "Black Firecracker Pebble": kG.d,
        "Blinding Pebble": kG.d,
        Poop: kG.d,
        "Wood Boomerang": kG.d,
        "Stone Boomerang": kG.d,
        "Iron Boomerang": kG.d,
        "Gold Boomerang": kG.d,
        "Diamond Boomerang": kG.d,
        "Amethite Boomerang": kG.d,
        "Magmasteel Boomerang": kG.d,
        "Rubellite Boomerang": kG.d,
        "Serpentite Boomerang": kG.d,
        "Moonstone Boomerang": kG.d,
        "67 Base Projectile": kG.d,
        "67 Boosted Projectile": kG.d,
        "Capitano Grenade": kG.d,
        "Scatter Pellet": kG.d,
        "Lucky Bomb": kG.d,
        "Unlucky Bomb": kG.d,
        "Swap Orb": kG.d,
        Mesh: hG,
        AudioEntity: tG
      }), wu
    }
  },
  43085: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      h: () => Es
    });
    var us = Gs(701),
      ns = Gs(41708);
    const cs = 4e4;
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ss, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ss, ws, Gs) {
        const cs = (0, us.T)(ss),
          Es = (0, us.T)(ws),
          Ks = (0, us.T)(Gs),
          bs = this.now();
        if (cs !== this.lastChunkX || Es !== this.lastChunkY || Ks !== this.lastChunkZ) {
          this.lastChunkX = cs, this.lastChunkY = Es, this.lastChunkZ = Ks, this.lastChunkId = (0, ns.d)(cs, Es, Ks), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, bs);
          for (const [ss, ws] of this.editedAt) {
            if (ws >= bs - 3e5) break;
            this.editedAt.delete(ss)
          }
        } else this.editedAt.set(this.lastChunkId, bs)
      }
      chunksEditedSince(ss) {
        const ws = [];
        for (const [Gs, us] of this.editedAt) us >= ss && ws.push(Gs);
        return ws
      }
    }
  },
  43119: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => kw,
      f: () => vw,
      j: () => Tw,
      m: () => Yw
    });
    var us = Gs(2979),
      ns = Gs(11309),
      cs = Gs(40680),
      Es = Gs(40682),
      Ks = Gs(1713),
      bs = Gs(40176),
      os = Gs(43041),
      Zs = Gs(43025),
      Us = Gs(3099),
      Ps = Gs(41859),
      xs = Gs(43121),
      qs = Gs(743),
      ks = Gs(405),
      Qs = Gs(25),
      Ms = Gs(2335),
      ls = Gs(3935),
      Cs = Gs(41),
      ms = Gs(2287),
      gs = Gs(2269),
      rs = Gs(5404);
    class Ds {
      constructor(ss) {
        this.storeForMs = ss, this.clicks = new rs.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ss = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
      }
      getNumClicksInMs(ss) {
        let ws = 0;
        return this.clicks.forEach((Gs => {
          Gs > Date.now() - ss && ws++
        })), ws
      }
      getMaxClickSeparationInMs(ss) {
        if (0 === this.clicks.size) return this.storeForMs;
        let ws = 0,
          Gs = Date.now() - ss;
        this.clicks.forEach((us => {
          us < Date.now() - ss || (ws = Math.max(ws, Math.abs(us - Gs)), Gs = us)
        }));
        const us = Math.abs(Date.now() - Gs);
        return Math.max(ws, us)
      }
    }
    class ys {
      constructor(ss) {
        this.storeForMs = ss, this.clickDownDurations = new rs.c
      }
      registerClickDownDuration(ss) {
        this.clickDownDurations.enqueue({
          dur: ss,
          atTime: Date.now()
        });
        const ws = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < ws;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ss) {
        if (ss > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let ws = 0,
          Gs = 0;
        return this.clickDownDurations.forEach((us => {
          us.atTime > Date.now() - ss && (ws++, Gs = Math.max(Gs, us.dur))
        })), `${ws}:${Gs}`
      }
    }
    var Fs = Gs(40385),
      zs = Gs(43128),
      Os = Gs(22),
      Is = Gs(2998),
      es = Gs(1593),
      Bs = Gs(3872),
      Hs = Gs(6235),
      Ts = Gs(763),
      hs = Gs(42137),
      Ss = Gs(42346),
      ts = Gs(701),
      Rs = Gs(40378),
      Ws = Gs(10),
      Vs = Gs(11861),
      Ls = Gs(394),
      ps = Gs(838),
      vs = Gs(43135),
      Ys = Gs(43142),
      as = Gs(43150),
      fs = Gs(42165),
      Ns = Gs(43157),
      Xs = Gs(42062),
      As = Gs(5731),
      ds = Gs(1935),
      is = Gs(3925),
      sw = Gs(2745),
      ww = Gs(40153),
      Gw = Gs(40160),
      uw = Gs(43153),
      nw = Gs(41941);
    const Ew = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function Jw() {
      var ss, ws;
      return !(null === (ss = (0, Is.e)().client) || void 0 === ss || null === (ws = ss.freeCameraController) || void 0 === ws || !ws.movesFly())
    }

    function Kw(ss) {
      const ws = ss.on.bind(ss);
      ss.on = (ss, Gs) => {
        ms.z.has(ss) ? ws(ss, Gs) : ws(ss, (ws => {
          var us;
          return null !== (us = (0, Is.e)().client) && void 0 !== us && us.isReplayMode() ? function(ss) {
            return ss in Ew
          }(ss) && Jw() ? Gs(ws) : void 0 : Gs(ws)
        }))
      }
    }
    const jw = 5e3,
      bw = 1;
    let ow, Zw = bw,
      Uw = 0;
    const Pw = !0;
    let xw = Pw;
    Ms.e.subscribe("_ignoreBasicBoards", (ss => {
      xw = ss
    })), (0, us.onGameReset)((() => {
      xw = Pw
    }));
    let qw = null;
    const kw = () => qw;
    let Qw, Mw, lw;
    var Cw, mw, gw, rw, Dw, yw, Fw, zw, Ow;
    const Iw = [28, 0, 1, 244, 3, 129, 9, 231, 5, 6, 4, 8, 255, "length", "b", 2, "d", 238, "undefined", void 0, 47, 175, 63, "fromCodePoint", 7, 12, "push", 136, 156, 40, 94, "g", 91, "e", "f", 8191, 88, 13, 14, "a", "c", 241, 107, 43, 196, "i", 219, 68, 161, 227, 160, 213, 150, 35, "h", 142, 39, !1, 157];

    function ew(...ss) {
      return ss[Iw[13]] = Iw[2], typeof rw !== Iw[18] && rw ? (new rw).decode(new Dw(ss[Iw[1]])) : typeof yw !== Iw[18] && yw ? yw.from(ss[Iw[1]]).toString("utf-8") : Ow(ss[Iw[1]])
    }

    function Bw() {}

    function Hw() {
      Hw = function() {}
    }

    function Tw(ss) {
      function ws() {
        return ss.JF.Lcs(ss.FY)
      }
      Kw(ss.inputs.down), Kw(ss.inputs.up);
      for (const us of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const ws = (ws, Gs) => {
          var ns, cs;
          if (Jw()) {
            var Es;
            const ns = Ew[us];
            var Ks, bs;
            if (ns) null === (Ks = (0, Is.e)().client) || void 0 === Ks || null === (bs = Ks.freeCameraController) || void 0 === bs || bs.handlefreeCamKeyPress(ns, ws, Gs);
            return void(Gs || null !== (Es = (0, Is.e)().client) && void 0 !== Es && Es.isReplayMode() || (ss.JF.fcs()[us] = !1))
          }
          if (null !== (ns = (0, Is.e)().client) && void 0 !== ns && null !== (cs = ns.freeCameraController) && void 0 !== cs && cs.isKeyPressOverriden(ws)) return;
          ss.JF.fcs()[us] = Gs
        };
        ss.inputs.down.on(us, (ss => ws(ss, !0))), ss.inputs.up.on(us, (ss => ws(ss, !1)))
      }
      ss.inputs.down.on("crouch", (() => {
        if (Jw()) return;
        if (!ss.Um.canCrouch) return;
        const ws = ss.JF.fcs();
        Os.e.get("clientEscMenuOptions").crouchIsToggle && (ws.crouchToggled = !ws.crouchToggled && !ws.padSneakToggled), ws.padSneakToggled = !1
      }));
      const Gs = () => {
        const ss = ws();
        ss.isGun() && ss.inaccuracyCalculator.jump()
      };
      ss.inputs.down.on("jump", (ss => {
        Jw() || (Gs(), Qw(ss))
      }));
      for (const us of ms.j) ss.inputs.down.on(us, (ss => {
        var ws, Gs;
        null !== (ws = (0, Is.e)().client) && void 0 !== ws && null !== (Gs = ws.freeCameraController) && void 0 !== Gs && Gs.handlefreeCamKeyPress(us, ss, !0) && (ss.preventDefault(), ss.stopPropagation())
      })), ss.inputs.up.on(us, (ss => {
        var ws, Gs;
        null !== (ws = (0, Is.e)().client) && void 0 !== ws && null !== (Gs = ws.freeCameraController) && void 0 !== Gs && Gs.handlefreeCamKeyPress(us, ss, !1) && (ss.preventDefault(), ss.stopPropagation())
      }));
      ss.inputs.down.on("recordGame", (() => {
        var ss, ws;
        null === (ss = (0, Is.e)().client) || void 0 === ss || null === (ws = ss.gameRecorder) || void 0 === ws || ws.toggleRecording()
      })), ss.inputs.down.on("recordClip", (() => {
        var ss, ws;
        (0, Fs.c)() || null === (ss = (0, Is.e)().client) || void 0 === ss || null === (ws = ss.gameRecorder) || void 0 === ws || ws.saveClip()
      }));
      for (const us of ms.z) ss.inputs.down.on(us, (() => {
        var ss;
        if ((0, zs.e)()) return;
        if ("replayViewerOpen" === us) return void Qs.j.bo("replayViewer|requested", "toggle");
        const ws = null === (ss = (0, Is.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer;
        ((0, Fs.c)() || null !== ws && void 0 !== ws && ws.isReplayMode()) && (null === ws || void 0 === ws || ws.handleAction(us))
      }));
      const Ks = new Ds(3e4),
        Ps = new ys(4e4);
      let xs = 0;
      const Cs = ss => {
          let ws = 0,
            Gs = null;
          const us = ws => null !== ws && ws === Gs && (Gs = null, ss(), !0);
          return {
            press: () => (ws++, (0, vs.c)() || (us(Gs), Gs = ws), ws),
            owns: ss => ss === Gs,
            release: us
          }
        },
        rs = (ss, Gs) => {
          Gs && Yw(qs.c.TouchDownFirePrimary), ss ? Vs() : ((0, Ss.d)(), ws().SEs()), Gs || Yw(qs.c.DownFirePrimary), vw(!0), Ks.click();
          const ns = Ks.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            cs = Ks.getMaxClickSeparationInMs(1e4) < 20,
            Es = Ks.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (ns || cs || Es) {
            let ss;
            if (ns) ss = 30;
            else if (cs) ss = 50;
            else {
              if (!Es) throw new Error("???");
              ss = 70
            }(0, us.sendColyMessage)(Us.Bk, ss)
          }
        },
        Hs = new Ys.c,
        Ts = Cs((() => {
          Ys.c.stopRunning();
          const ss = Date.now() - xs;
          Ps.registerClickDownDuration(ss), ws().HEs(), Yw(qs.c.UpFirePrimary), vw(!1);
          const Gs = Ps.clickDownDurationsCheck(4e4);
          (0, us.sendColyMessage)(Us.Ug, Gs)
        }));
      let hs = 0;
      ss.inputs.down.on("primary-fire", (function(ss) {
        hs = Ts.press(), Ts.owns(hs) && (xs = Date.now(), Math.abs(performance.now() - ss.timeStamp) > 5e3 || (rs(ss.altKey, "changedTouches" in ss), Qw(ss)))
      })), ss.inputs.up.on("primary-fire", (function(ss) {
        Ts.release(hs) && Qw(ss, !0)
      }));
      const ts = () => {
          ws().AUs(), Yw(qs.c.DownFireSecondary), vw(!0), ss.Kns && !ss.Kns.position && (0, Zs.e)()
        },
        Rs = Cs((() => {
          ws().BEs(), Yw(qs.c.UpFireSecondary), vw(!1)
        }));
      let Ws = 0;
      ss.inputs.down.on("alt-fire", (function(ss) {
        Ws = Rs.press(), Rs.owns(Ws) && (ts(), Qw(ss))
      })), ss.inputs.up.on("alt-fire", (function(ss) {
        Rs.release(Ws) && Qw(ss, !0)
      }));
      const Vs = () => ws().sPs();
      ss.inputs.down.on("mid-fire", (() => {
        (0, vs.c)() || Vs()
      }));
      const Ns = ss => {
          (0, us.sendColyMessage)(Us._h, ss, !0)
        },
        ow = ss => {
          (0, us.sendColyMessage)(Us.bi, {
            tE: ss,
            held: Pw()
          }, !0)
        };
      for (const us of ["SpecialAction1", "SpecialAction2"]) ss.inputs.down.on(us, (() => {
        Ns(us)
      })), ss.inputs.up.on(us, (() => {
        ow(us)
      }));
      const Uw = () => {
        const ss = ws();
        ss.isGun() && ss.reload(Date.now())
      };
      ss.inputs.down.on("ReloadGun", Uw);
      const Pw = () => {
        let ws = "a";
        return ss.physics.testSolid.toString().includes("bU") || (ws = "b"), ws
      };
      ss.inputs.down.on("OpenInventory", (ss => {
        (0, ds.C)() || ss.preventDefault(), (0, ds.M)(ss, "inventory", (0, as.e)((0, Is.i)()))
      })), ss.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const xw = ss => {
        Qs.j.bo("DropItemKeyPressed", ss)
      };
      ss.inputs.down.on("DropItem", (() => {
        xw(ss.JF.fcs().crouch)
      })), ss.inputs.down.on("OpenShop", (ws => {
        (0, Fs.c)() || "inGame" === Os.e.get("gameState") && (0, ds.J)(ws, ks.u.SHOP, !(0, ns.c)(ss.Um.shopInfo))
      })), ss.inputs.down.on("OpenLobbyLeaderboard", (ws => {
        (0, Fs.c)() || "inGame" === Os.e.get("gameState") && (0, ds.O)(ws, (0, uw.c)(ss.Um), (0, is.w)())
      })), ss.inputs.down.on("HideUi", (() => {
        Qs.j.bo("showUi", !1)
      })), ss.inputs.up.on("HideUi", (() => {
        Qs.j.bo("showUi", !0)
      }));
      const kw = ss => {
        0 === ss && (ss = 10), Qs.j.bo("setSelectedInventorySlotI", ss - 1), Qs.j.bo("numkeyPressed", ss)
      };
      for (let us = 1; us <= 10; us++) ss.inputs.down.on("HotBarSlot" + us.toString(), (() => {
        kw(us)
      }));
      ss.inputs.down.on("OpenTasksAndLeaderboard", (ws => {
        const Gs = (0, is.x)();
        Gs ? (0, ds.P)(ws, !0, Gs) : (0, ds.M)(ws, "retentionFeatures", !(!ss.Um._tasks && !ss.Um._availableLeaderboards))
      })), ss.inputs.down.on("OpenCodeEditor", (ws => {
        (0, ds.P)(ws, (0, Bs.e)((0, es.b)()), (() => {
          (0, Bs.h)(ss.JF.zC(ss.FY), "key")
        }))
      })), ss.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ss.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Qs.j.bo("toggleFullCoordinateOverlay")
      }));
      const lw = () => {
        (0, Is.e)().client.cameraController.swapCameraZoom()
      };
      ss.inputs.down.on("SwapCameraZoom", lw), ss.inputs.down.on("OpenInviteLink", ls.e), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
        (0, Fs.c)() || Qs.j.bo("YKeyPressed")
      })), ss.inputs.bind("X", "KeyX"), ss.inputs.down.on("X", (ss => {
        (0, Fs.c)() || Qs.j.bo("XKeyPressed")
      })), ss.inputs.down.on("OpenEmoteWheel", (() => {
        Qs.j.bo("requestEmoteWheelHoldOpen")
      })), ss.inputs.up.on("OpenEmoteWheel", (() => {
        Qs.j.bo("requestEmoteWheelHoldRelease")
      })), ss.inputs.down.on("Zoom", (() => {
        "inGame" === Os.e.get("gameState") && (0, Is.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ss.inputs.up.on("Zoom", (() => {
        (0, Is.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), hw();
      const Cw = ss => function() {
        return Mw(), ss(...arguments)
      };

      function mw(ss) {
        "inGame" !== Os.e.get("gameState") || (0, ds.m)() || (Qs.j.bo("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
      }
      qw = {
        primaryFireDown: Cw((ss => {
          const ws = Ts.press();
          return Ts.owns(ws) && (xs = Date.now(), rs(!1, !1), ss && Hs.start()), ws
        })),
        primaryFireUp: Cw((ss => {
          Ts.release(ss)
        })),
        altFireDown: Cw((() => {
          const ss = Rs.press();
          return Rs.owns(ss) && ts(), ss
        })),
        altFireUp: Cw((ss => {
          Rs.release(ss)
        })),
        jumpDown: Cw(Gs),
        specialActionDown: Cw(Ns),
        specialActionUp: Cw(ow),
        reloadGun: Cw(Uw),
        dropItem: Cw(xw),
        swapCameraZoom: Cw(lw),
        zoom: Cw((ss => {
          (0, Is.e)().client.cameraController.setZoomKeyHeld("pad", ss)
        })),
        pickBlock: Cw(Vs)
      }, ss.inputs.down.on("ctrlCrouch", mw), ss.inputs.up.on("ctrlCrouch", mw), ss.inputs.bind("ctrlCrouch", "ControlLeft");
      const gw = ss => {
        "inGame" === Os.e.get("gameState") && ss.ctrlKey && !(0, ds.m)() && ss.preventDefault()
      };
      document.addEventListener("keydown", gw), document.addEventListener("keyup", gw), document.addEventListener("keypress", gw), ss.inputs.bind("Alt", "AltLeft", "AltRight"), ss.inputs.down.on("Alt", (ss => {
        ss.preventDefault()
      }));
      const rw = ws => (0, Xs.i)(ss, ws),
        Dw = ws => (0, Xs.m)(ss, ws),
        yw = [0, 0, 0],
        Fw = [0, 0, 1];
      ss.on("afterRender", (ws => {
        Gw.o.frame(ws, ss.camera.heading, ss.camera.pitch, Gw.i.drawn), (0, cs.g)(ss.camera.heading), (0, Es.f)(ss.camera.heading), (0, Xs.n)(ss, yw, Fw), (0, Is.e)().client.triggerGameCallback("onAfterRender", ws, {
          cameraHeading: ss.camera.heading,
          cameraPitch: ss.camera.pitch,
          cameraPosition: yw,
          cameraDirection: Fw,
          tanHalfFovX: (0, Xs.d)(ss),
          tanHalfFovY: Math.tan(ss.Vo.Vws().fov / 2),
          screenBandPct: {
            x: As.e,
            y: (0, As.l)()
          },
          projectWorldPosToScreenPos: rw,
          projectWorldPosToViewport: Dw
        })
      })), ss.camera.kp = (0, ww.startLookDebug)("js"), ss.inputs.ZY = ww.noteLookDroppedCopy, (0, sw.p)("remesh") && (0, nw.m)(ss), ss.on("beforeInputs", (() => {
        if ((0, zs.e)()) return ss.inputs.Bss.dx = 0, void(ss.inputs.Bss.dy = 0);
        if (ss.camera.Bss.dx += ss.inputs.Bss.dx, ss.camera.Bss.dy += ss.inputs.Bss.dy, 0 !== ss.inputs.Bss.dx || 0 !== ss.inputs.Bss.dy) {
          ss.JF.getState(ss.FY, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ss.inputs.Bss.dx = 0, ss.inputs.Bss.dy = 0
      }));
      let zw = 0;
      const Ow = [0, 0, 0],
        Iw = [0, 0, 0],
        ew = {
          base: Ow,
          max: Iw
        },
        Bw = ss => {
          const ws = ps.i.droppedBlockSize / 2;
          return [0, 1, 2].every((Gs => ss[Gs] >= Ow[Gs] - ws && ss[Gs] <= Iw[Gs] + ws))
        };
      ss.on("vo", (function(ws) {
        Qs.j.bo("noaTick", ws);
        const Gs = (0, Is.e)().client;
        if (Gs.triggerGameCallback("vo", ws), Gs.isClientGameSessionActive()) try {
          os.e.vo(ws)
        } catch (Es) {
          console.error("Error ticking audio entities", Es)
        }
        if (!ss.JF.Wcs(ss.FY).isAlive) return;
        Date.now() - zw > 9e3 && (! function() {
          const ss = (0, Is.i)();
          "number" === typeof ss.Um.speedMultiplier && "number" === typeof ss.Um.jumpAmount && (0, us.sendColyMessage)(Us.wi, {
            Sj: (0, Ls.c)(ss.Um.speedMultiplier),
            tj: (0, Ls.b)(ss.Um.jumpAmount),
            Rj: (0, Ls.c)(ss.Um.crouchingSpeed),
            Wj: (0, Ls.c)(ss.Um.walkingSpeed),
            Vj: (0, Ls.c)(ss.Um.runningSpeed),
            Lj: (0, Ls.b)(ss.wns),
            pj: ss.JF.Vns(ss.FY).jumpForce,
            vj: ss.JF.Gws(1).width,
            Yj: ss.JF.Gws(1).height,
            aj: ss.JF.Kss(1).aj
          }, !0)
        }(), zw = Date.now());
        const ns = ss.JF.fcs();
        if ((ns.jump || ns.forward || ns.backward || ns.left || ns.right || ns.sprint) && Qs.j.bo("usedKeyboard"), ss.JF.Qcs(ss.FY) && !0 === ss.Um.canPickUpItems) {
          const ws = ss.JF.zC(ss.FY),
            Gs = (0, gs.p)(Zw),
            ns = (0, gs.q)(Zw);
          Ow[0] = ws[0] - Gs, Ow[1] = ws[1] - .6 * ns, Ow[2] = ws[2] - Gs, Iw[0] = ws[0] + Gs, Iw[1] = ws[1] + ps.i.ek + .6 * ns, Iw[2] = ws[2] + Gs;
          const cs = ss.JF.nZs(ew, ss.JF.names.autoRotate),
            {
              itemDropPrediction: Es
            } = (0, Is.e)().client,
            Ks = us.offlineInputReplay.holdsInput();
          if (cs.length > 0)
            for (const os of cs) {
              const ws = ss.JF.getState(os, "itemState");
              if (void 0 === ws || Date.now() - ws.creationTime < 500) continue;
              let Gs = os,
                ns = null;
              if (ws.Us) {
                const ss = Es.pickupTarget(os, Bw, Ks);
                if (null === ss) continue;
                ({
                  Fj: Gs,
                  Ij: ns
                } = ss)
              }
              const cs = ss.JF.getState(Gs, "itemState");
              if (cs.Us && null === ns) continue;
              let Ps = 0,
                xs = null,
                qs = !1;
              if (0 === cs.amount) qs = !0;
              else {
                const {
                  amountPickedUp: ws
                } = ss.JF.qcs(ss.FY).pickUpItem({
                  name: cs.name,
                  typeObj: cs.typeObj,
                  amount: cs.amount,
                  attributes: cs.attributes
                });
                if (Ps = ws, 0 === Ps) continue;
                xs = fs.e.pickUp(cs, Ps), cs.amount -= Ps, cs.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === cs.amount ? qs = !0 : cs.creationTime = Date.now() + jw
              }
              const ks = (0, Is.e)().client.inventoryPrediction.record(xs);
              (0, us.sendColyMessage)(Us.Wh, {
                Fj: null === ns ? Gs : "",
                zj: Ps,
                Oj: Zs.c,
                rE: ks,
                Ij: ns
              }, !0), qs && (Ks && Es.onPickedUpOffline(Gs, ks, ns), null === ns && ss.JF.deleteEntity(Gs));
              bs.c.play("pickUp", ps.i.pickupSoundVol).rate(1 + Math.random() * ps.i.pickupSoundRateVariation)
            }
        }
        if (!ss.JF.Jcs(ss.FY)) return;
        const cs = ss.inputs.Bss.Nns;
        if (0 !== cs) {
          const ws = cs > 0 ? 1 : -1;
          ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.Um.useInventory ? (ss.inputs.state["mid-fire"] && Qs.j.bo("requestEmoteWheelClose"), (0, Is.e)().client.cameraController.handleScrollZoom(ws)) : Qs.j.bo("ScrollInventorySlot", ws)
        }
      })), Ms.e.subscribe("droppedItemScale", (ss => {
        Zw = "number" === typeof ss && isFinite(ss) ? ss : bw
      }))
    }

    function hw() {
      const ss = (0, Is.i)();
      if (ss)
        for (const ws in ms.q) {
          ss.inputs.unbind(ws);
          for (const Gs of ms.q[ws]) ss.inputs.bind(ws, Gs)
        }
    }
    Hw(Cw = {}, mw = ['^KW_*]"N', "k;p0b{XXeR(6#.A+E$+f+XgzNo6/G{3", "4J)wgCy7`p,pTY#++^M[:@Pcxh<Jho+MAEL0d=Ut`KWU?4G,9V_3s@}B~I(oN", "%)at=czz6w9wF.qB;&oPqE@q/raVav0#dkP_=#9fZIfFH,,qT^!0bq?XdR", "x`*C:7,B<kP_G2mr[d", "[yu{5]])]kn(cKcj", "R^IwKuut?K)f$Yoa@JmepLf1=hG8GiP.ic*EJu9MNo$ifuQTVN", "fE:g_[>j}?8xv`nTs5qeq?z1$lItp($vNkcP{pQNj%!>!B1", "&pV7I]Khl%wj0oR`V9Ngdb7tkK3_bJ|a>yTejXh|Gc)7~/b}bW;", '(J6[:?A3B1j"/Cr}b$ECw[;>mM%=Vu=zzUzwzzwJ$I', "6E#PJyq7iP0o/BI`D;cC}@Vz_l9*7?<Wyd", "r^x0k#{[S", "IUDPgg[aqPwbavW`LU46q721Y&yVmChjc8I)Y", "}UWvZ4jN@>AEECR`7d", "F`,P@[BA", '"}SV".l7?p1"A/:WSP2^1yd', 'YR$=J"qt6w!!d', ";&I{M^[LNPXJ*].5wUlPjXd", "dkmg=gqR(R(rN", "4Gv{D:&11OXk5B|}JU_>H]qBCRwb3][`8UF7`", "rcx:#4IfN&<!,YLvbp!VW]}R:o}vK6!.xUiwWpCMuEBfY;yqAo;", "#U/7|^FXX1dA?.N9", "FE|}(:9M$mn`(k9M&g}f,@|[Db2N};", 'tUdtOam*<&#"S(r};zNEU=@b*>TOA5o', 'u$DgH0qAWk4I~1$v|W:tk>33"kjg^bO}1`Cgr', 'JWcP/"xL~%e0D^.5:gs^/y0r|hQcVA', "=WlS4]Zbm&G8kvZ`k+a8pL`A", "?%d@#C`,qo_*F4etIjdPg_m,$mg", "ER&g4@!T,bey^Kar)^eP1Bi,AM", "%Lu)VzgN", "%%ugEbLL[pL,loJV@Jw{psaL$mzV[225&Wl8l#GT_W", 'z)g>".d', "z+U[H$JR:r:K+yUVr`Q}q*tBCRc7&Y&~_I:_x&zcb%z", "P`}wyJhtwKz2U{/B*+n3!0XT<hX[*v:+0UjS4:W>[I;F&k9.2;3S]2d", "2}B!R=@[$>mra?CvZUMwJk3LVc1qkoo", 'Y&f0Vz~,<M=m!,tzJ;0)tF91w=D[1+(v/j"0t81N', "CG(S,FFNXEiSw+HY,eP_%uqAeo!i%?fr45$VuU<_$O[8O/|Y!}s>M", 'UqbeP(E*Ym{NE+=q>E+V(:115p_[@.N,hpo7"(^T_K', "DW_)=g]T|Mz05YSMnK:g:8S7<h((Zvd,NCs^f(t,%M_lM`%}", ",EaE&L@76wO2]]<t$jq_~J+&|bu,>i{`<Wf7[&z(AR", "Pzg!?gU*$O>rs^=)&Uq!)", "!U?>Q76(#1v", "+gU6{kHz:r5Gt6Oq!+Y@4ua*i", "8l!0T8W)@3xyB;7q@I7w=c!2*kZ0IKFvkWCS", "HlV8l#<)HKU}K/yaX#7wL+TFplcl${|x`^mgP=a,.btK&{xqa%KV1]BBf", "]q_3!].A^%!BvuI5]V2^o[t7!K;FGi!vtk]6zXx,_3g", "J%at+CR||b>*};3+OoiwacB,{%Iqb5O}WR,ENk<)7P)V`6P", "AC|8r&q*?WQriott>Usu1(Y7^hd_>+25rL!}6=~bZI.", "EgI{a_3BOE{J3^G+iPlC)XR,s111(Bh,ic~e,^d,ePB", "Q~pfzzahmR", "&gL8J>f1VkSbv.Dq&KA", "B^Vi_[TMxbI=P{mBXq]>%", "D${EwuzM/pCKpC8#JGx}f=d", '=y)f;[[q/>e";#L`uytP{[E*ykr_xA', "J;J0*07L@rL8&YPM*Kx7ZEbA}?ojb/B,drLfhqfMyPtvXB..PrK0#_eRi", "eapiEl#2Lrb!3sG,k?k[=brA", "p%{PF4Z7Q%", "rohPq*CT0Gqv7;cWCq])(=:(P=V%S/6V*+OfFc8_3wBm@Cv)/plPq?2N[I", "uErv#8d", "2;eE)8n*+M6U.JD}B)~_lsnLBPy0j.25}krvFcM1VRb*6+I#MN", "YrCg}.LaJ1nLj4%}K`CgqEk[JhTyF4P", "ZalP#C},6", "p8<6s$12Q1)p7]&}BPF7vX#f7MJJ1yNVe)P_RyRA5Kuzu5#,", ";O~g,7N>3GKjWkl}%`V7x04L;", "5eqgJ(>1&Wa", "hUw{Esnp>1Q[Ns$##yn>H]$c9G+0Bvy#BoA", "rcf:x.*SGo$CD?pB>^aEyccc6MqpMu@a)+0[.4d", 'jE0!#8;TTpN@jA{.:E)=CU:(KrF8"F5)(?#7_[ShJhA@e{V+', "zE3gbg>)3Wb!sFCv:yKPVXcF??e0<o4aEq!f", 'ajXf!$Cz;h72=.cW"J6w', "#p~_E#W>:&^e)y9.UqO[my`7FrIg#JvzW`N@!y,BR?g2vK(qgG_)hktr;", "jgTe,.D,ck7", 'OU(goBuh,b{x&BH))LmeEs^g,WhI"A_`@St0E!,t(R=', ";9]6/!/1t?*<WYet4g@}dk)z;RrGL/v)L9DEv@u7Tbsxe^2,>d", "JWe8OX,BL>V7N", "sQu.Nvkt", "k9a+J}=W", '/<I"3)/K', "v#C?fUj~", "k^Jx}&W~", 'qCY"g^5~', "9pJhW(T{", "!y4$(nB{", "yMJxc.cZ:tX", "d>rnaeySd:A", "cIq<`g;r,]A", "zGeh*N#RKTD", "i;2qNoy>QV;", 'NgK[N0")^XA', 'X>LqK_"#u', 'alPQO/@{s6}q^GrQX>ghDYERyz?A1Z8`I1tLFHJ_?z]]1ZT+4cZ"8N#t5cZ|~', ",~G]C(/T2z3@m@hy~G)hbY!M;2M;VSGwE1tL>N?ohCSkGSO+7G!nZow38]Y/K", '81tLfp?T>]~5+S6y??vho_)Rb]^;WSBV"?vh,@.R[mM;VSKT.1;"5^{M9<4%K', "Y^z3%1+L", "*C!g:1Z", "vVz331GL", ">XUoK{BP", "7X|`XbZP", "FjkB", "GJTte39P"]), Hw(gw = function(...ss) {
      Hw(ss[Iw[13]] = Iw[1], ss[Iw[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[Iw[14]] = Iw[19], ss[Iw[15]] = []);
      try {
        Hw(ss[Iw[14]] = Object, ss[Iw[15]][Iw[26]]("".__proto__.constructor.name))
      } catch (mw) {}
      ss: for (ss[Iw[16]] = Iw[1]; ss[Iw[16]] < ss[Iw[17]][Iw[13]]; ss[Iw[16]]++) try {
        for (ss[Iw[14]] = ss[Iw[17]][ss[Iw[16]]](), ss[Iw[10]] = Iw[1]; ss[Iw[10]] < ss[Iw[15]][Iw[13]]; ss[Iw[10]]++)
          if (typeof ss[Iw[14]][ss[Iw[15]][ss[Iw[10]]]] === Iw[18]) continue ss;
        return ss[Iw[14]]
      } catch (mw) {}
      return ss[Iw[14]] || this
    }() || {}, rw = gw.TextDecoder, Dw = gw.Uint8Array, yw = gw.oo, Fw = gw.String || String, zw = gw.Array || Array, Ow = function(...ss) {
      return Hw(ss[Iw[13]] = Iw[1], ss[-Iw[27]] = new zw(128), ss[-Iw[28]] = Fw[Iw[23]] || Fw.fromCharCode, ss[Iw[15]] = []),
        function(...ws) {
          for (Hw(ws[Iw[13]] = Iw[2], ws[Iw[21]] = Iw[19], ws[Iw[15]] = Iw[19], ws[Iw[20]] = ws[Iw[1]][Iw[13]], ss[Iw[15]][Iw[13]] = Iw[1]), ws[Iw[10]] = Iw[1]; ws[Iw[10]] < ws[Iw[20]];) Hw(ws[Iw[15]] = ws[Iw[1]][ws[Iw[10]]++], ws[Iw[15]] <= 127 ? ws[Iw[21]] = ws[Iw[15]] : ws[Iw[15]] <= 223 ? ws[Iw[21]] = (31 & ws[Iw[15]]) << Iw[9] | ws[Iw[1]][ws[Iw[10]]++] & Iw[22] : ws[Iw[15]] <= 239 ? ws[Iw[21]] = (15 & ws[Iw[15]]) << Iw[25] | (ws[Iw[1]][ws[Iw[10]]++] & Iw[22]) << Iw[9] | ws[Iw[1]][ws[Iw[10]]++] & Iw[22] : Fw[Iw[23]] ? ws[Iw[21]] = (ws[Iw[15]] & Iw[24]) << 18 | (ws[Iw[1]][ws[Iw[10]]++] & Iw[22]) << Iw[25] | (ws[Iw[1]][ws[Iw[10]]++] & Iw[22]) << Iw[9] | ws[Iw[1]][ws[Iw[10]]++] & Iw[22] : (ws[Iw[21]] = Iw[22], ws[Iw[10]] += Iw[4]), ss[Iw[15]][Iw[26]](ss[-Iw[27]][ws[Iw[21]]] || (ss[-Iw[27]][ws[Iw[21]]] = ss[-Iw[28]](ws[Iw[21]]))));
          return ss[Iw[15]].join("")
        }
    }()), Hw(lw = (...ss) => {
      Hw(ss[Iw[13]] = Iw[2], ss[-Iw[29]] = Iw[1]);
      for (const ws in ss[Iw[1]]) ss[-Iw[29]]++;
      return ss[-Iw[29]]
    }, Mw = () => {
      if (Uw++ === Iw[8]) {
        function ss(...ss) {
          for (Hw(ss[Iw[13]] = Iw[2], ss[Iw[2]] = '$tBfcLianCPsjkSF~@Xz=du)^?0!He"3<G/olqv|*bYQ4AJwZ>{EWx`1DI9(gU;%+:O8h_7r}R&N.#2pK[V]T,y6Mm5', ss[Iw[30]] = "" + (ss[Iw[1]] || ""), ss[Iw[4]] = ss[Iw[30]].length, ss[Iw[16]] = [], ss[Iw[33]] = Iw[1], ss[Iw[34]] = Iw[1], ss[Iw[31]] = -Iw[2]), ss[Iw[11]] = Iw[1]; ss[Iw[11]] < ss[Iw[4]]; ss[Iw[11]]++)
            if (ss[Iw[6]] = ss[Iw[2]].indexOf(ss[Iw[30]][ss[Iw[11]]]), ss[Iw[6]] !== -Iw[2])
              if (ss[Iw[31]] < Iw[1]) ss[Iw[31]] = ss[Iw[6]];
              else {
                Hw(ss[Iw[31]] += ss[Iw[6]] * Iw[32], ss[Iw[33]] |= ss[Iw[31]] << ss[Iw[34]], ss[Iw[34]] += (ss[Iw[31]] & Iw[35]) > Iw[36] ? Iw[37] : Iw[38]);
                do {
                  Hw(ss[Iw[16]].push(ss[Iw[33]] & Iw[12]), ss[Iw[33]] >>= Iw[11], ss[Iw[34]] -= Iw[11])
                } while (ss[Iw[34]] > Iw[24]);
                ss[Iw[31]] = -Iw[2]
              } return ss[Iw[31]] > -Iw[2] && ss[Iw[16]].push((ss[Iw[33]] | ss[Iw[31]] << ss[Iw[34]]) & Iw[12]), ew(ss[Iw[16]])
        }

        function ws(...ws) {
          return ws[Iw[13]] = Iw[2], typeof Cw[ws[Iw[1]]] === Iw[18] ? Cw[ws[Iw[1]]] = ss(mw[ws[Iw[1]]]) : Cw[ws[Iw[1]]]
        }

        function Gs(...ss) {
          ss[Iw[13]] = Iw[1];
          const ws = require("big-integer");
          Hw(ss[Iw[39]] = class {
            static randomPrime(...ss) {
              ss[Iw[13]] = Iw[2];
              const Gs = ws.one.shiftLeft(ss[Iw[1]] - Iw[2]),
                us = ws.one.shiftLeft(ss[Iw[1]]).prev();
              for (;;) {
                let ss = ws.randBetween(Gs, us);
                if (ss.isProbablePrime(256)) return ss
              }
            }
            static generate(...ss) {
              ss[Iw[13]] = Iw[2];
              const Gs = ws(65537);
              let us, ns;
              ss[Iw[39]] = Iw[19];
              do {
                Hw(us = this.randomPrime(ss[Iw[1]] / Iw[15]), ns = this.randomPrime(ss[Iw[1]] / Iw[15]), ss[Iw[39]] = ws.lcm(us.prev(), ns.prev()))
              } while (ws.gcd(Gs, ss[Iw[39]]).notEquals(Iw[2]) || us.minus(ns).abs().shiftRight(ss[Iw[1]] / Iw[15] - 100).isZero());
              return {
                e: Gs,
                n: us.multiply(ns),
                d: Gs.modInv(ss[Iw[39]])
              }
            }
            static encrypt(...ss) {
              return ss[Iw[13]] = Iw[4], ws(ss[Iw[1]]).modPow(ss[Iw[15]], ss[Iw[2]])
            }
            static decrypt(...ss) {
              return ss[Iw[13]] = Iw[4], ws(ss[Iw[1]]).modPow(ss[Iw[2]], ss[Iw[15]])
            }
            static encode(...ss) {
              ss[Iw[13]] = Iw[2];
              const Gs = ss[Iw[1]].split("").map((ss => ss.charCodeAt())).join("");
              return ws(Gs)
            }
            static decode(...ss) {
              ss[Iw[13]] = Iw[2];
              const ws = ss[Iw[1]].toString();
              ss[Iw[2]] = "";
              for (let Gs = Iw[1]; Gs < ws.length; Gs += Iw[15]) {
                let us = Number(ws.substr(Gs, Iw[15]));
                us <= 30 ? (ss[Iw[2]] += String.fromCharCode(Number(ws.substr(Gs, Iw[4]))), Gs++) : ss[Iw[2]] += String.fromCharCode(us)
              }
              return ss[Iw[2]]
            }
          }, module.exports = ss[Iw[39]])
        }
        if (ws(75) in Bw && Gs(), (0, Cs.o)()) {
          function us(...ss) {
            for (Hw(ss[Iw[13]] = Iw[2], ss[-Iw[41]] = 'zWTUknARK+0%t/|^dPLQ4Mh=!,$xu9<)?yp;jHq:6SvB.8CXailY1_FIf}sD[r5>wo`3bVZ#7({2c*GmJgN@E~]O&e"', ss[Iw[14]] = "" + (ss[Iw[1]] || ""), ss[Iw[40]] = ss[Iw[14]].length, ss[Iw[16]] = [], ss[-Iw[44]] = Iw[1], ss[Iw[34]] = Iw[1], ss[-Iw[43]] = -Iw[2]), ss[Iw[11]] = Iw[1]; ss[Iw[11]] < ss[Iw[40]]; ss[Iw[11]]++)
              if (ss[Iw[42]] = ss[-Iw[41]].indexOf(ss[Iw[14]][ss[Iw[11]]]), ss[Iw[42]] !== -Iw[2])
                if (ss[-Iw[43]] < Iw[1]) ss[-Iw[43]] = ss[Iw[42]];
                else {
                  Hw(ss[-Iw[43]] += ss[Iw[42]] * Iw[32], ss[-Iw[44]] |= ss[-Iw[43]] << ss[Iw[34]], ss[Iw[34]] += (ss[-Iw[43]] & Iw[35]) > Iw[36] ? Iw[37] : Iw[38]);
                  do {
                    Hw(ss[Iw[16]].push(ss[-Iw[44]] & Iw[12]), ss[-Iw[44]] >>= Iw[11], ss[Iw[34]] -= Iw[11])
                  } while (ss[Iw[34]] > Iw[24]);
                  ss[-Iw[43]] = -Iw[2]
                } return ss[-Iw[43]] > -Iw[2] && ss[Iw[16]].push((ss[-Iw[44]] | ss[-Iw[43]] << ss[Iw[34]]) & Iw[12]), ew(ss[Iw[16]])
          }

          function ns(...ss) {
            return ss[Iw[13]] = Iw[2], typeof Cw[ss[Iw[1]]] === Iw[18] ? Cw[ss[Iw[1]]] = us(mw[ss[Iw[1]]]) : Cw[ss[Iw[1]]]
          }

          function cs(...ss) {
            function ws(...ss) {
              return ss[Iw[13]] = Iw[2], typeof Cw[ss[Iw[1]]] === Iw[18] ? Cw[ss[Iw[1]]] = function(...ss) {
                for (Hw(ss[Iw[13]] = Iw[2], ss[Iw[2]] = 'K~{u!v?2<[,mrS+l`CTwDVb>Z1h"NaLxQWpy_G@4Y5FgJOB3Aq:R]f7X;i96Uzctod}P0k^n|%M)$.(j/EIe=#8H&s*', ss[Iw[15]] = "" + (ss[Iw[1]] || ""), ss[Iw[40]] = ss[Iw[15]].length, ss[Iw[10]] = [], ss[Iw[33]] = Iw[1], ss[Iw[9]] = Iw[1], ss[-Iw[46]] = -Iw[2]), ss[Iw[11]] = Iw[1]; ss[Iw[11]] < ss[Iw[40]]; ss[Iw[11]]++)
                  if (ss[Iw[45]] = ss[Iw[2]].indexOf(ss[Iw[15]][ss[Iw[11]]]), ss[Iw[45]] !== -Iw[2])
                    if (ss[-Iw[46]] < Iw[1]) ss[-Iw[46]] = ss[Iw[45]];
                    else {
                      Hw(ss[-Iw[46]] += ss[Iw[45]] * Iw[32], ss[Iw[33]] |= ss[-Iw[46]] << ss[Iw[9]], ss[Iw[9]] += (ss[-Iw[46]] & Iw[35]) > Iw[36] ? Iw[37] : Iw[38]);
                      do {
                        Hw(ss[Iw[10]].push(ss[Iw[33]] & Iw[12]), ss[Iw[33]] >>= Iw[11], ss[Iw[9]] -= Iw[11])
                      } while (ss[Iw[9]] > Iw[24]);
                      ss[-Iw[46]] = -Iw[2]
                    } return ss[-Iw[46]] > -Iw[2] && ss[Iw[10]].push((ss[Iw[33]] | ss[-Iw[46]] << ss[Iw[9]]) & Iw[12]), ew(ss[Iw[10]])
              }(mw[ss[Iw[1]]]) : Cw[ss[Iw[1]]]
            }
            ss[Iw[13]] = Iw[1], Hw(ss[-Iw[47]] = ws(77) + ws(78) + ws(79) + ws(80) + ws(81) + ws(82) + "om", ss[-Iw[48]] = ws(83) + ws(84) + ws(85) + ws(86) + ws(87) + ws(Iw[36]) + ws(89), ss[Iw[49]] = ws(90) + ws(Iw[32]) + ws(92) + ")", ss[-Iw[47]].match(ss[-Iw[48]] + ss[Iw[49]]))
          }
          ns(76) + "k" in Bw && cs(), (0, Ps[Iw[14]])("4 ")
        }
        Cs.l || (Uw = Iw[1])
      }
    }), Qw = function(ss) {
      function ws(...ss) {
        return ss[Iw[13]] = Iw[2], typeof Cw[ss[Iw[1]]] === Iw[18] ? Cw[ss[Iw[1]]] = function(...ss) {
          for (Hw(ss[Iw[13]] = Iw[2], ss[Iw[2]] = 'Z>LcD]pUxJEti?n^7Wv_z;hYSQ+XGFfK$8#|R}(.ryT`l2wj"kHo&g,MP=N*VdC6bOaBeuI0[/qmA3%@:19{!~<)54s', ss[-Iw[50]] = "" + (ss[Iw[1]] || ""), ss[Iw[51]] = ss[-Iw[50]].length, ss[-Iw[52]] = [], ss[Iw[8]] = Iw[1], ss[Iw[34]] = Iw[1], ss[Iw[24]] = -Iw[2]), ss[Iw[11]] = Iw[1]; ss[Iw[11]] < ss[Iw[51]]; ss[Iw[11]]++)
            if (ss[Iw[6]] = ss[Iw[2]].indexOf(ss[-Iw[50]][ss[Iw[11]]]), ss[Iw[6]] !== -Iw[2])
              if (ss[Iw[24]] < Iw[1]) ss[Iw[24]] = ss[Iw[6]];
              else {
                Hw(ss[Iw[24]] += ss[Iw[6]] * Iw[32], ss[Iw[8]] |= ss[Iw[24]] << ss[Iw[34]], ss[Iw[34]] += (ss[Iw[24]] & Iw[35]) > Iw[36] ? Iw[37] : Iw[38]);
                do {
                  Hw(ss[-Iw[52]].push(ss[Iw[8]] & Iw[12]), ss[Iw[8]] >>= Iw[11], ss[Iw[34]] -= Iw[11])
                } while (ss[Iw[34]] > Iw[24]);
                ss[Iw[24]] = -Iw[2]
              } return ss[Iw[24]] > -Iw[2] && ss[-Iw[52]].push((ss[Iw[8]] | ss[Iw[24]] << ss[Iw[34]]) & Iw[12]), ew(ss[-Iw[52]])
        }(mw[ss[Iw[1]]]) : Cw[ss[Iw[1]]]
      }
      if ((arguments[ws(93)] > Iw[2] && arguments[Iw[2]] !== Iw[19] ? arguments[Iw[2]] : Iw[57]) && (0, Ns[Iw[31]])(ss)) return;
      const Gs = window[ws(Iw[30])];
      if (typeof Gs !== ws(95) + "on" || ss instanceof Gs || (0, Ws.E)(ss)) {
        function us(...ss) {
          for (Hw(ss[Iw[13]] = Iw[2], ss[-Iw[55]] = '$LPdAu);BCe[(yDjEvOw?W*SsVzoQa!F_G^>+H0|UI.6mcYTZtpJ`"X793#i{h<r%=&,KnRql1Mk85]4x2bNg@/:~f}', ss[Iw[53]] = "" + (ss[Iw[1]] || ""), ss[Iw[4]] = ss[Iw[53]].length, ss[Iw[10]] = [], ss[Iw[8]] = Iw[1], ss[Iw[9]] = Iw[1], ss[Iw[24]] = -Iw[2]), ss[Iw[54]] = Iw[1]; ss[Iw[54]] < ss[Iw[4]]; ss[Iw[54]]++)
            if (ss[Iw[45]] = ss[-Iw[55]].indexOf(ss[Iw[53]][ss[Iw[54]]]), ss[Iw[45]] !== -Iw[2])
              if (ss[Iw[24]] < Iw[1]) ss[Iw[24]] = ss[Iw[45]];
              else {
                Hw(ss[Iw[24]] += ss[Iw[45]] * Iw[32], ss[Iw[8]] |= ss[Iw[24]] << ss[Iw[9]], ss[Iw[9]] += (ss[Iw[24]] & Iw[35]) > Iw[36] ? Iw[37] : Iw[38]);
                do {
                  Hw(ss[Iw[10]].push(ss[Iw[8]] & Iw[12]), ss[Iw[8]] >>= Iw[11], ss[Iw[9]] -= Iw[11])
                } while (ss[Iw[9]] > Iw[24]);
                ss[Iw[24]] = -Iw[2]
              } return ss[Iw[24]] > -Iw[2] && ss[Iw[10]].push((ss[Iw[8]] | ss[Iw[24]] << ss[Iw[9]]) & Iw[12]), ew(ss[Iw[10]])
        }

        function ns(...ss) {
          return ss[Iw[13]] = Iw[2], typeof Cw[ss[Iw[1]]] === Iw[18] ? Cw[ss[Iw[1]]] = us(mw[ss[Iw[1]]]) : Cw[ss[Iw[1]]]
        }

        function cs(...ss) {
          ss[Iw[13]] = Iw[1]
        }
        if (ns(96) in Bw && cs(), ss[ns(97) + ns(98)] === Iw[57])(0, Ps[Iw[14]])("2 " + (0, xs[Iw[33]])(ss));
        else if (lw(ss) < 10) {
          function Es(...ss) {
            Hw(ss[Iw[13]] = Iw[1], ss[Iw[39]] = function(...ws) {
              return Hw(ws[Iw[13]] = Iw[15], ws[Iw[15]] = [], ws[Iw[14]] = ws[Iw[1]].length, ws[Iw[1]].sort(((ss, ws) => ss - ws)), ss[Iw[58]](ws[Iw[15]], [], Iw[1], ws[Iw[14]], ws[Iw[1]], ws[Iw[2]])), ws[Iw[15]]
            }, ss[Iw[58]] = function(...ws) {
              if (Hw(ws[Iw[13]] = Iw[9], ws[Iw[9]] = null), !(ws[Iw[8]] < Iw[1])) {
                if (ws[Iw[8]] === Iw[1]) return ws[Iw[1]].push(ws[Iw[2]]);
                for (ws[Iw[14]] = ws[Iw[15]]; ws[Iw[14]] < ws[Iw[4]] && !(ws[Iw[10]][ws[Iw[14]]] > ws[Iw[8]]); ws[Iw[14]]++) ws[Iw[14]] > ws[Iw[15]] && ws[Iw[10]][ws[Iw[14]]] === ws[Iw[10]][ws[Iw[14]] - Iw[2]] || Hw(ws[Iw[9]] = Array.from(ws[Iw[2]]), ws[Iw[9]].push(ws[Iw[10]][ws[Iw[14]]]), ss[Iw[58]](ws[Iw[1]], ws[Iw[9]], ws[Iw[14]] + Iw[2], ws[Iw[4]], ws[Iw[10]], ws[Iw[8]] - ws[Iw[10]][ws[Iw[14]]]))
              }
            }, console.log(ss[Iw[39]]))
          }
          ns(99) + "q" in Bw && Es(), (0, Ps[Iw[14]])("3 ")
        } else Mw()
      } else(0, Ps[Iw[14]])("5 ")
    }, Qs.j.subscribe("customBindingsChanged", (() => {
      hw()
    }));
    let Sw = !1,
      tw = !1;
    const Rw = () => Sw || tw && Hs.d.isInGame(),
      Ww = ss => {
        Rw() && ss.preventDefault()
      };
    Qs.j.subscribe("displaymodeFullscreenChange", (ss => {
      Vw()
    })), Qs.j.subscribe("pointerLockUpdate", (ss => {
      Sw = ss, Vw(), Lw()
    })), Qs.j.subscribe("freeCursorUpdate", (ss => {
      tw = ss, Vw(), Lw()
    }));
    const Vw = () => {
        window.removeEventListener("wheel", Ww), Ts.isIframed && !(0, Ks.m)() && (Sw || tw) && window.addEventListener("wheel", Ww, {
          passive: !1
        })
      },
      Lw = () => {
        window.removeEventListener("wheel", pw), (Sw || tw) && window.addEventListener("wheel", pw, {
          passive: !1
        })
      },
      pw = ss => {
        !0 === ss.ctrlKey && Rw() && ss.preventDefault()
      };

    function vw(ss) {
      Qs.j.bo("QTEMouseState", {
        isDown: ss
      })
    }

    function Yw(ss) {
      var ws, Gs, ns, cs, Es, Ks, bs, os;
      const Zs = (0, Is.i)();
      Zs.Kns = null !== (ws = function(ss, ws) {
        var Gs, us;
        if (!xw) return null;
        const ns = ss.bloxd;
        ow ??= ns.getMetaInfo("Board").rootId;
        const cs = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.nGs) && void 0 !== Gs ? Gs : null;
        if (!cs || ns.getMetaInfo(cs).rootId !== ow) return null;
        const Es = null !== (us = null === ws || void 0 === ws ? void 0 : ws.position) && void 0 !== us ? us : null;
        if (ns.playerCanChangePos(ss.FY, Es[0], Es[1], Es[2])) return null;
        const Ks = (ss, ws, Gs) => {
          const us = ns.blockDataOwner.getBlockData(ss, ws, Gs),
            cs = null === us || void 0 === us ? void 0 : us.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return hs.singleLineBoardActions.has(cs)
        };
        if (Ks(Es[0], Es[1], Es[2])) return null;
        let bs;
        ss.Dns && (bs = [...ss.Dns], ss.yws(bs, bs));
        const os = (bs ? ss.camera.uws : 0) + ns.getBlockReach(ss.FY);
        return ss.pickBlock(bs, ss.yns, os, ((ws, Gs, us, cs) => 0 !== ws && ("Board" !== ns.getMetaInfo(ws).rootName || ns.playerCanChangePos(ss.FY, Gs, us, cs) || Ks(Gs, us, cs))))
      }(Zs, Zs.Kns)) && void 0 !== ws ? ws : Zs.Kns;
      const Ps = null !== (Gs = null === (ns = Zs.Kns) || void 0 === ns ? void 0 : ns.position) && void 0 !== Gs ? Gs : null,
        xs = null !== (cs = Zs.yns) && void 0 !== cs ? cs : Zs.camera.Iws(),
        ks = Is.k.localPlayerPickActionHelper.getPickEntityResult(xs),
        Ms = null !== (Es = Zs.Kns) && void 0 !== Es && Es.nGs ? (0, Vs.e)(Zs.Kns.nGs) : "Air",
        ls = ss === qs.c.UpFirePrimary || ss === qs.c.UpFireSecondary,
        Cs = ls ? "onPlayerClickUp" : "onPlayerClick",
        ms = ls ? ss === qs.c.UpFireSecondary : ss === qs.c.DownFireSecondary,
        gs = !ls && (0, us.getWasDoubleClick)();
      Qs.j.bo("mouseState", {
        DE: ss,
        isDown: !ls
      }), (0, us.sendColyMessage)(Us.Qh, {
        DE: ss,
        yE: gs,
        ME: Ps,
        lE: ks
      }, !0), (0, Is.e)().client.triggerGameCallback(Cs, Zs.FY, ms, null !== (Ks = null === Ps || void 0 === Ps ? void 0 : Ps[0]) && void 0 !== Ks ? Ks : null, null !== (bs = null === Ps || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== bs ? bs : null, null !== (os = null === Ps || void 0 === Ps ? void 0 : Ps[2]) && void 0 !== os ? os : null, Ms, ks)
    }
    window.addEventListener("keydown", (ss => {
      ["ArrowUp", "ArrowDown"].includes(ss.key) && ss.preventDefault()
    })), document.addEventListener("keydown", (ss => {
      (0, Rs.c)(ss, (() => {
        const ss = (0, Is.i)();
        return (0, ts.H)(ss) || !1 !== ss.Um.canCustomiseChar
      }))
    }))
  },
  43135: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      f: () => Es
    });
    var us = Gs(42395);
    let ns = !1;

    function cs() {
      return ns
    }

    function Es(ss) {
      ns = ss, ss ? us.d.setMultiplierType("emoteWheel", 0) : us.d.removeMultiplier("emoteWheel")
    }
  },
  43150: (ss, ws, Gs) => {
    function us(ss) {
      return Boolean(ss.Um.useInventory && ss.Um.useFullInventory && ss.JF.Qcs(ss.FY))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  43062: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      f: () => ns
    });
    var us = Gs(40331);

    function ns(ss, ws) {
      return {
        replayedClipName: ss,
        replayedClipAgeSeconds: ws
      }
    }

    function cs(ss, ws, Gs, ns, cs) {
      const Es = function(ss) {
          if ("object" !== typeof ss || null === ss) return null;
          const {
            replayedClipName: ws,
            replayedClipAgeSeconds: Gs
          } = ss;
          return "string" === typeof ws && "number" === typeof Gs ? {
            XG: ws,
            AG: Gs
          } : null
        }(Gs),
        Ks = null === Es ? Gs : null,
        {
          XG: bs = null,
          AG: os = 0
        } = null !== Es && void 0 !== Es ? Es : {};
      ss.animateEntity(ws, us.g.Custom, Ks, ns, cs, bs, os)
    }
  },
  43142: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs
    });
    var us = Gs(42346),
      ns = Gs(418),
      cs = Gs(2998);

    function Es() {
      var ss, ws, Gs, us;
      const Es = (0, cs.i)(),
        Ks = null !== (ss = null === (ws = Es.JF.xcs(Es.FY)) || void 0 === ws ? void 0 : ws.selectedItem) && void 0 !== ss ? ss : null,
        bs = Ks ? (0, cs.e)().getItemStat(Es.FY, Ks.name, "attackCooldownMs") : null,
        os = (0, ns.yd)(bs, null === Ks || void 0 === Ks || null === (Gs = Ks.attributes.customAttributes) || void 0 === Gs || null === (us = Gs.enchantments) || void 0 === us ? void 0 : us["Attack Speed"]);
      return Math.max(56, Math.ceil((os + 30) / 3))
    }
    class Ks {
      constructor(ss, ws) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ss], this.dueMs = ss, this.intervalMs = ws
      }
      spacedBy(ss, ws) {
        if (ss === this.intervalMs) return this;
        const Gs = this.tries[this.tries.length - 1],
          us = new Ks(Gs, ss);
        return us.dueMs = Math.max(Gs, ws - ss), us
      }
      nextDueMs() {
        const ss = this.tries[this.tries.length - 1];
        return Math.max(ss + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ss, ws) {
        this.tries.push(ss), this.tries.length > 3 && this.tries.shift(), this.dueMs = ws
      }
    }
    var bs = Gs(43135),
      os = Gs(1490);
    class Zs {
      constructor() {
        this.timer = null, this.tries = new Ks(0, 0), this.check = () => {
          const ss = Date.now(),
            ws = this.tries.spacedBy(Es(), ss),
            Gs = ws.nextDueMs();
          if (ss < Gs) this.schedule();
          else {
            if (ws.noteTry(ss, Gs), this.tries = ws, (0, os.y)() && !(0, bs.c)()) {
              var ns, Ks;
              (0, us.d)();
              const ss = (0, cs.i)();
              null === (ns = ss.JF.Vcs(ss.FY)) || void 0 === ns || null === (Ks = ns.Sy) || void 0 === Ks || Ks.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ss;
        null === (ss = Zs.running) || void 0 === ss || ss.stop(), Zs.running = this, this.tries = new Ks(Date.now(), Es()), this.schedule()
      }
      static stopRunning() {
        var ss;
        null === (ss = Zs.running) || void 0 === ss || ss.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Zs.running === this && (Zs.running = null)
      }
      schedule() {
        const ss = Date.now(),
          ws = this.tries.spacedBy(Es(), ss).nextDueMs() - ss;
        this.timer = setTimeout(this.check, Math.min(ws, 100))
      }
    }
    Zs.running = null
  },
  43065: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => qs,
      e: () => Zs,
      g: () => xs,
      i: () => Ps,
      l: () => ks,
      p: () => Us
    });
    var us = Gs(43068),
      ns = Gs(41161),
      cs = Gs(2979),
      Es = Gs(2314),
      Ks = Gs(25),
      bs = Gs(2998);
    const os = new us.b;

    function Zs() {
      return os
    }

    function Us() {
      os.clear()
    }

    function Ps() {
      for (const ss of os.ids()) {
        const ws = os.getName(ss);
        void 0 !== ws && Es.b.delete(ws)
      }
      Us(), Ks.j.bo("playerRosterChanged", os.ids())
    }

    function xs(ss, ws) {
      var Gs, us;
      if (os.has(ss)) return os.getSetting(ss, ws);
      const ns = (0, bs.i)();
      return null === (Gs = ns.Kk[ns.FY]) || void 0 === Gs || null === (us = Gs[ss]) || void 0 === us ? void 0 : us[ws]
    }

    function qs(ss) {
      const {
        added: ws,
        removed: Gs,
        settingChanges: us
      } = os.apply(ss);
      for (const {
          playerId: ns,
          name: cs
        }
        of Gs) void 0 === cs || Qs(ns) || Es.b.delete(cs);
      for (const {
          playerId: cs,
          settings: Es
        }
        of us)
        if (Qs(cs)) ks(cs, Es);
        else
          for (const ss in Es)(0, ns.n)(cs, ss, Es[ss]);
      (ws.length > 0 || Gs.length > 0) && Ks.j.bo("playerRosterChanged", os.ids())
    }

    function ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.getSettings(ss);
      if (ws) {
        (0, ns.h)(ss);
        for (const Gs in ws)(0, ns.d)(ss, Gs, ws[Gs])
      }
    }

    function Qs(ss) {
      return ss === (0, bs.i)().mY || (0, bs.e)().client.hasEntity(ss)
    }(0, cs.onGameReset)(Us)
  },
  42062: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => zs,
      h: () => rs,
      i: () => ys,
      m: () => Fs,
      n: () => Os
    });
    var us = Gs(41090),
      ns = Gs(42067),
      cs = Gs(431),
      Es = Gs.n(cs),
      Ks = Gs(5731);
    const bs = new us.AP,
      os = new us.AP,
      Zs = new us.AP,
      Us = new us.AP,
      Ps = new us.AP,
      xs = [0, 0, 0],
      qs = {
        x: 0,
        y: 0
      },
      ks = new us.AP(1, 0, 0),
      Qs = new us.AP(0, 1, 0),
      Ms = us.Matrix.Identity(),
      ls = new us.Matrix,
      Cs = new us.Matrix,
      ms = new us.AP,
      gs = new ns.d(0, 0, 0, 0);

    function rs(ss, ws) {
      var Gs, ns;
      const cs = Ds(ss, ws);
      if (cs) {
        const ss = cs.x,
          ws = cs.y,
          Gs = ss - 50,
          us = ws - 50;
        return Math.abs(Gs) <= Ks.e && Math.abs(us) <= (0, Ks.l)() ? {
          x: ss,
          y: ws
        } : es(Gs, us)
      }
      Zs.Hus(ws[0], ws[1], ws[2]),
        function(ss) {
          const ws = ss.Vo.IEs(),
            Gs = ws ? us.Matrix.FromArrayToRef(ws.worldMatrix, 0, Cs) : ss.Vo.RY().activeCamera.getWorldMatrix();
          us.AP.TransformNormalToRef(ks, Gs, Us), Us.normalize(), us.AP.TransformNormalToRef(Qs, Gs, Ps), Ps.normalize()
        }(ss);
      const Es = us.AP.Dot(Zs, Us);
      let bs = -us.AP.Dot(Zs, Ps);
      Math.abs(Es) < .001 && Math.abs(bs) < .001 && (bs = -1);
      const os = null !== (Gs = null === (ns = ss.Vo.IEs()) || void 0 === ns ? void 0 : ns.projectionMatrix) && void 0 !== Gs ? Gs : ss.Vo.RY().activeCamera.getProjectionMatrix().m;
      return es(Es * os[0], bs * os[5])
    }

    function Ds(ss, ws) {
      const Gs = ss.Vo.RY(),
        ns = Gs.NP(),
        cs = ns.getRenderWidth(),
        Es = ns.getRenderHeight();
      gs.width = cs, gs.height = Es;
      const Ks = ss.Vo.IEs(),
        Zs = Ks ? ms.Hus(Ks.eye[0], Ks.eye[1], Ks.eye[2]) : ss.Vo.camera.globalPosition;
      bs.Hus(Zs.x + 10 * ws[0], Zs.y + 10 * ws[1], Zs.z + 10 * ws[2]);
      const Us = Ks ? us.Matrix.FromArrayToRef(Ks.viewProjectionMatrix, 0, ls) : Gs.getTransformMatrix();
      return us.AP.ProjectToRef(bs, Ms, Us, gs, os), os.z < 0 || os.z > 1 ? null : (qs.x = os.x / cs * 100, qs.y = os.y / Es * 100, qs)
    }

    function ys(ss, ws) {
      return rs(ss, Is(ss, ws))
    }

    function Fs(ss, ws) {
      const Gs = Ds(ss, Is(ss, ws));
      return Gs && {
        x: Gs.x,
        y: Gs.y
      }
    }

    function zs(ss) {
      var ws, Gs;
      return 1 / (null !== (ws = null === (Gs = ss.Vo.IEs()) || void 0 === Gs ? void 0 : Gs.projectionMatrix[0]) && void 0 !== ws ? ws : ss.Vo.RY().activeCamera.getProjectionMatrix().m[0])
    }

    function Os(ss, ws, Gs) {
      const us = ss.Vo.IEs(),
        ns = us ? us.worldMatrix : ss.Vo.RY().activeCamera.getWorldMatrix().m,
        cs = ss.KU;
      for (let Es = 0; Es < 3; Es++) ws[Es] = ns[12 + Es] + cs[Es], Gs[Es] = ns[8 + Es];
      Es().normalize(Gs, Gs)
    }

    function Is(ss, ws) {
      const Gs = ss.KU,
        us = ss.Vo.IEs(),
        ns = us ? ms.Hus(us.eye[0], us.eye[1], us.eye[2]) : ss.Vo.camera.globalPosition;
      return xs[0] = ws[0] - Gs[0] - ns.x, xs[1] = ws[1] - Gs[1] - ns.y, xs[2] = ws[2] - Gs[2] - ns.z, Es().normalize(xs, xs), xs
    }

    function es(ss, ws) {
      return (0, Ks.i)(ss, ws, Ks.e, (0, Ks.l)())
    }
  },
  43041: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps
    });
    var us = Gs(838),
      ns = Gs(431),
      cs = Gs.n(ns),
      Es = Gs(40176),
      Ks = Gs(40179),
      bs = Gs(2998);
    const os = us.i.ek * us.i.playerEyeToHeightRatio,
      Zs = 250,
      Us = 1.1,
      Ps = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ss, ws) {
          this.entities.set(ss, ws)
        }
        update(ss, ws) {
          const Gs = this.entities.get(ss);
          this.entities.set(ss, ws);
          const us = this.playing.get(ss);
          us && (Gs && Gs.soundName === ws.soundName ? (us.sound.setRelativeVolume(ws.volume), us.sound.rate(ws.rate), us.sound.setPannerAttr({
            refDistance: ws.refDistance
          })) : this.stopEntity(ss))
        }
        remove(ss) {
          this.stopEntity(ss), this.entities.delete(ss)
        }
        vo(ss) {
          this.msSinceLastScan += ss, this.msSinceLastScan < Zs || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ss) {
          const ws = this.playing.get(ss);
          ws && (ws.sound.stop(), this.playing.delete(ss))
        }
        startEntity(ss, ws, Gs) {
          const us = (0, Ks.f)(ws.soundName);
          if (!us) return console.error(`AudioEntityManager: no sound found for "${ws.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
          const ns = Es.c.play(us, ws.volume, Gs, ws.maxHearDist, ws.refDistance, !0);
          ns.rate(ws.rate), this.playing.set(ss, {
            sound: ns,
            lastPos: cs().clone(Gs)
          })
        }
        scan() {
          const ss = (0, bs.i)();
          if (!ss) return;
          const ws = ss.JF.zC(ss.FY);
          if (ws)
            for (const [Gs, us] of this.entities) {
              if (!ss.JF.gns(Gs, "position")) continue;
              const ns = ss.JF.zC(Gs),
                Es = cs().sqrDist(ws, ns),
                Ks = this.playing.get(Gs);
              if (Ks) {
                const ss = us.maxHearDist * Us;
                Es > ss * ss ? this.stopEntity(Gs) : cs().equals(ns, Ks.lastPos) || (Ks.sound.setPosition([ns[0], ns[1] + os, ns[2]]), cs().copy(Ks.lastPos, ns))
              } else Es <= us.maxHearDist * us.maxHearDist && this.startEntity(Gs, us, ns)
            }
        }
      }
  },
  39975: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs
    });
    var us = Gs(11514),
      ns = Gs(8727),
      cs = Gs(39982);
    const Es = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Ks = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function bs(ss, ws) {
      if (ss instanceof ns.f) return {
        at: Es[ws],
        code: 0
      };
      const Gs = (0, us.i)(ss),
        bs = "number" === typeof Gs ? Gs : 0;
      return null !== (0, cs.d)(bs).name ? {
        at: "refused",
        code: bs
      } : {
        at: Ks[ws],
        code: bs
      }
    }
  },
  11514: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => bs,
      i: () => Es,
      k: () => Zs,
      m: () => Us,
      q: () => xs,
      u: () => Ps
    });
    var us = Gs(838),
      ns = Gs(6450);

    function cs(ss) {
      return Es(ss) === us.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Es(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Ks = new Set([us.e.failedConnectionArgs.code, us.e.failedConnectionArgs2.code, us.e.failedConnectionArgs4.code, us.e.failedConnectionArgs5.code]);

    function bs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Ks.has(ss.code)
    }
    let os = 0;

    function Zs() {
      return os++, 1 === os ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Us(ss) {
      var ws;
      return null !== (ws = Object.keys(ns.b).find((ws => ns.b[ws] === ss))) && void 0 !== ws ? ws : null
    }

    function Ps(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const xs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  43080: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs
    });
    var us = Gs(394),
      ns = Gs(119),
      cs = Gs(22),
      Es = Gs(1583),
      Ks = Gs(1593),
      bs = Gs(1817),
      os = Gs(40365);

    function Zs(ss) {
      let {
        Xs: ws,
        ds: Gs
      } = ss;
      const Zs = null !== ws && void 0 !== ws ? ws : (0, Ks.b)().gameNameWithVariation;
      (0, us.B)(Zs) && ((0, os.j)(), (0, Es.Z)((() => {
        console.log("Received matchmaking order from game server to game", ws), (0, cs.p)("inGameReplay"), (0, bs.navigatePreserveSearch)((0, ns.b)(Zs, null !== Gs && void 0 !== Gs ? Gs : void 0))
      }), "video_start"))
    }
  },
  43073: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => bs,
      k: () => os,
      n: () => Us
    });
    var us = Gs(2309),
      ns = Gs(25),
      cs = Gs(1618),
      Es = Gs(1449);
    const Ks = new Map;

    function bs(ss, ws) {
      ns.j.bo("newUiRequest", {
        id: ss,
        clientParameters: ws
      }, !0)
    }

    function os(ss) {
      ns.j.bo("removeUiRequest", ss, !0);
      const ws = Ks.get(ss);
      ws && (ws.tearDownNotification(), Ks.delete(ss))
    }

    function Zs() {
      ns.j.bo("clearUiRequests");
      for (const ss of Ks.values()) ss.tearDownNotification();
      Ks.clear()
    }

    function Us(ss, ws, Gs, ns) {
      const bs = "string" === typeof ws ? {
          translationKey: ws
        } : ws,
        os = cs.NotificationProvider.showPromptPopup({
          title: bs.translationKey,
          textOpts: {
            title: (0, Es.k)(bs.params, us.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Gs,
          unlockPointerKey: "uiRequestPopup"
        });
      Ks.set(ss, os), os.getResult().then((ws => {
        Ks.delete(ss), "notificationTornDown" !== ws && ns(ws)
      }))
    }
  },
  39982: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      d: () => os,
      h: () => Ks,
      l: () => cs
    });
    var us = Gs(838),
      ns = Gs(3084);

    function cs(ss) {
      const ws = ss.endsWith(us.n);
      return {
        text: (ws ? ss.slice(0, -us.n.length) : ss) || null,
        dropsCache: ws
      }
    }
    const Es = "Either your internet isn't working or this is a bug.";

    function Ks(ss, ws) {
      const Gs = os(ss);
      return null !== Gs.name && "" === us.e[Gs.name].text && null !== ws ? ws : Gs.reason
    }
    const bs = "You were removed from the game.";

    function os(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const cs = null !== (ws = Object.keys(us.e).find((ws => us.e[ws].code === ss))) && void 0 !== ws ? ws : null;
      if (null === cs) return {
        code: ss,
        name: cs,
        reason: null !== Gs && void 0 !== Gs ? Gs : `${Es}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ks,
        canReconnect: os = !1
      } = us.e[cs], Zs = ss === us.e.outdatedVersion.code || ss === us.e.loadRecaptchaError.code;
      return {
        code: ss,
        name: cs,
        reason: "" !== Ks ? Ks : null !== Gs && void 0 !== Gs ? Gs : ss === us.e.gameOrPluginKick.code ? bs : `Code: ${ss}`,
        canReconnect: os,
        automaticallyReconnect: (0, ns.m)(ss),
        requiresRefresh: Zs
      }
    }
  },
  43068: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ws = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const us of ss.dc) {
          let ss = this.members.get(us.sE);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(us.sE, ss), ws.added.push(us.sE)), null !== us.wE && (ss.name = us.wE), null !== us.GE || us.uE.length > 0) {
            const Gs = null === us.GE ? {} : JSON.parse(us.GE);
            Object.assign(ss.settings, Gs);
            for (const ws of us.uE) delete ss.settings[ws], Gs[ws] = void 0;
            ws.settingChanges.push({
              playerId: us.sE,
              settings: Gs
            })
          }
        }
        for (const us of ss.nE) {
          const ss = this.members.get(us);
          var Gs;
          if (ss) this.members.delete(us), ws.removed.push({
            playerId: us,
            name: null !== (Gs = ss.name) && void 0 !== Gs ? Gs : void 0
          })
        }
        return ws
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : void 0
      }
      getSettings(ss) {
        var ws;
        return null === (ws = this.members.get(ss)) || void 0 === ws ? void 0 : ws.settings
      }
      getSetting(ss, ws) {
        var Gs;
        return null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.settings[ws]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  43094: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      f: () => ns
    });
    const us = ["description", "label"];

    function ns(ss) {
      const ws = ss.type;
      return {
        type: ws,
        params: ss[ws]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);