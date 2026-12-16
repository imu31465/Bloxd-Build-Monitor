export const id = 41;
export const ids = [41];
export const modules = {
  42124: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      DUMP_GAP_MS: () => MI,
      DiagSink: () => eI,
      ITEM_GAP_MS: () => rI,
      ITEM_METADATA_BYTES: () => wI,
      MAX_LINE_CHARS: () => EI,
      MAX_MESSAGE_BYTES: () => mI
    });
    const pI = "bloxdDiagSinkDays",
      rI = 4e4,
      mI = 2048,
      EI = 400,
      gI = 262144,
      wI = 1500,
      MI = 6e5,
      uI = new TextEncoder;

    function xI(II) {
      return uI.encode(II).length
    }

    function kI(II) {
      return wI + xI(II)
    }
    class eI {
      constructor(II, JI) {
        this.claim = II, this.deps = JI, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = JI.now()
      }
      start() {
        setInterval((() => {
          this.Tx()
        }), rI), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(II) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(II) {
          const JI = II.replace(/\n/g, " | ");
          if (JI.length <= EI) return JI;
          let iI = EI - 3;
          const pI = JI.charCodeAt(iI - 1);
          return pI >= 55296 && pI <= 56319 && iI--, `${JI.slice(0,iI)}...`
        }(II)) : this.dropped = !0)
      }
      Tx() {
        this.deps.now() - this.lastDumpMs >= MI && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < rI - 1e3) return;
        const II = this.readDay(),
          JI = [];
        let iI = 0,
          pI = null;
        for (const rI of this.queue) {
          const EI = xI(rI) + (JI.length > 0 ? 1 : 0);
          if (iI + EI > mI) break;
          const MI = wI + iI + EI;
          if (this.pageBytes + MI > gI) {
            pI = "page";
            break
          }
          if (!this.dayFits(II, JI.length + 1, MI)) {
            pI = "day";
            break
          }
          JI.push(rI), iI += EI
        }
        null === pI && this.dropped && JI.length === this.queue.length && (pI = "page"), this.queue.splice(0, JI.length), JI.length > 0 && !this.sendCharged(II, JI.join("\n"), JI.length, "lines") || null !== pI && this.stopAt(pI, II)
      }
      queueDumps() {
        for (const [II, JI] of this.deps.dumps()) {
          const iI = JI.split("\n").slice(0, 20),
            pI = iI.join("\n");
          if (this.sentDumps.get(II) !== pI) {
            this.sentDumps.set(II, pI);
            for (const JI of iI) this.add(`[dump:${II}] ${JI}`)
          }
        }
      }
      stopAt(II, JI) {
        this.stopped = !0, this.queue.length = 0;
        const iI = "page" === II ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === II) {
          if (JI.capSent) return;
          JI.capSent = !0
        } else if (!this.dayFits(JI, 1, kI(iI))) return;
        this.sendCharged(JI, iI, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(II, JI, iI) {
        return II.lines + JI <= this.claim.perClientLines && II.bytes + iI <= this.dayBytes()
      }
      readDays() {
        var II;
        return null !== (II = this.deps.storage.getItem(pI)) && void 0 !== II ? II : {}
      }
      readDay() {
        const II = new Date(this.deps.now()).toISOString().slice(0, 10),
          JI = this.readDays()[this.claim.claimId];
        return (null === JI || void 0 === JI ? void 0 : JI.day) === II ? JI : {
          day: II,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(II) {
        const JI = Object.fromEntries(Object.entries(this.readDays()).filter((JI => {
          let [, iI] = JI;
          return iI.day === II.day
        })));
        return JI[this.claim.claimId] = II, this.deps.storage.setItem(pI, JI)
      }
      sendCharged(II, JI, iI, pI) {
        const rI = kI(JI);
        return II.lines += iI, II.bytes += rI, this.writeDay(II) ? (this.pageLines += iI, this.pageBytes += rI, this.lastSentMs = this.deps.now(), this.deps.send(JI, {
          diag_kind: pI
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);