export const id = 41;
export const ids = [41];
export const modules = {
  41743: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      DUMP_GAP_MS: () => pD,
      DiagSink: () => eD,
      ITEM_GAP_MS: () => sD,
      ITEM_METADATA_BYTES: () => uD,
      MAX_LINE_CHARS: () => xD,
      MAX_MESSAGE_BYTES: () => UD
    });
    const kD = "bloxdDiagSinkDays",
      sD = 4e4,
      UD = 2048,
      xD = 400,
      dD = 262144,
      uD = 1500,
      pD = 6e5,
      zD = new TextEncoder;

    function jD(DD) {
      return zD.encode(DD).length
    }

    function tD(DD) {
      return uD + jD(DD)
    }
    class eD {
      constructor(DD, JD) {
        this.claim = DD, this.deps = JD, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = JD.now()
      }
      start() {
        setInterval((() => {
          this.Yj()
        }), sD), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(DD) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(DD) {
          const JD = DD.replace(/\n/g, " | ");
          if (JD.length <= xD) return JD;
          let FD = xD - 3;
          const kD = JD.charCodeAt(FD - 1);
          return kD >= 55296 && kD <= 56319 && FD--, `${JD.slice(0,FD)}...`
        }(DD)) : this.dropped = !0)
      }
      Yj() {
        this.deps.now() - this.lastDumpMs >= pD && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < sD - 1e3) return;
        const DD = this.readDay(),
          JD = [];
        let FD = 0,
          kD = null;
        for (const sD of this.queue) {
          const xD = jD(sD) + (JD.length > 0 ? 1 : 0);
          if (FD + xD > UD) break;
          const pD = uD + FD + xD;
          if (this.pageBytes + pD > dD) {
            kD = "page";
            break
          }
          if (!this.dayFits(DD, JD.length + 1, pD)) {
            kD = "day";
            break
          }
          JD.push(sD), FD += xD
        }
        null === kD && this.dropped && JD.length === this.queue.length && (kD = "page"), this.queue.splice(0, JD.length), JD.length > 0 && !this.sendCharged(DD, JD.join("\n"), JD.length, "lines") || null !== kD && this.stopAt(kD, DD)
      }
      queueDumps() {
        for (const [DD, JD] of this.deps.dumps()) {
          const FD = JD.split("\n").slice(0, 20),
            kD = FD.join("\n");
          if (this.sentDumps.get(DD) !== kD) {
            this.sentDumps.set(DD, kD);
            for (const JD of FD) this.add(`[dump:${DD}] ${JD}`)
          }
        }
      }
      stopAt(DD, JD) {
        this.stopped = !0, this.queue.length = 0;
        const FD = "page" === DD ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === DD) {
          if (JD.capSent) return;
          JD.capSent = !0
        } else if (!this.dayFits(JD, 1, tD(FD))) return;
        this.sendCharged(JD, FD, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(DD, JD, FD) {
        return DD.lines + JD <= this.claim.perClientLines && DD.bytes + FD <= this.dayBytes()
      }
      readDays() {
        var DD;
        return null !== (DD = this.deps.storage.getItem(kD)) && void 0 !== DD ? DD : {}
      }
      readDay() {
        const DD = new Date(this.deps.now()).toISOString().slice(0, 10),
          JD = this.readDays()[this.claim.claimId];
        return (null === JD || void 0 === JD ? void 0 : JD.day) === DD ? JD : {
          day: DD,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(DD) {
        const JD = Object.fromEntries(Object.entries(this.readDays()).filter((JD => {
          let [, FD] = JD;
          return FD.day === DD.day
        })));
        return JD[this.claim.claimId] = DD, this.deps.storage.setItem(kD, JD)
      }
      sendCharged(DD, JD, FD, kD) {
        const sD = tD(JD);
        return DD.lines += FD, DD.bytes += sD, this.writeDay(DD) ? (this.pageLines += FD, this.pageBytes += sD, this.lastSentMs = this.deps.now(), this.deps.send(JD, {
          diag_kind: kD
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);