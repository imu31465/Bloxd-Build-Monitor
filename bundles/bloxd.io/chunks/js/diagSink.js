export const id = 37;
export const ids = [37];
export const modules = {
  37994: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      DUMP_GAP_MS: () => FJ,
      DiagSink: () => RJ,
      ITEM_GAP_MS: () => sJ,
      ITEM_METADATA_BYTES: () => xJ,
      MAX_LINE_CHARS: () => WJ,
      MAX_MESSAGE_BYTES: () => nJ
    });
    const eJ = "bloxdDiagSinkDays",
      sJ = 4e4,
      nJ = 2048,
      WJ = 400,
      PJ = 262144,
      xJ = 1500,
      FJ = 6e5,
      iJ = new TextEncoder;

    function hJ(JJ) {
      return iJ.encode(JJ).length
    }

    function SJ(JJ) {
      return xJ + hJ(JJ)
    }
    class RJ {
      constructor(JJ, ZJ) {
        this.claim = JJ, this.deps = ZJ, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ZJ.now()
      }
      start() {
        setInterval((() => {
          this.rh()
        }), sJ), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(JJ) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(JJ) {
          const ZJ = JJ.replace(/\n/g, " | ");
          if (ZJ.length <= WJ) return ZJ;
          let cJ = WJ - 3;
          const eJ = ZJ.charCodeAt(cJ - 1);
          return eJ >= 55296 && eJ <= 56319 && cJ--, `${ZJ.slice(0,cJ)}...`
        }(JJ)) : this.dropped = !0)
      }
      rh() {
        this.deps.now() - this.lastDumpMs >= FJ && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < sJ - 1e3) return;
        const JJ = this.readDay(),
          ZJ = [];
        let cJ = 0,
          eJ = null;
        for (const sJ of this.queue) {
          const WJ = hJ(sJ) + (ZJ.length > 0 ? 1 : 0);
          if (cJ + WJ > nJ) break;
          const FJ = xJ + cJ + WJ;
          if (this.pageBytes + FJ > PJ) {
            eJ = "page";
            break
          }
          if (!this.dayFits(JJ, ZJ.length + 1, FJ)) {
            eJ = "day";
            break
          }
          ZJ.push(sJ), cJ += WJ
        }
        null === eJ && this.dropped && ZJ.length === this.queue.length && (eJ = "page"), this.queue.splice(0, ZJ.length), ZJ.length > 0 && !this.sendCharged(JJ, ZJ.join("\n"), ZJ.length, "lines") || null !== eJ && this.stopAt(eJ, JJ)
      }
      queueDumps() {
        for (const [JJ, ZJ] of this.deps.dumps()) {
          const cJ = ZJ.split("\n").slice(0, 20),
            eJ = cJ.join("\n");
          if (this.sentDumps.get(JJ) !== eJ) {
            this.sentDumps.set(JJ, eJ);
            for (const ZJ of cJ) this.add(`[dump:${JJ}] ${ZJ}`)
          }
        }
      }
      stopAt(JJ, ZJ) {
        this.stopped = !0, this.queue.length = 0;
        const cJ = "page" === JJ ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === JJ) {
          if (ZJ.capSent) return;
          ZJ.capSent = !0
        } else if (!this.dayFits(ZJ, 1, SJ(cJ))) return;
        this.sendCharged(ZJ, cJ, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(JJ, ZJ, cJ) {
        return JJ.lines + ZJ <= this.claim.perClientLines && JJ.bytes + cJ <= this.dayBytes()
      }
      readDays() {
        var JJ;
        return null !== (JJ = this.deps.storage.getItem(eJ)) && void 0 !== JJ ? JJ : {}
      }
      readDay() {
        const JJ = new Date(this.deps.now()).toISOString().slice(0, 10),
          ZJ = this.readDays()[this.claim.claimId];
        return (null === ZJ || void 0 === ZJ ? void 0 : ZJ.day) === JJ ? ZJ : {
          day: JJ,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(JJ) {
        const ZJ = Object.fromEntries(Object.entries(this.readDays()).filter((ZJ => {
          let [, cJ] = ZJ;
          return cJ.day === JJ.day
        })));
        return ZJ[this.claim.claimId] = JJ, this.deps.storage.setItem(eJ, ZJ)
      }
      sendCharged(JJ, ZJ, cJ, eJ) {
        const sJ = SJ(ZJ);
        return JJ.lines += cJ, JJ.bytes += sJ, this.writeDay(JJ) ? (this.pageLines += cJ, this.pageBytes += sJ, this.lastSentMs = this.deps.now(), this.deps.send(ZJ, {
          diag_kind: eJ
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);