export const id = 40;
export const ids = [40];
export const modules = {
  39548: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      DUMP_GAP_MS: () => OI,
      DiagSink: () => zI,
      ITEM_GAP_MS: () => QI,
      ITEM_METADATA_BYTES: () => MI,
      MAX_LINE_CHARS: () => eI,
      MAX_MESSAGE_BYTES: () => TI
    });
    const WI = "bloxdDiagSinkDays",
      QI = 4e4,
      TI = 2048,
      eI = 400,
      gI = 262144,
      MI = 1500,
      OI = 6e5,
      lI = new TextEncoder;

    function AI(II) {
      return lI.encode(II).length
    }

    function cI(II) {
      return MI + AI(II)
    }
    class zI {
      constructor(II, RI) {
        this.claim = II, this.deps = RI, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = RI.now()
      }
      start() {
        setInterval((() => {
          this.nA()
        }), QI), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(II) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(II) {
          const RI = II.replace(/\n/g, " | ");
          if (RI.length <= eI) return RI;
          let sI = eI - 3;
          const WI = RI.charCodeAt(sI - 1);
          return WI >= 55296 && WI <= 56319 && sI--, `${RI.slice(0,sI)}...`
        }(II)) : this.dropped = !0)
      }
      nA() {
        this.deps.now() - this.lastDumpMs >= OI && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < QI - 1e3) return;
        const II = this.readDay(),
          RI = [];
        let sI = 0,
          WI = null;
        for (const QI of this.queue) {
          const eI = AI(QI) + (RI.length > 0 ? 1 : 0);
          if (sI + eI > TI) break;
          const OI = MI + sI + eI;
          if (this.pageBytes + OI > gI) {
            WI = "page";
            break
          }
          if (!this.dayFits(II, RI.length + 1, OI)) {
            WI = "day";
            break
          }
          RI.push(QI), sI += eI
        }
        null === WI && this.dropped && RI.length === this.queue.length && (WI = "page"), this.queue.splice(0, RI.length), RI.length > 0 && !this.sendCharged(II, RI.join("\n"), RI.length, "lines") || null !== WI && this.stopAt(WI, II)
      }
      queueDumps() {
        for (const [II, RI] of this.deps.dumps()) {
          const sI = RI.split("\n").slice(0, 20),
            WI = sI.join("\n");
          if (this.sentDumps.get(II) !== WI) {
            this.sentDumps.set(II, WI);
            for (const RI of sI) this.add(`[dump:${II}] ${RI}`)
          }
        }
      }
      stopAt(II, RI) {
        this.stopped = !0, this.queue.length = 0;
        const sI = "page" === II ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === II) {
          if (RI.capSent) return;
          RI.capSent = !0
        } else if (!this.dayFits(RI, 1, cI(sI))) return;
        this.sendCharged(RI, sI, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(II, RI, sI) {
        return II.lines + RI <= this.claim.perClientLines && II.bytes + sI <= this.dayBytes()
      }
      readDays() {
        var II;
        return null !== (II = this.deps.storage.getItem(WI)) && void 0 !== II ? II : {}
      }
      readDay() {
        const II = new Date(this.deps.now()).toISOString().slice(0, 10),
          RI = this.readDays()[this.claim.claimId];
        return (null === RI || void 0 === RI ? void 0 : RI.day) === II ? RI : {
          day: II,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(II) {
        const RI = Object.fromEntries(Object.entries(this.readDays()).filter((RI => {
          let [, sI] = RI;
          return sI.day === II.day
        })));
        return RI[this.claim.claimId] = II, this.deps.storage.setItem(WI, RI)
      }
      sendCharged(II, RI, sI, WI) {
        const QI = cI(RI);
        return II.lines += sI, II.bytes += QI, this.writeDay(II) ? (this.pageLines += sI, this.pageBytes += QI, this.lastSentMs = this.deps.now(), this.deps.send(RI, {
          diag_kind: WI
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);