export const id = 72;
export const ids = [72];
export const modules = {
  40960: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      recoverReplayTails: () => yf
    });
    var bf = If(40855),
      ef = If(36),
      Lf = If(40844),
      nf = If(40818),
      Ef = If(40852),
      af = If(1404);
    const df = 35e3;
    async function sf(ff, tf, If) {
      const bf = {
          token: ff.token,
          sequence: tf
        },
        ef = (0, af.t)(df),
        Lf = void 0 === If ? ef : (0, af.m)([If, ef]);
      let nf = !1;
      try {
        const tf = await fetch(ff.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(bf),
          signal: Lf
        });
        if (503 === tf.status) {
          const {
            reason: ff
          } = await tf.json();
          nf = "release_retrying" === ff || "shutting_down" === ff
        }
        if (!tf.ok) throw new Error(`HTTP ${tf.status}`);
        const If = await tf.json();
        return "stored" === If.outcome ? If.stored : null
      } catch (Ef) {
        if (Lf.aborted || nf) throw Ef;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${tf}; uploading it from the journal.`, Ef), null
      }
    }
    var Df = If(40877),
      zf = If(40927),
      uf = If(6526),
      Xf = If(40956);
    var of = If(40886);
    async function Cf(ff, tf, If) {
      if (!ff.mayStartUpload()) return "retryLater";
      const {
        kind: bf,
        sequence: ef,
        contentType: Lf
      } = If;
      let nf;
      try {
        nf = await If.bytes()
      } catch (Ef) {
        return console.warn(`Session replay couldn't mux late ${bf} segment ${ef}; skipping it.`, Ef), "refused"
      }
      try {
        const If = ff.transportFor(tf),
          Ef = await If.requestPutUrl({
            uploadToken: tf.uploadToken,
            kind: bf,
            sequence: ef,
            contentType: Lf,
            byteLength: nf.byteLength,
            late: !0
          });
        return "rejected" in Ef ? (console.warn(`Session replay late ${bf} segment ${ef} refused: ${Ef.reason}`), Ef.retryable ? "retryLater" : "refused") : (await If.put(Ef.uploadUrl, nf, Lf, Ef.ifNoneMatch), "uploaded")
      } catch (Ef) {
        return console.warn(`Session replay late ${bf} segment ${ef} upload failed; trying again later.`, Ef), "retryLater"
      }
    }
    async function wf(ff, tf, If) {
      var bf;
      const ef = ff.nowMs(),
        Lf = (null !== (bf = If.domSegments) && void 0 !== bf ? bf : []).filter((ff => ff.endMs <= ef));
      for (const nf of [...If.videoSegments, ...If.telemetrySegments, ...Lf]) If.endedAtMs = Math.max(If.endedAtMs, nf.endMs);
      for (const nf of (0, of.g)({
          uploadToken: tf.uploadToken,
          manifest: If,
          creatorGrants: [],
          late: !0
        })) {
        const If = await ff.postManifest(tf, nf);
        if ("uploaded" !== If) return If
      }
      return "uploaded"
    }
    var Uf = If(40962),
      Jf = If(40977),
      rf = If(41021),
      Tf = If(41050),
      Of = If(41029);
    class kf {
      constructor(ff, tf, If, bf, ef) {
        this.frameDurationS = If, this.onFragment = ef, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = tf, this.lastTimestampUs = tf;
        const Lf = ff => {
          this.boxes.push(ff)
        };
        this.output = new Uf.b({
          format: new Jf.k({
            fastStart: "fragmented",
            minimumFragmentDuration: bf,
            onFtyp: Lf,
            onMoov: Lf,
            onMoof: Lf,
            onMdat: ff => {
              Lf(ff), this.fragmentDone()
            }
          }),
          target: new rf.c
        }), this.source = new Tf.i(ff), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ff, tf) {
        const If = new Uint8Array(ff.byteLength);
        ff.copyTo(If), this.addData(If, ff.type, ff.timestamp, tf)
      }
      addData(ff, tf, If, bf) {
        const ef = new Of.c(ff, tf, (If - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Lf = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, If), this.pending = this.pending.then((() => (this.addingTimestampUs = If, this.source.add(ef, Lf ? {
          decoderConfig: bf
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ff;
        const tf = Kf(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: tf,
          endUs: null !== (ff = this.addingTimestampUs) && void 0 !== ff ? ff : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Kf(ff) {
      const tf = new Uint8Array(ff.reduce(((ff, tf) => ff + tf.byteLength), 0));
      let If = 0;
      for (const bf of ff) tf.set(bf, If), If += bf.byteLength;
      return tf
    }
    If(40850);

    function lf(ff, tf, If, bf) {
      const ef = ff / 1e3 + If;
      return {
        startMs: ef,
        endMs: ef + tf / 1e3 + 1e3 / bf
      }
    }
    const Bf = 2,
      Qf = 18e5;

    function Yf(ff, tf) {
      const If = tf[tf.length - 1].timestampUs - ff.firstTimestampUs,
        {
          startMs: bf,
          endMs: ef
        } = lf(ff.firstTimestampUs, If, ff.epochOffsetMs, ff.fps);
      return {
        startMs: Math.round(bf),
        endMs: Math.round(ef),
        width: ff.width,
        height: ff.height,
        codec: ff.codec
      }
    }
    async function Af(ff, tf) {
      const If = [],
        bf = new kf(ff.containerCodec, ff.firstTimestampUs, 1 / ff.fps, Bf, (ff => {
          let {
            bytes: tf
          } = ff;
          If.push(tf)
        }));
      for (const ef of tf) bf.addData(ef.data, ef.key ? "key" : "delta", ef.timestampUs, ff.decoderConfig);
      return await bf.finish(), Kf(If).buffer
    }

    function Sf(ff, tf, If) {
      var bf;
      const ef = null === (bf = ff.videoProgress) || void 0 === bf ? void 0 : bf.find((ff => ff.segmentId === tf));
      return void 0 !== ef && (null === If || ef.partsLanded > If.partsLanded) ? ef : If
    }
    const Vf = 6e5;
    async function jf(ff, tf) {
      const If = {
        recordingId: tf.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ff.nowMs() > ff.lateUploadUntilMs(tf) - Vf) return {
        ...If,
        outcome: "expired"
      };
      const bf = new Set;
      let ef;
      try {
        ef = await async function(ff, tf, If, bf) {
          const {
            partJoiner: ef
          } = tf;
          if (void 0 === ef) return If;
          const Lf = ff.nowMs() > tf.manifest.endedAtMs + Qf,
            nf = new Map;
          for (const {
              header: af,
              sequence: df,
              progress: sf
            }
            of If.video)
            if (null !== df && null === Sf(tf, af.segmentId, sf)) {
              let tf;
              try {
                tf = await ff.releaseJoined(ef, df)
              } catch (Ef) {
                if (!Lf) {
                  bf.add(af.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${df} in time; uploading it from the journal.`, Ef), tf = null
              }
              null !== tf && nf.set(af.segmentId, tf)
            } return {
            ...If,
            joined: nf
          }
        }(ff, tf, await ff.store.read(tf), bf)
      } catch (Tf) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${tf.recordingId}; trying again later.`, Tf), {
          ...If,
          outcome: "retryLater"
        }
      }
      const Lf = [],
        nf = {
          ...tf.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...ef.dom.length + ef.domTails.length > 0 ? {
            domSegments: Lf
          } : {}
        },
        Ef = () => nf.videoSegments.length + nf.telemetrySegments.length + Lf.length > 0,
        af = function(ff, tf) {
          let If = ff.video.reduce(((ff, tf) => {
            let {
              sequence: If
            } = tf;
            return null === If ? ff : Math.max(ff, If + 1)
          }), tf.nextVideoSequence);
          return {
            segments: [...ff.video].sort(((ff, tf) => ff.header.segmentId - tf.header.segmentId)).map((bf => {
              var ef, Lf, nf;
              let {
                header: Ef,
                sequence: af,
                progress: df,
                chunks: sf
              } = bf;
              const Df = Sf(tf, Ef.segmentId, df),
                zf = null === (ef = ff.joined) || void 0 === ef ? void 0 : ef.get(Ef.segmentId),
                uf = null !== af && void 0 !== zf ? {
                  sequence: af,
                  ...zf.meta
                } : null !== af && null !== Df ? {
                  sequence: af,
                  ...Df.meta,
                  startMs: Math.round(Df.meta.startMs),
                  endMs: Math.round(Df.meta.endMs),
                  parts: Df.partsLanded
                } : null,
                Xf = null !== (Lf = null !== (nf = null === zf || void 0 === zf ? void 0 : zf.completeUntilUs) && void 0 !== nf ? nf : null === Df || void 0 === Df ? void 0 : Df.completeUntilUs) && void 0 !== Lf ? Lf : null,
                of = function(ff) {
                  const tf = [...ff].sort(((ff, tf) => ff.index - tf.index)),
                    If = [];
                  for (const bf of tf) {
                    if (0 === If.length ? !bf.key : bf.index !== If[0].index + If.length) break;
                    If.push(bf)
                  }
                  return If
                }(null === Xf ? sf : sf.filter((ff => ff.timestampUs >= Xf))),
                Cf = 0 === of.length ? null : {
                  sequence: If++,
                  header: {
                    ...Ef,
                    firstTimestampUs: of [0].timestampUs
                  },
                  chunks: of
                };
              return {
                segmentId: Ef.segmentId,
                landed: uf,
                tail: Cf
              }
            })),
            nextSequence: If
          }
        }(ef, tf),
        df = function(ff, tf) {
          var If;
          let bf = ff.dom.reduce(((ff, tf) => {
            let {
              sequence: If
            } = tf;
            return Math.max(ff, If + 1)
          }), null !== (If = tf.nextDomSequence) && void 0 !== If ? If : 0);
          const ef = [...ff.domTails].sort(((ff, tf) => ff.chunkIndex - tf.chunkIndex || ff.fromChar - tf.fromChar)),
            Lf = [];
          for (const nf of ef) {
            const ff = Lf[Lf.length - 1],
              tf = (null === ff || void 0 === ff ? void 0 : ff.chunkIndex) === nf.chunkIndex;
            nf.fromChar === (tf ? ff.text.length : 0) && (tf ? (ff.text += nf.text, ff.last = nf) : Lf.push({
              chunkIndex: nf.chunkIndex,
              sequence: bf++,
              text: nf.text,
              last: nf
            }))
          }
          return {
            tails: Lf,
            nextSequence: bf
          }
        }(ef, tf),
        sf = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Df = !1;
      const zf = async () => {
        if (0 !== sf.timelineUuids.length) try {
          await ff.store.forgetSent(tf, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: sf.timelineUuids
          })
        } catch (Tf) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${tf.recordingId} from its journal.`, Tf)
        }
      }, uf = async ef => {
        let Lf = !1;
        if (Ef()) {
          const Ef = await wf(ff, tf, nf);
          if ("retryLater" === ef && "uploaded" === Ef) {
            Lf = !0;
            try {
              var Df;
              const If = df.tails.find((ff => {
                  let {
                    chunkIndex: tf
                  } = ff;
                  return !sf.domTailChunks.includes(tf)
                })),
                bf = null !== (Df = null === If || void 0 === If ? void 0 : If.sequence) && void 0 !== Df ? Df : df.nextSequence;
              await ff.store.forgetSent({
                ...tf,
                nextVideoSequence: af.nextSequence,
                nextDomSequence: bf
              }, sf)
            } catch (Tf) {
              console.warn(`Session replay couldn't drop what it sent of ${tf.recordingId} from its journal.`, Tf)
            }
          }
          if ("refused" === Ef && bf.size > 0) return {
            ...If,
            outcome: "refused"
          }
        }
        return "retryLater" !== ef || Lf || await zf(), {
          ...If,
          outcome: ef
        }
      };
      for (const {
          segmentId: Xf,
          landed: wf,
          tail: Of
        }
        of af.segments)
        if (!bf.has(Xf)) {
          if (null !== wf && nf.videoSegments.push(wf), null !== Of) {
            const bf = await Cf(ff, tf, {
              kind: "video",
              sequence: Of.sequence,
              contentType: "video/mp4",
              bytes: () => ff.mux(Of.header, Of.chunks)
            });
            if ("retryLater" === bf) return await uf(bf);
            "refused" === bf ? Df = !0 : (nf.videoSegments.push({
              sequence: Of.sequence,
              ...Yf(Of.header, Of.chunks)
            }), If.videoSegments++)
          }
          sf.videoSegmentIds.push(Xf)
        } const of = [...ef.telemetry].sort(((ff, tf) => ff.sequence - tf.sequence));
      for (const Xf of of) {
        const bf = Xf.landed ? "uploaded" : await Cf(ff, tf, {
          kind: "telemetry",
          sequence: Xf.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Xf.bytes
        });
        if ("retryLater" === bf) return await uf(bf);
        sf.telemetrySequences.push(Xf.sequence), "refused" !== bf ? (nf.telemetrySegments.push({
          sequence: Xf.sequence,
          startMs: Math.round(Xf.startMs),
          endMs: Math.round(Xf.endMs)
        }), If.telemetrySegments++) : Df = !0
      }
      const Uf = [...ef.dom].sort(((ff, tf) => ff.sequence - tf.sequence));
      for (const {
          sequence: Xf,
          chunk: wf,
          bytes: Of
        }
        of Uf) {
        const bf = null === Of ? "uploaded" : await Cf(ff, tf, {
          kind: "dom",
          sequence: Xf,
          contentType: "application/octet-stream",
          bytes: async () => Of
        });
        if ("retryLater" === bf) return await uf(bf);
        sf.domSequences.push(Xf), Lf.push({
          sequence: Xf,
          ...wf
        }), "uploaded" === bf && If.domSegments++
      }
      for (const {
          chunkIndex: Xf,
          sequence: wf,
          text: Of,
          last: kf
        }
        of df.tails) {
        let bf;
        const ef = await Cf(ff, tf, {
          kind: "dom",
          sequence: wf,
          contentType: "application/octet-stream",
          bytes: async () => (bf = await ff.packDom(Of), bf.bytes.buffer)
        });
        if ("retryLater" === ef) return await uf(ef);
        if (sf.domTailChunks.push(Xf), "refused" === ef) {
          Df = !0;
          continue
        }
        const {
          bytes: nf,
          inflatedBytes: Ef
        } = bf, {
          startMs: af,
          endMs: df,
          summary: zf
        } = kf;
        Lf.push({
          sequence: wf,
          startMs: af,
          endMs: df,
          byteLength: nf.byteLength,
          summary: {
            ...zf,
            size: Ef
          }
        }), If.domSegments++
      }
      const Jf = await async function(ff, tf, If, bf) {
        var ef;
        const Lf = null === (ef = tf.endpoints) || void 0 === ef ? void 0 : ef.timeline;
        let nf = 0;
        if (void 0 === Lf || 0 === If.timeline.length) return {
          outcome: "done",
          sentEvents: nf
        };
        const Ef = [...If.timeline].sort(((ff, tf) => ff.event.timestampMs - tf.event.timestampMs)).map((ff => {
            let {
              event: tf
            } = ff;
            return tf
          })),
          af = (0, Xf.h)(tf.uploadToken, Ef, Lf, ff.nowMs());
        for (const [df, sf] of af.entries()) {
          if (!ff.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: nf
          };
          const tf = await ff.postTimeline(Lf.url, {
            ...sf,
            sentAtMs: ff.nowMs()
          });
          if ("retryLater" === tf) return {
            outcome: tf,
            sentEvents: nf
          };
          if ("refused" === tf) {
            for (const {
                uuid: ff
              }
              of af.slice(df).flatMap((ff => ff.events))) bf.timelineUuids.push(ff);
            return {
              outcome: "done",
              sentEvents: nf
            }
          }
          for (const {
              uuid: ff
            }
            of sf.events) bf.timelineUuids.push(ff);
          "uploaded" === tf && (nf += sf.events.length)
        }
        return {
          outcome: "done",
          sentEvents: nf
        }
      }(ff, tf, ef, sf);
      if (If.timelineEvents = Jf.sentEvents, bf.size > 0 || "retryLater" === Jf.outcome) return await uf("retryLater");
      if (!Ef()) return Df ? {
        ...If,
        outcome: "refused"
      } : Jf.sentEvents > 0 ? {
        ...If,
        outcome: "uploaded"
      } : If;
      const rf = await wf(ff, tf, nf);
      return "retryLater" === rf && await zf(), {
        ...If,
        outcome: rf
      }
    }
    var Rf = If(40892),
      Pf = If(40902);
    async function yf() {
      const ff = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!zf.c.supported || void 0 === ff) return;
      const tf = new zf.c,
        If = new Rf.b,
        af = new Lf.c,
        df = await async function(ff) {
          const tf = [];
          for (const bf of await ff.store.listRecordings()) {
            let ef = {
              recordingId: bf.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ff.withLock(bf.recordingId, (async () => {
                const tf = (await ff.store.listRecordings()).find((ff => {
                  let {
                    recordingId: tf
                  } = ff;
                  return tf === bf.recordingId
                }));
                if (void 0 !== tf) {
                  try {
                    ef = await jf(ff, tf)
                  } catch (If) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${bf.recordingId}; forgetting it.`, If), ef = {
                      ...ef,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== ef.outcome && await ff.store.deleteRecording(bf.recordingId)
                } else ef = {
                  ...ef,
                  outcome: "nothing"
                }
              }))
            } catch (If) {
              console.warn(`Session replay couldn't forget ${bf.recordingId}'s journal.`, If)
            }
            tf.push(ef)
          }
          return tf
        }({
          store: tf,
          transportFor: ff => {
            var tf;
            return new Pf.h((null !== (tf = ff.endpoints) && void 0 !== tf ? tf : (0, Ef.d)()).segmentUploadUrl, {
              relay: If.for(ff)
            })
          },
          postManifest: (ff, tf) => {
            var If;
            return (0, Df.d)((null !== (If = ff.endpoints) && void 0 !== If ? If : (0, Ef.d)()).manifestUrl, tf)
          },
          withLock: async (tf, If) => {
            await ff.request((0, uf.z)(tf), {
              ifAvailable: !0
            }, (async ff => {
              null !== ff && await If()
            }))
          },
          postTimeline: Xf.b,
          mux: Af,
          packDom: ff => af.pack(ff).catch((() => (0, nf.b)(ff))),
          releaseJoined: sf,
          nowMs: Date.now,
          lateUploadUntilMs: ff => {
            var tf;
            return null !== (tf = ff.lateUploadUntilMs) && void 0 !== tf ? tf : ff.expiresAtMs + bf.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          af.close()
        }));
      for (const bf of df) "live" !== bf.outcome && console.info(`Session replay: ${bf.outcome} what an earlier page load left of ${bf.recordingId} (${bf.videoSegments} video, ${bf.telemetrySegments} telemetry, ${bf.domSegments} page recording, ${bf.timelineEvents} timeline events).`);
      0 === (await tf.listRecordings()).length && ef.l.removeItem(uf.q)
    }
  },
  40956: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => Ef,
      h: () => nf
    });
    var bf = If(40868),
      ef = If(1404);
    const Lf = 3e4;

    function nf(ff, tf, If, ef) {
      const Lf = (0, bf.m)(JSON.stringify({
          uploadToken: ff,
          sentAtMs: ef,
          events: []
        })),
        nf = [];
      let Ef = [],
        af = Lf;
      for (const df of tf) {
        const tf = (0, bf.m)(JSON.stringify(df)) + 1;
        Ef.length > 0 && (Ef.length >= If.maxEvents || af + tf > If.maxBodyBytes) && (nf.push({
          uploadToken: ff,
          sentAtMs: ef,
          events: Ef
        }), Ef = [], af = Lf), Ef.push(df), af += tf
      }
      return Ef.length > 0 && nf.push({
        uploadToken: ff,
        sentAtMs: ef,
        events: Ef
      }), nf
    }
    async function Ef(ff) {
      if (!ff.ok) return {
        outcome: 408 === ff.status || 429 === ff.status || ff.status >= 500 ? "retryLater" : "dropped"
      };
      const tf = await ff.json();
      return "rejected" in tf ? {
        outcome: tf.retryable ? "retryLater" : "refused",
        reason: tf.reason
      } : {
        outcome: "sent"
      }
    }
    async function af(ff, tf, If) {
      const bf = (0, ef.t)(Lf);
      try {
        const Lf = await fetch(ff, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(tf),
            signal: void 0 === If ? bf : (0, ef.m)([bf, If])
          }),
          {
            outcome: nf,
            reason: af
          } = await Ef(Lf);
        return "refused" === nf || "dropped" === nf ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==af&&void 0!==af?af:Lf.status}`), nf) : "sent" === nf ? "uploaded" : "retryLater"
      } catch (nf) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nf), "retryLater"
      }
    }
  },
  41026: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);