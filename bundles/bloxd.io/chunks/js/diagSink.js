export const id = 41;
export const ids = [41];
export const modules = {
  42106: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      DUMP_GAP_MS: () => wU,
      DiagSink: () => lU,
      ITEM_GAP_MS: () => FU,
      ITEM_METADATA_BYTES: () => TU,
      MAX_LINE_CHARS: () => pU,
      MAX_MESSAGE_BYTES: () => OU
    });
    const nU = "bloxdDiagSinkDays",
      FU = 4e4,
      OU = 2048,
      pU = 400,
      KU = 262144,
      TU = 1500,
      wU = 6e5,
      qU = new TextEncoder;

    function uU(UU) {
      return qU.encode(UU).length
    }

    function AU(UU) {
      return TU + uU(UU)
    }
    class lU {
      constructor(UU, jU) {
        this.claim = UU, this.deps = jU, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = jU.now()
      }
      start() {
        setInterval((() => {
          this.yu()
        }), FU), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(UU) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(UU) {
          const jU = UU.replace(/\n/g, " | ");
          if (jU.length <= pU) return jU;
          let eU = pU - 3;
          const nU = jU.charCodeAt(eU - 1);
          return nU >= 55296 && nU <= 56319 && eU--, `${jU.slice(0,eU)}...`
        }(UU)) : this.dropped = !0)
      }
      yu() {
        this.deps.now() - this.lastDumpMs >= wU && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < FU - 1e3) return;
        const UU = this.readDay(),
          jU = [];
        let eU = 0,
          nU = null;
        for (const FU of this.queue) {
          const pU = uU(FU) + (jU.length > 0 ? 1 : 0);
          if (eU + pU > OU) break;
          const wU = TU + eU + pU;
          if (this.pageBytes + wU > KU) {
            nU = "page";
            break
          }
          if (!this.dayFits(UU, jU.length + 1, wU)) {
            nU = "day";
            break
          }
          jU.push(FU), eU += pU
        }
        null === nU && this.dropped && jU.length === this.queue.length && (nU = "page"), this.queue.splice(0, jU.length), jU.length > 0 && !this.sendCharged(UU, jU.join("\n"), jU.length, "lines") || null !== nU && this.stopAt(nU, UU)
      }
      queueDumps() {
        for (const [UU, jU] of this.deps.dumps()) {
          const eU = jU.split("\n").slice(0, 20),
            nU = eU.join("\n");
          if (this.sentDumps.get(UU) !== nU) {
            this.sentDumps.set(UU, nU);
            for (const jU of eU) this.add(`[dump:${UU}] ${jU}`)
          }
        }
      }
      stopAt(UU, jU) {
        this.stopped = !0, this.queue.length = 0;
        const eU = "page" === UU ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === UU) {
          if (jU.capSent) return;
          jU.capSent = !0
        } else if (!this.dayFits(jU, 1, AU(eU))) return;
        this.sendCharged(jU, eU, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(UU, jU, eU) {
        return UU.lines + jU <= this.claim.perClientLines && UU.bytes + eU <= this.dayBytes()
      }
      readDays() {
        var UU;
        return null !== (UU = this.deps.storage.getItem(nU)) && void 0 !== UU ? UU : {}
      }
      readDay() {
        const UU = new Date(this.deps.now()).toISOString().slice(0, 10),
          jU = this.readDays()[this.claim.claimId];
        return (null === jU || void 0 === jU ? void 0 : jU.day) === UU ? jU : {
          day: UU,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(UU) {
        const jU = Object.fromEntries(Object.entries(this.readDays()).filter((jU => {
          let [, eU] = jU;
          return eU.day === UU.day
        })));
        return jU[this.claim.claimId] = UU, this.deps.storage.setItem(nU, jU)
      }
      sendCharged(UU, jU, eU, nU) {
        const FU = AU(jU);
        return UU.lines += eU, UU.bytes += FU, this.writeDay(UU) ? (this.pageLines += eU, this.pageBytes += FU, this.lastSentMs = this.deps.now(), this.deps.send(jU, {
          diag_kind: nU
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);