export const id = 41;
export const ids = [41];
export const modules = {
  40196: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      DUMP_GAP_MS: () => df,
      DiagSink: () => uf,
      ITEM_GAP_MS: () => ef,
      ITEM_METADATA_BYTES: () => af,
      MAX_LINE_CHARS: () => nf,
      MAX_MESSAGE_BYTES: () => Lf
    });
    const bf = "bloxdDiagSinkDays",
      ef = 4e4,
      Lf = 2048,
      nf = 400,
      Ef = 262144,
      af = 1500,
      df = 6e5,
      sf = new TextEncoder;

    function Df(ff) {
      return sf.encode(ff).length
    }

    function zf(ff) {
      return af + Df(ff)
    }
    class uf {
      constructor(ff, tf) {
        this.claim = ff, this.deps = tf, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = tf.now()
      }
      start() {
        setInterval((() => {
          this.tD()
        }), ef), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ff) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ff) {
          const tf = ff.replace(/\n/g, " | ");
          if (tf.length <= nf) return tf;
          let If = nf - 3;
          const bf = tf.charCodeAt(If - 1);
          return bf >= 55296 && bf <= 56319 && If--, `${tf.slice(0,If)}...`
        }(ff)) : this.dropped = !0)
      }
      tD() {
        this.deps.now() - this.lastDumpMs >= df && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < ef - 1e3) return;
        const ff = this.readDay(),
          tf = [];
        let If = 0,
          bf = null;
        for (const ef of this.queue) {
          const nf = Df(ef) + (tf.length > 0 ? 1 : 0);
          if (If + nf > Lf) break;
          const df = af + If + nf;
          if (this.pageBytes + df > Ef) {
            bf = "page";
            break
          }
          if (!this.dayFits(ff, tf.length + 1, df)) {
            bf = "day";
            break
          }
          tf.push(ef), If += nf
        }
        null === bf && this.dropped && tf.length === this.queue.length && (bf = "page"), this.queue.splice(0, tf.length), tf.length > 0 && !this.sendCharged(ff, tf.join("\n"), tf.length, "lines") || null !== bf && this.stopAt(bf, ff)
      }
      queueDumps() {
        for (const [ff, tf] of this.deps.dumps()) {
          const If = tf.split("\n").slice(0, 20),
            bf = If.join("\n");
          if (this.sentDumps.get(ff) !== bf) {
            this.sentDumps.set(ff, bf);
            for (const tf of If) this.add(`[dump:${ff}] ${tf}`)
          }
        }
      }
      stopAt(ff, tf) {
        this.stopped = !0, this.queue.length = 0;
        const If = "page" === ff ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ff) {
          if (tf.capSent) return;
          tf.capSent = !0
        } else if (!this.dayFits(tf, 1, zf(If))) return;
        this.sendCharged(tf, If, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ff, tf, If) {
        return ff.lines + tf <= this.claim.perClientLines && ff.bytes + If <= this.dayBytes()
      }
      readDays() {
        var ff;
        return null !== (ff = this.deps.storage.getItem(bf)) && void 0 !== ff ? ff : {}
      }
      readDay() {
        const ff = new Date(this.deps.now()).toISOString().slice(0, 10),
          tf = this.readDays()[this.claim.claimId];
        return (null === tf || void 0 === tf ? void 0 : tf.day) === ff ? tf : {
          day: ff,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ff) {
        const tf = Object.fromEntries(Object.entries(this.readDays()).filter((tf => {
          let [, If] = tf;
          return If.day === ff.day
        })));
        return tf[this.claim.claimId] = ff, this.deps.storage.setItem(bf, tf)
      }
      sendCharged(ff, tf, If, bf) {
        const ef = zf(tf);
        return ff.lines += If, ff.bytes += ef, this.writeDay(ff) ? (this.pageLines += If, this.pageBytes += ef, this.lastSentMs = this.deps.now(), this.deps.send(tf, {
          diag_kind: bf
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);