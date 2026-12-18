export const id = 77;
export const ids = [77];
export const modules = {
  42531: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      recoverReplayTails: () => Ue
    });
    var Me = Ne(42439),
      qe = Ne(37),
      ye = Ne(42420),
      Ye = Ne(42401),
      te = Ne(42437),
      le = Ne(1565);
    const se = 35e3;
    async function Qe(ee, Pe, Ne) {
      const Me = {
          token: ee.token,
          sequence: Pe
        },
        qe = (0, le.x)(se),
        ye = void 0 === Ne ? qe : (0, le.q)([Ne, qe]);
      let Ye = !1;
      try {
        const Pe = await fetch(ee.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Me),
          signal: ye
        });
        if (503 === Pe.status) {
          const {
            reason: ee
          } = await Pe.json();
          Ye = "release_retrying" === ee || "shutting_down" === ee
        }
        if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
        const Ne = await Pe.json();
        return "stored" === Ne.outcome ? Ne.stored : null
      } catch (te) {
        if (ye.aborted || Ye) throw te;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Pe}; uploading it from the journal.`, te), null
      }
    }
    var xe = Ne(42459),
      Re = Ne(42508),
      Le = Ne(7343),
      me = Ne(42528);
    var he = Ne(42463);
    async function ue(ee, Pe, Ne) {
      if (!ee.mayStartUpload()) return "retryLater";
      const {
        kind: Me,
        sequence: qe,
        contentType: ye
      } = Ne;
      let Ye;
      try {
        Ye = await Ne.bytes()
      } catch (te) {
        return console.warn(`Session replay couldn't mux late ${Me} segment ${qe}; skipping it.`, te), "refused"
      }
      try {
        const Ne = ee.transportFor(Pe),
          te = await Ne.requestPutUrl({
            uploadToken: Pe.uploadToken,
            kind: Me,
            sequence: qe,
            contentType: ye,
            byteLength: Ye.byteLength,
            late: !0
          });
        return "rejected" in te ? (console.warn(`Session replay late ${Me} segment ${qe} refused: ${te.reason}`), te.retryable ? "retryLater" : "refused") : (await Ne.put(te.uploadUrl, Ye, ye, te.ifNoneMatch), "uploaded")
      } catch (te) {
        return console.warn(`Session replay late ${Me} segment ${qe} upload failed; trying again later.`, te), "retryLater"
      }
    }
    async function He(ee, Pe, Ne) {
      var Me;
      const qe = ee.nowMs(),
        ye = (null !== (Me = Ne.domSegments) && void 0 !== Me ? Me : []).filter((ee => ee.endMs <= qe));
      for (const Ye of [...Ne.videoSegments, ...Ne.telemetrySegments, ...ye]) Ne.endedAtMs = Math.max(Ne.endedAtMs, Ye.endMs);
      for (const Ye of (0, he.e)({
          uploadToken: Pe.uploadToken,
          manifest: Ne,
          creatorGrants: [],
          late: !0
        })) {
        const Ne = await ee.postManifest(Pe, Ye);
        if ("uploaded" !== Ne) return Ne
      }
      return "uploaded"
    }
    var Xe = Ne(42537),
      de = Ne(42554),
      Ve = Ne(42601),
      Fe = Ne(42621),
      Se = Ne(42606);
    class Ze {
      constructor(ee, Pe, Ne, Me, qe) {
        this.frameDurationS = Ne, this.onFragment = qe, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Pe, this.lastTimestampUs = Pe;
        const ye = ee => {
          this.boxes.push(ee)
        };
        this.output = new Xe.b({
          format: new de.i({
            fastStart: "fragmented",
            minimumFragmentDuration: Me,
            onFtyp: ye,
            onMoov: ye,
            onMoof: ye,
            onMdat: ee => {
              ye(ee), this.fragmentDone()
            }
          }),
          target: new Ve.f
        }), this.source = new Fe.i(ee), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ee, Pe) {
        const Ne = new Uint8Array(ee.byteLength);
        ee.copyTo(Ne), this.addData(Ne, ee.type, ee.timestamp, Pe)
      }
      addData(ee, Pe, Ne, Me) {
        const qe = new Se.c(ee, Pe, (Ne - this.firstTimestampUs) / 1e6, this.frameDurationS),
          ye = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Ne), this.pending = this.pending.then((() => (this.addingTimestampUs = Ne, this.source.add(qe, ye ? {
          decoderConfig: Me
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ee;
        const Pe = je(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Pe,
          endUs: null !== (ee = this.addingTimestampUs) && void 0 !== ee ? ee : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function je(ee) {
      const Pe = new Uint8Array(ee.reduce(((ee, Pe) => ee + Pe.byteLength), 0));
      let Ne = 0;
      for (const Me of ee) Pe.set(Me, Ne), Ne += Me.byteLength;
      return Pe
    }
    Ne(42429);

    function Ke(ee, Pe, Ne, Me) {
      const qe = ee / 1e3 + Ne;
      return {
        startMs: qe,
        endMs: qe + Pe / 1e3 + 1e3 / Me
      }
    }
    const ze = 2,
      We = 18e5;

    function ke(ee, Pe) {
      const Ne = Pe[Pe.length - 1].timestampUs - ee.firstTimestampUs,
        {
          startMs: Me,
          endMs: qe
        } = Ke(ee.firstTimestampUs, Ne, ee.epochOffsetMs, ee.fps);
      return {
        startMs: Math.round(Me),
        endMs: Math.round(qe),
        width: ee.width,
        height: ee.height,
        codec: ee.codec
      }
    }
    async function De(ee, Pe) {
      const Ne = [],
        Me = new Ze(ee.containerCodec, ee.firstTimestampUs, 1 / ee.fps, ze, (ee => {
          let {
            bytes: Pe
          } = ee;
          Ne.push(Pe)
        }));
      for (const qe of Pe) Me.addData(qe.data, qe.key ? "key" : "delta", qe.timestampUs, ee.decoderConfig);
      return await Me.finish(), je(Ne).buffer
    }

    function Je(ee, Pe, Ne) {
      var Me;
      const qe = null === (Me = ee.videoProgress) || void 0 === Me ? void 0 : Me.find((ee => ee.segmentId === Pe));
      return void 0 !== qe && (null === Ne || qe.partsLanded > Ne.partsLanded) ? qe : Ne
    }
    const ve = 6e5;
    async function pe(ee, Pe) {
      const Ne = {
        recordingId: Pe.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ee.nowMs() > ee.lateUploadUntilMs(Pe) - ve) return {
        ...Ne,
        outcome: "expired"
      };
      const Me = new Set;
      let qe;
      try {
        qe = await async function(ee, Pe, Ne, Me) {
          const {
            partJoiner: qe
          } = Pe;
          if (void 0 === qe) return Ne;
          const ye = ee.nowMs() > Pe.manifest.endedAtMs + We,
            Ye = new Map;
          for (const {
              header: le,
              sequence: se,
              progress: Qe
            }
            of Ne.video)
            if (null !== se && null === Je(Pe, le.segmentId, Qe)) {
              let Pe;
              try {
                Pe = await ee.releaseJoined(qe, se)
              } catch (te) {
                if (!ye) {
                  Me.add(le.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${se} in time; uploading it from the journal.`, te), Pe = null
              }
              null !== Pe && Ye.set(le.segmentId, Pe)
            } return {
            ...Ne,
            joined: Ye
          }
        }(ee, Pe, await ee.store.read(Pe), Me)
      } catch (Fe) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Pe.recordingId}; trying again later.`, Fe), {
          ...Ne,
          outcome: "retryLater"
        }
      }
      const ye = [],
        Ye = {
          ...Pe.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...qe.dom.length + qe.domTails.length > 0 ? {
            domSegments: ye
          } : {}
        },
        te = () => Ye.videoSegments.length + Ye.telemetrySegments.length + ye.length > 0,
        le = function(ee, Pe) {
          let Ne = ee.video.reduce(((ee, Pe) => {
            let {
              sequence: Ne
            } = Pe;
            return null === Ne ? ee : Math.max(ee, Ne + 1)
          }), Pe.nextVideoSequence);
          return {
            segments: [...ee.video].sort(((ee, Pe) => ee.header.segmentId - Pe.header.segmentId)).map((Me => {
              var qe, ye, Ye;
              let {
                header: te,
                sequence: le,
                progress: se,
                chunks: Qe
              } = Me;
              const xe = Je(Pe, te.segmentId, se),
                Re = null === (qe = ee.joined) || void 0 === qe ? void 0 : qe.get(te.segmentId),
                Le = null !== le && void 0 !== Re ? {
                  sequence: le,
                  ...Re.meta
                } : null !== le && null !== xe ? {
                  sequence: le,
                  ...xe.meta,
                  startMs: Math.round(xe.meta.startMs),
                  endMs: Math.round(xe.meta.endMs),
                  parts: xe.partsLanded
                } : null,
                me = null !== (ye = null !== (Ye = null === Re || void 0 === Re ? void 0 : Re.completeUntilUs) && void 0 !== Ye ? Ye : null === xe || void 0 === xe ? void 0 : xe.completeUntilUs) && void 0 !== ye ? ye : null,
                he = function(ee) {
                  const Pe = [...ee].sort(((ee, Pe) => ee.index - Pe.index)),
                    Ne = [];
                  for (const Me of Pe) {
                    if (0 === Ne.length ? !Me.key : Me.index !== Ne[0].index + Ne.length) break;
                    Ne.push(Me)
                  }
                  return Ne
                }(null === me ? Qe : Qe.filter((ee => ee.timestampUs >= me))),
                ue = 0 === he.length ? null : {
                  sequence: Ne++,
                  header: {
                    ...te,
                    firstTimestampUs: he[0].timestampUs
                  },
                  chunks: he
                };
              return {
                segmentId: te.segmentId,
                landed: Le,
                tail: ue
              }
            })),
            nextSequence: Ne
          }
        }(qe, Pe),
        se = function(ee, Pe) {
          var Ne;
          let Me = ee.dom.reduce(((ee, Pe) => {
            let {
              sequence: Ne
            } = Pe;
            return Math.max(ee, Ne + 1)
          }), null !== (Ne = Pe.nextDomSequence) && void 0 !== Ne ? Ne : 0);
          const qe = [...ee.domTails].sort(((ee, Pe) => ee.chunkIndex - Pe.chunkIndex || ee.fromChar - Pe.fromChar)),
            ye = [];
          for (const Ye of qe) {
            const ee = ye[ye.length - 1],
              Pe = (null === ee || void 0 === ee ? void 0 : ee.chunkIndex) === Ye.chunkIndex;
            Ye.fromChar === (Pe ? ee.text.length : 0) && (Pe ? (ee.text += Ye.text, ee.last = Ye) : ye.push({
              chunkIndex: Ye.chunkIndex,
              sequence: Me++,
              text: Ye.text,
              last: Ye
            }))
          }
          return {
            tails: ye,
            nextSequence: Me
          }
        }(qe, Pe),
        Qe = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let xe = !1;
      const Re = async () => {
        if (0 !== Qe.timelineUuids.length) try {
          await ee.store.forgetSent(Pe, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Qe.timelineUuids
          })
        } catch (Fe) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Pe.recordingId} from its journal.`, Fe)
        }
      }, Le = async qe => {
        let ye = !1;
        if (te()) {
          const te = await He(ee, Pe, Ye);
          if ("retryLater" === qe && "uploaded" === te) {
            ye = !0;
            try {
              var xe;
              const Ne = se.tails.find((ee => {
                  let {
                    chunkIndex: Pe
                  } = ee;
                  return !Qe.domTailChunks.includes(Pe)
                })),
                Me = null !== (xe = null === Ne || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== xe ? xe : se.nextSequence;
              await ee.store.forgetSent({
                ...Pe,
                nextVideoSequence: le.nextSequence,
                nextDomSequence: Me
              }, Qe)
            } catch (Fe) {
              console.warn(`Session replay couldn't drop what it sent of ${Pe.recordingId} from its journal.`, Fe)
            }
          }
          if ("refused" === te && Me.size > 0) return {
            ...Ne,
            outcome: "refused"
          }
        }
        return "retryLater" !== qe || ye || await Re(), {
          ...Ne,
          outcome: qe
        }
      };
      for (const {
          segmentId: me,
          landed: He,
          tail: Se
        }
        of le.segments)
        if (!Me.has(me)) {
          if (null !== He && Ye.videoSegments.push(He), null !== Se) {
            const Me = await ue(ee, Pe, {
              kind: "video",
              sequence: Se.sequence,
              contentType: "video/mp4",
              bytes: () => ee.mux(Se.header, Se.chunks)
            });
            if ("retryLater" === Me) return await Le(Me);
            "refused" === Me ? xe = !0 : (Ye.videoSegments.push({
              sequence: Se.sequence,
              ...ke(Se.header, Se.chunks)
            }), Ne.videoSegments++)
          }
          Qe.videoSegmentIds.push(me)
        } const he = [...qe.telemetry].sort(((ee, Pe) => ee.sequence - Pe.sequence));
      for (const me of he) {
        const Me = me.landed ? "uploaded" : await ue(ee, Pe, {
          kind: "telemetry",
          sequence: me.sequence,
          contentType: "application/octet-stream",
          bytes: async () => me.bytes
        });
        if ("retryLater" === Me) return await Le(Me);
        Qe.telemetrySequences.push(me.sequence), "refused" !== Me ? (Ye.telemetrySegments.push({
          sequence: me.sequence,
          startMs: Math.round(me.startMs),
          endMs: Math.round(me.endMs)
        }), Ne.telemetrySegments++) : xe = !0
      }
      const Xe = [...qe.dom].sort(((ee, Pe) => ee.sequence - Pe.sequence));
      for (const {
          sequence: me,
          chunk: He,
          bytes: Se
        }
        of Xe) {
        const Me = null === Se ? "uploaded" : await ue(ee, Pe, {
          kind: "dom",
          sequence: me,
          contentType: "application/octet-stream",
          bytes: async () => Se
        });
        if ("retryLater" === Me) return await Le(Me);
        Qe.domSequences.push(me), ye.push({
          sequence: me,
          ...He
        }), "uploaded" === Me && Ne.domSegments++
      }
      for (const {
          chunkIndex: me,
          sequence: He,
          text: Se,
          last: Ze
        }
        of se.tails) {
        let Me;
        const qe = await ue(ee, Pe, {
          kind: "dom",
          sequence: He,
          contentType: "application/octet-stream",
          bytes: async () => (Me = await ee.packDom(Se), Me.bytes.buffer)
        });
        if ("retryLater" === qe) return await Le(qe);
        if (Qe.domTailChunks.push(me), "refused" === qe) {
          xe = !0;
          continue
        }
        const {
          bytes: Ye,
          inflatedBytes: te
        } = Me, {
          startMs: le,
          endMs: se,
          summary: Re
        } = Ze;
        ye.push({
          sequence: He,
          startMs: le,
          endMs: se,
          byteLength: Ye.byteLength,
          summary: {
            ...Re,
            size: te
          }
        }), Ne.domSegments++
      }
      const de = await async function(ee, Pe, Ne, Me) {
        var qe;
        const ye = null === (qe = Pe.endpoints) || void 0 === qe ? void 0 : qe.timeline;
        let Ye = 0;
        if (void 0 === ye || 0 === Ne.timeline.length) return {
          outcome: "done",
          sentEvents: Ye
        };
        const te = [...Ne.timeline].sort(((ee, Pe) => ee.event.timestampMs - Pe.event.timestampMs)).map((ee => {
            let {
              event: Pe
            } = ee;
            return Pe
          })),
          le = (0, me.j)(Pe.uploadToken, te, ye, ee.nowMs());
        for (const [se, Qe] of le.entries()) {
          if (!ee.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Ye
          };
          const Pe = await ee.postTimeline(ye.url, {
            ...Qe,
            sentAtMs: ee.nowMs()
          });
          if ("retryLater" === Pe) return {
            outcome: Pe,
            sentEvents: Ye
          };
          if ("refused" === Pe) {
            for (const {
                uuid: ee
              }
              of le.slice(se).flatMap((ee => ee.events))) Me.timelineUuids.push(ee);
            return {
              outcome: "done",
              sentEvents: Ye
            }
          }
          for (const {
              uuid: ee
            }
            of Qe.events) Me.timelineUuids.push(ee);
          "uploaded" === Pe && (Ye += Qe.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Ye
        }
      }(ee, Pe, qe, Qe);
      if (Ne.timelineEvents = de.sentEvents, Me.size > 0 || "retryLater" === de.outcome) return await Le("retryLater");
      if (!te()) return xe ? {
        ...Ne,
        outcome: "refused"
      } : de.sentEvents > 0 ? {
        ...Ne,
        outcome: "uploaded"
      } : Ne;
      const Ve = await He(ee, Pe, Ye);
      return "retryLater" === Ve && await Re(), {
        ...Ne,
        outcome: Ve
      }
    }
    var Ae = Ne(42469),
      ne = Ne(42483);
    async function Ue() {
      const ee = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Re.b.supported || void 0 === ee) return;
      const Pe = new Re.b,
        Ne = new Ae.c,
        le = new ye.d,
        se = await async function(ee) {
          const Pe = [];
          for (const Me of await ee.store.listRecordings()) {
            let qe = {
              recordingId: Me.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ee.withLock(Me.recordingId, (async () => {
                const Pe = (await ee.store.listRecordings()).find((ee => {
                  let {
                    recordingId: Pe
                  } = ee;
                  return Pe === Me.recordingId
                }));
                if (void 0 !== Pe) {
                  try {
                    qe = await pe(ee, Pe)
                  } catch (Ne) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Me.recordingId}; forgetting it.`, Ne), qe = {
                      ...qe,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== qe.outcome && await ee.store.deleteRecording(Me.recordingId)
                } else qe = {
                  ...qe,
                  outcome: "nothing"
                }
              }))
            } catch (Ne) {
              console.warn(`Session replay couldn't forget ${Me.recordingId}'s journal.`, Ne)
            }
            Pe.push(qe)
          }
          return Pe
        }({
          store: Pe,
          transportFor: ee => {
            var Pe;
            return new ne.e((null !== (Pe = ee.endpoints) && void 0 !== Pe ? Pe : (0, te.e)()).segmentUploadUrl, {
              relay: Ne.for(ee)
            })
          },
          postManifest: (ee, Pe) => {
            var Ne;
            return (0, xe.b)((null !== (Ne = ee.endpoints) && void 0 !== Ne ? Ne : (0, te.e)()).manifestUrl, Pe)
          },
          withLock: async (Pe, Ne) => {
            await ee.request((0, Le.B)(Pe), {
              ifAvailable: !0
            }, (async ee => {
              null !== ee && await Ne()
            }))
          },
          postTimeline: me.e,
          mux: De,
          packDom: ee => le.pack(ee).catch((() => (0, Ye.e)(ee))),
          releaseJoined: Qe,
          nowMs: Date.now,
          lateUploadUntilMs: ee => {
            var Pe;
            return null !== (Pe = ee.lateUploadUntilMs) && void 0 !== Pe ? Pe : ee.expiresAtMs + Me.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          le.close()
        }));
      for (const Me of se) "live" !== Me.outcome && console.info(`Session replay: ${Me.outcome} what an earlier page load left of ${Me.recordingId} (${Me.videoSegments} video, ${Me.telemetrySegments} telemetry, ${Me.domSegments} page recording, ${Me.timelineEvents} timeline events).`);
      0 === (await Pe.listRecordings()).length && qe.k.removeItem(Le.t)
    }
  },
  42528: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      h: () => te,
      j: () => Ye
    });
    var Me = Ne(42452),
      qe = Ne(1565);
    const ye = 3e4;

    function Ye(ee, Pe, Ne, qe) {
      const ye = (0, Me.d)(JSON.stringify({
          uploadToken: ee,
          sentAtMs: qe,
          events: []
        })),
        Ye = [];
      let te = [],
        le = ye;
      for (const se of Pe) {
        const Pe = (0, Me.d)(JSON.stringify(se)) + 1;
        te.length > 0 && (te.length >= Ne.maxEvents || le + Pe > Ne.maxBodyBytes) && (Ye.push({
          uploadToken: ee,
          sentAtMs: qe,
          events: te
        }), te = [], le = ye), te.push(se), le += Pe
      }
      return te.length > 0 && Ye.push({
        uploadToken: ee,
        sentAtMs: qe,
        events: te
      }), Ye
    }
    async function te(ee) {
      if (!ee.ok) return {
        outcome: 408 === ee.status || 429 === ee.status || ee.status >= 500 ? "retryLater" : "dropped"
      };
      const Pe = await ee.json();
      return "rejected" in Pe ? {
        outcome: Pe.retryable ? "retryLater" : "refused",
        reason: Pe.reason
      } : {
        outcome: "sent"
      }
    }
    async function le(ee, Pe, Ne) {
      const Me = (0, qe.x)(ye);
      try {
        const ye = await fetch(ee, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Pe),
            signal: void 0 === Ne ? Me : (0, qe.q)([Me, Ne])
          }),
          {
            outcome: Ye,
            reason: le
          } = await te(ye);
        return "refused" === Ye || "dropped" === Ye ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==le&&void 0!==le?le:ye.status}`), Ye) : "sent" === Ye ? "uploaded" : "retryLater"
      } catch (Ye) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Ye), "retryLater"
      }
    }
  },
  42604: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);