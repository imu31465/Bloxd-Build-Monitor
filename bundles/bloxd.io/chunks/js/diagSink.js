export const id = 41;
export const ids = [41];
export const modules = {
  41674: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      DUMP_GAP_MS: () => se,
      DiagSink: () => Le,
      ITEM_GAP_MS: () => qe,
      ITEM_METADATA_BYTES: () => le,
      MAX_LINE_CHARS: () => Ye,
      MAX_MESSAGE_BYTES: () => ye
    });
    const Me = "bloxdDiagSinkDays",
      qe = 4e4,
      ye = 2048,
      Ye = 400,
      te = 262144,
      le = 1500,
      se = 6e5,
      Qe = new TextEncoder;

    function xe(ee) {
      return Qe.encode(ee).length
    }

    function Re(ee) {
      return le + xe(ee)
    }
    class Le {
      constructor(ee, Pe) {
        this.claim = ee, this.deps = Pe, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Pe.now()
      }
      start() {
        setInterval((() => {
          this.tR()
        }), qe), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ee) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ee) {
          const Pe = ee.replace(/\n/g, " | ");
          if (Pe.length <= Ye) return Pe;
          let Ne = Ye - 3;
          const Me = Pe.charCodeAt(Ne - 1);
          return Me >= 55296 && Me <= 56319 && Ne--, `${Pe.slice(0,Ne)}...`
        }(ee)) : this.dropped = !0)
      }
      tR() {
        this.deps.now() - this.lastDumpMs >= se && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < qe - 1e3) return;
        const ee = this.readDay(),
          Pe = [];
        let Ne = 0,
          Me = null;
        for (const qe of this.queue) {
          const Ye = xe(qe) + (Pe.length > 0 ? 1 : 0);
          if (Ne + Ye > ye) break;
          const se = le + Ne + Ye;
          if (this.pageBytes + se > te) {
            Me = "page";
            break
          }
          if (!this.dayFits(ee, Pe.length + 1, se)) {
            Me = "day";
            break
          }
          Pe.push(qe), Ne += Ye
        }
        null === Me && this.dropped && Pe.length === this.queue.length && (Me = "page"), this.queue.splice(0, Pe.length), Pe.length > 0 && !this.sendCharged(ee, Pe.join("\n"), Pe.length, "lines") || null !== Me && this.stopAt(Me, ee)
      }
      queueDumps() {
        for (const [ee, Pe] of this.deps.dumps()) {
          const Ne = Pe.split("\n").slice(0, 20),
            Me = Ne.join("\n");
          if (this.sentDumps.get(ee) !== Me) {
            this.sentDumps.set(ee, Me);
            for (const Pe of Ne) this.add(`[dump:${ee}] ${Pe}`)
          }
        }
      }
      stopAt(ee, Pe) {
        this.stopped = !0, this.queue.length = 0;
        const Ne = "page" === ee ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ee) {
          if (Pe.capSent) return;
          Pe.capSent = !0
        } else if (!this.dayFits(Pe, 1, Re(Ne))) return;
        this.sendCharged(Pe, Ne, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ee, Pe, Ne) {
        return ee.lines + Pe <= this.claim.perClientLines && ee.bytes + Ne <= this.dayBytes()
      }
      readDays() {
        var ee;
        return null !== (ee = this.deps.storage.getItem(Me)) && void 0 !== ee ? ee : {}
      }
      readDay() {
        const ee = new Date(this.deps.now()).toISOString().slice(0, 10),
          Pe = this.readDays()[this.claim.claimId];
        return (null === Pe || void 0 === Pe ? void 0 : Pe.day) === ee ? Pe : {
          day: ee,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ee) {
        const Pe = Object.fromEntries(Object.entries(this.readDays()).filter((Pe => {
          let [, Ne] = Pe;
          return Ne.day === ee.day
        })));
        return Pe[this.claim.claimId] = ee, this.deps.storage.setItem(Me, Pe)
      }
      sendCharged(ee, Pe, Ne, Me) {
        const qe = Re(Pe);
        return ee.lines += Ne, ee.bytes += qe, this.writeDay(ee) ? (this.pageLines += Ne, this.pageBytes += qe, this.lastSentMs = this.deps.now(), this.deps.send(Pe, {
          diag_kind: Me
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);