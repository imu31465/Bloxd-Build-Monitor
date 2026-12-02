export const id = 39;
export const ids = [39];
export const modules = {
  39315: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      DUMP_GAP_MS: () => jV,
      DiagSink: () => kV,
      ITEM_GAP_MS: () => pV,
      ITEM_METADATA_BYTES: () => gV,
      MAX_LINE_CHARS: () => IV,
      MAX_MESSAGE_BYTES: () => fV
    });
    const tV = "bloxdDiagSinkDays",
      pV = 4e4,
      fV = 2048,
      IV = 400,
      SV = 262144,
      gV = 1500,
      jV = 6e5,
      ZV = new TextEncoder;

    function cV(VV) {
      return ZV.encode(VV).length
    }

    function bV(VV) {
      return gV + cV(VV)
    }
    class kV {
      constructor(VV, XV) {
        this.claim = VV, this.deps = XV, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = XV.now()
      }
      start() {
        setInterval((() => {
          this.rc()
        }), pV), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(VV) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(VV) {
          const XV = VV.replace(/\n/g, " | ");
          if (XV.length <= IV) return XV;
          let PV = IV - 3;
          const tV = XV.charCodeAt(PV - 1);
          return tV >= 55296 && tV <= 56319 && PV--, `${XV.slice(0,PV)}...`
        }(VV)) : this.dropped = !0)
      }
      rc() {
        this.deps.now() - this.lastDumpMs >= jV && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < pV - 1e3) return;
        const VV = this.readDay(),
          XV = [];
        let PV = 0,
          tV = null;
        for (const pV of this.queue) {
          const IV = cV(pV) + (XV.length > 0 ? 1 : 0);
          if (PV + IV > fV) break;
          const jV = gV + PV + IV;
          if (this.pageBytes + jV > SV) {
            tV = "page";
            break
          }
          if (!this.dayFits(VV, XV.length + 1, jV)) {
            tV = "day";
            break
          }
          XV.push(pV), PV += IV
        }
        null === tV && this.dropped && XV.length === this.queue.length && (tV = "page"), this.queue.splice(0, XV.length), XV.length > 0 && !this.sendCharged(VV, XV.join("\n"), XV.length, "lines") || null !== tV && this.stopAt(tV, VV)
      }
      queueDumps() {
        for (const [VV, XV] of this.deps.dumps()) {
          const PV = XV.split("\n").slice(0, 20),
            tV = PV.join("\n");
          if (this.sentDumps.get(VV) !== tV) {
            this.sentDumps.set(VV, tV);
            for (const XV of PV) this.add(`[dump:${VV}] ${XV}`)
          }
        }
      }
      stopAt(VV, XV) {
        this.stopped = !0, this.queue.length = 0;
        const PV = "page" === VV ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === VV) {
          if (XV.capSent) return;
          XV.capSent = !0
        } else if (!this.dayFits(XV, 1, bV(PV))) return;
        this.sendCharged(XV, PV, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(VV, XV, PV) {
        return VV.lines + XV <= this.claim.perClientLines && VV.bytes + PV <= this.dayBytes()
      }
      readDays() {
        var VV;
        return null !== (VV = this.deps.storage.getItem(tV)) && void 0 !== VV ? VV : {}
      }
      readDay() {
        const VV = new Date(this.deps.now()).toISOString().slice(0, 10),
          XV = this.readDays()[this.claim.claimId];
        return (null === XV || void 0 === XV ? void 0 : XV.day) === VV ? XV : {
          day: VV,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(VV) {
        const XV = Object.fromEntries(Object.entries(this.readDays()).filter((XV => {
          let [, PV] = XV;
          return PV.day === VV.day
        })));
        return XV[this.claim.claimId] = VV, this.deps.storage.setItem(tV, XV)
      }
      sendCharged(VV, XV, PV, tV) {
        const pV = bV(XV);
        return VV.lines += PV, VV.bytes += pV, this.writeDay(VV) ? (this.pageLines += PV, this.pageBytes += pV, this.lastSentMs = this.deps.now(), this.deps.send(XV, {
          diag_kind: tV
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);