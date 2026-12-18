export const id = 88;
export const ids = [88];
export const modules = {
  42333: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      e: () => Re
    });
    var Me = Ne(755),
      qe = Ne(37),
      ye = Ne(12995);
    const Ye = "replayFileKeptForReload",
      te = "replayFileKeptForReloadAt",
      le = "replayFileKeptForReloadTab",
      se = 3e5,
      Qe = 5e3;
    async function xe(ee, Pe) {
      const Ne = Date.now(),
        ye = {
          at: Ne,
          bytes: ee,
          source: Pe
        },
        se = await Promise.race([(async () => await qe.i.setItem(te, Ne) && qe.i.setItem(Ye, ye))(), (0, Me.E)(Qe).then((() => !1))]);
      se || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const xe = {
        at: Ne,
        Ax: se
      };
      qe.n.setItem(le, xe)
    }
    async function Re() {
      var ee;
      const Pe = qe.n.getItem(le);
      null !== Pe && qe.n.removeItem(le);
      const Ne = Date.now(),
        Me = await qe.i.getItem(te),
        Qe = null !== Pe && Ne - Pe.at <= se,
        xe = null !== Pe && Me === Pe.at;
      let Re = null;
      if (null !== Me && (xe || ("number" !== typeof Me || Ne - Me > se)) && (Re = Qe && xe && Pe.Ax ? await qe.i.getItem(Ye) : null, await Promise.all([qe.i.removeItem(te), qe.i.removeItem(Ye)])), !Qe) return null;
      if ((null === (ee = Re) || void 0 === ee ? void 0 : ee.at) !== Pe.at) throw new Error(ye.e.replayNotKept.text);
      return {
        bytes: Re.bytes,
        source: Re.source
      }
    }
  },
  42326: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      h: () => ye,
      k: () => qe
    });
    const Me = [9];

    function qe(ee) {
      return Me.includes(ee)
    }

    function ye(ee) {
      return null !== ee && ee >= 3 && ee < Me[0]
    }
  },
  65722: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      HOLD_TIMEOUT_MS: () => se,
      ReplayViewer: () => xe
    });
    var Me = Ne(12995),
      qe = Ne(42333),
      ye = Ne(42326),
      Ye = Ne(7286),
      te = Ne(7847),
      le = Ne(54975);
    const se = 1e4,
      Qe = new Set(["fR"]);
    class xe {
      constructor(ee) {
        var Pe;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Pe = ee.now) && void 0 !== Pe ? Pe : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== te.qd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Me.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Pe) {
        var Ne, ye, Ye, le;
        const {
          client: se
        } = this.deps;
        if (!this.playback) {
          if (!se.setPlayback(!0)) throw new Error(Me.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Qe = this.epoch;
        let xe;
        try {
          var Re;
          xe = await se.open(ee, (() => (0, qe.b)(ee, Pe)), null !== (Re = Pe.followEntityId) && void 0 !== Re ? Re : null)
        } finally {
          this.loadingOpens--
        }
        if (Qe !== this.epoch && "reloading" !== xe) throw new Error(Me.e.coreStopped.text);
        if ("opening" !== xe) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case te.id.ModuleTrap:
                return Me.e.coreStopped;
              case te.id.ModuleLoad:
                return Me.e.viewerLoadFailed;
              case te.id.TooLarge:
                return Me.e.cantOpen
            }
          }(xe);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(Me.e.saveClosed.text)), this.fileName = null !== (Ne = null !== (ye = Pe.fileName) && void 0 !== ye ? ye : null === (Ye = Pe.fileHandle) || void 0 === Ye ? void 0 : Ye.name) && void 0 !== Ne ? Ne : null, this.fileHandle = null !== (le = Pe.fileHandle) && void 0 !== le ? le : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Pe) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Pe
          }
        }))
      }
      play() {
        this.holds.has("fR") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("fR")
      }
      seek(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this.lastView;
        null !== Ne && (Pe || ee < Ne.tR) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Pe)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== te.qd.None && this.setCameraMode(le.e[(le.e.indexOf(ee.cameraMode) + 1) % le.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Pe) {
        this.edited(this.deps.client.moveKeyframe(ee, Pe))
      }
      deleteKeyframes(ee, Pe) {
        this.edited(this.deps.client.deleteKeyframes(ee, Pe))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Pe) {
        return !(Pe <= ee) && (null !== this.pendingSave ? (this.deps.notify(Me.e.saveBusy), !1) : !!this.deps.client.crop(ee, Pe) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Me.e.saveBusy.text)) : new Promise(((ee, Pe) => {
          const Ne = {
            resolve: ee,
            reject: Pe
          };
          this.pendingSave = Ne, this.editsAtSave = this.edits, this.deps.client.save((0, le.h)()).then((ee => {
            this.pendingSave === Ne && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === Ne && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
          }))
        }))
      }
      saveStarted(ee) {
        switch (ee) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(ee, Pe) {
        var Ne, Me;
        this.fileHandle = ee, this.fileName = null !== (Ne = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== Me ? Me : Pe) && void 0 !== Ne ? Ne : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Me.e.coreStopped.text)), this.rejectSave(new Error(Me.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Pe, Ne;
        const Me = this.deps.client.view(),
          qe = Me !== this.lastView;
        this.lastView = Me, this.opening && null !== Me && Me.state !== te.qd.None && Me.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ye.e)()), this.cropAsked ? (this.cropAsked = !1, null !== Me && Me.state === te.qd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Me && Me.state !== te.qd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ye = 0 === this.settleFrames && 0 === (null !== (ee = null === (Pe = (Ne = this.deps).meshPending) || void 0 === Pe ? void 0 : Pe.call(Ne)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ye && this.release("opening"), this.holds.has("seek") && ye && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ye && this.release("crop");
        const le = this.now();
        for (const [Ye, te] of this.holds) !Qe.has(Ye) && le - te >= se && this.release(Ye);
        this.saveRefused && !this.cropping && this.saveFailed(!1), qe && this.deps.onChange()
      }
      cropped() {
        (0, Ye.e)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case te.id.TooLarge:
            break;
          case te.id.Open:
          case te.id.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Pe = (0, ye.h)(ee.version) ? Me.e.replayTooOld : Me.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Pe), this.settleOpen(new Error(Pe.text));
            break
          }
          case te.id.Crop:
            if (ee.code === te.fd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Me.e.cropFailed);
            break;
          case te.id.ModuleTrap:
          case te.id.ModuleLoad:
          case te.id.Port:
            this.moduleEnded(ee.reason === te.id.ModuleTrap ? Me.e.coreStopped : Me.e.cantOpen);
            break;
          case te.id.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ee.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ee) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ee), this.settleOpen(new Error(ee.text))
      }
      saveDone(ee) {
        const Pe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pe || void 0 === Pe || Pe.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? Me.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Me.e.cropBusy.text)) : this.deps.notify(Me.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Pe = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Pe || void 0 === Pe || Pe.resolve() : null === Pe || void 0 === Pe || Pe.reject(ee)
      }
      rejectSave(ee) {
        const Pe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Pe || void 0 === Pe || Pe.reject(ee)
      }
      hold(ee) {
        const Pe = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Pe && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);