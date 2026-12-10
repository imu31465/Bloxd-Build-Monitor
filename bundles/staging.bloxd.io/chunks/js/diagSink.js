export const id = 40;
export const ids = [40];
export const modules = {
  40434: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      DUMP_GAP_MS: () => FN,
      DiagSink: () => LN,
      ITEM_GAP_MS: () => ON,
      ITEM_METADATA_BYTES: () => HN,
      MAX_LINE_CHARS: () => uN,
      MAX_MESSAGE_BYTES: () => VN
    });
    const tN = "bloxdDiagSinkDays",
      ON = 4e4,
      VN = 2048,
      uN = 400,
      KN = 262144,
      HN = 1500,
      FN = 6e5,
      fN = new TextEncoder;

    function rN(NN) {
      return fN.encode(NN).length
    }

    function dN(NN) {
      return HN + rN(NN)
    }
    class LN {
      constructor(NN, nN) {
        this.claim = NN, this.deps = nN, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = nN.now()
      }
      start() {
        setInterval((() => {
          this.kr()
        }), ON), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(NN) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(NN) {
          const nN = NN.replace(/\n/g, " | ");
          if (nN.length <= uN) return nN;
          let eN = uN - 3;
          const tN = nN.charCodeAt(eN - 1);
          return tN >= 55296 && tN <= 56319 && eN--, `${nN.slice(0,eN)}...`
        }(NN)) : this.dropped = !0)
      }
      kr() {
        this.deps.now() - this.lastDumpMs >= FN && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < ON - 1e3) return;
        const NN = this.readDay(),
          nN = [];
        let eN = 0,
          tN = null;
        for (const ON of this.queue) {
          const uN = rN(ON) + (nN.length > 0 ? 1 : 0);
          if (eN + uN > VN) break;
          const FN = HN + eN + uN;
          if (this.pageBytes + FN > KN) {
            tN = "page";
            break
          }
          if (!this.dayFits(NN, nN.length + 1, FN)) {
            tN = "day";
            break
          }
          nN.push(ON), eN += uN
        }
        null === tN && this.dropped && nN.length === this.queue.length && (tN = "page"), this.queue.splice(0, nN.length), nN.length > 0 && !this.sendCharged(NN, nN.join("\n"), nN.length, "lines") || null !== tN && this.stopAt(tN, NN)
      }
      queueDumps() {
        for (const [NN, nN] of this.deps.dumps()) {
          const eN = nN.split("\n").slice(0, 20),
            tN = eN.join("\n");
          if (this.sentDumps.get(NN) !== tN) {
            this.sentDumps.set(NN, tN);
            for (const nN of eN) this.add(`[dump:${NN}] ${nN}`)
          }
        }
      }
      stopAt(NN, nN) {
        this.stopped = !0, this.queue.length = 0;
        const eN = "page" === NN ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === NN) {
          if (nN.capSent) return;
          nN.capSent = !0
        } else if (!this.dayFits(nN, 1, dN(eN))) return;
        this.sendCharged(nN, eN, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(NN, nN, eN) {
        return NN.lines + nN <= this.claim.perClientLines && NN.bytes + eN <= this.dayBytes()
      }
      readDays() {
        var NN;
        return null !== (NN = this.deps.storage.getItem(tN)) && void 0 !== NN ? NN : {}
      }
      readDay() {
        const NN = new Date(this.deps.now()).toISOString().slice(0, 10),
          nN = this.readDays()[this.claim.claimId];
        return (null === nN || void 0 === nN ? void 0 : nN.day) === NN ? nN : {
          day: NN,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(NN) {
        const nN = Object.fromEntries(Object.entries(this.readDays()).filter((nN => {
          let [, eN] = nN;
          return eN.day === NN.day
        })));
        return nN[this.claim.claimId] = NN, this.deps.storage.setItem(tN, nN)
      }
      sendCharged(NN, nN, eN, tN) {
        const ON = dN(nN);
        return NN.lines += eN, NN.bytes += ON, this.writeDay(NN) ? (this.pageLines += eN, this.pageBytes += ON, this.lastSentMs = this.deps.now(), this.deps.send(nN, {
          diag_kind: tN
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);