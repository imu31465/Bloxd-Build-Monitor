export const id = 71;
export const ids = [71];
export const modules = {
  44005: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      recoverReplayTails: () => We
    });
    var le = je(43911),
      Me = je(42),
      ae = je(43892),
      Re = je(43873),
      ne = je(43907),
      Ye = je(1441);
    const re = 35e3;
    async function oe(ee, Qe, je) {
      const le = {
          token: ee.token,
          sequence: Qe
        },
        Me = (0, Ye.A)(re),
        ae = void 0 === je ? Me : (0, Ye.p)([je, Me]);
      let Re = !1;
      try {
        const Qe = await fetch(ee.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(le),
          signal: ae
        });
        if (503 === Qe.status) {
          const {
            reason: ee
          } = await Qe.json();
          Re = "release_retrying" === ee || "shutting_down" === ee
        }
        if (!Qe.ok) throw new Error(`HTTP ${Qe.status}`);
        const je = await Qe.json();
        return "stored" === je.outcome ? je.stored : null
      } catch (ne) {
        if (ae.aborted || Re) throw ne;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Qe}; uploading it from the journal.`, ne), null
      }
    }
    var Ke = je(43923),
      ie = je(43976),
      Ae = je(6379),
      we = je(44e3);
    var fe = je(43927);
    async function Ne(ee, Qe, je) {
      if (!ee.mayStartUpload()) return "retryLater";
      const {
        kind: le,
        sequence: Me,
        contentType: ae
      } = je;
      let Re;
      try {
        Re = await je.bytes()
      } catch (ne) {
        return console.warn(`Session replay couldn't mux late ${le} segment ${Me}; skipping it.`, ne), "refused"
      }
      try {
        const je = ee.transportFor(Qe),
          ne = await je.requestPutUrl({
            uploadToken: Qe.uploadToken,
            kind: le,
            sequence: Me,
            contentType: ae,
            byteLength: Re.byteLength,
            late: !0
          });
        return "rejected" in ne ? (console.warn(`Session replay late ${le} segment ${Me} refused: ${ne.reason}`), ne.retryable ? "retryLater" : "refused") : (await je.put(ne.uploadUrl, Re, ae, ne.ifNoneMatch), "uploaded")
      } catch (ne) {
        return console.warn(`Session replay late ${le} segment ${Me} upload failed; trying again later.`, ne), "retryLater"
      }
    }
    async function Pe(ee, Qe, je) {
      var le;
      const Me = ee.nowMs(),
        ae = (null !== (le = je.domSegments) && void 0 !== le ? le : []).filter((ee => ee.endMs <= Me));
      for (const Re of [...je.videoSegments, ...je.telemetrySegments, ...ae]) je.endedAtMs = Math.max(je.endedAtMs, Re.endMs);
      for (const Re of (0, fe.f)({
          uploadToken: Qe.uploadToken,
          manifest: je,
          creatorGrants: [],
          late: !0
        })) {
        const je = await ee.postManifest(Qe, Re);
        if ("uploaded" !== je) return je
      }
      return "uploaded"
    }
    var me = je(44011),
      pe = je(44030),
      ce = je(44084),
      ve = je(44104),
      Se = je(44092);
    class he {
      constructor(ee, Qe, je, le, Me) {
        this.frameDurationS = je, this.onFragment = Me, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Qe, this.lastTimestampUs = Qe;
        const ae = ee => {
          this.boxes.push(ee)
        };
        this.output = new me.e({
          format: new pe.j({
            fastStart: "fragmented",
            minimumFragmentDuration: le,
            onFtyp: ae,
            onMoov: ae,
            onMoof: ae,
            onMdat: ee => {
              ae(ee), this.fragmentDone()
            }
          }),
          target: new ce.f
        }), this.source = new ve.g(ee), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ee, Qe) {
        const je = new Uint8Array(ee.byteLength);
        ee.copyTo(je), this.addData(je, ee.type, ee.timestamp, Qe)
      }
      addData(ee, Qe, je, le) {
        const Me = new Se.c(ee, Qe, (je - this.firstTimestampUs) / 1e6, this.frameDurationS),
          ae = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, je), this.pending = this.pending.then((() => (this.addingTimestampUs = je, this.source.add(Me, ae ? {
          decoderConfig: le
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ee;
        const Qe = Ge(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Qe,
          endUs: null !== (ee = this.addingTimestampUs) && void 0 !== ee ? ee : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Ge(ee) {
      const Qe = new Uint8Array(ee.reduce(((ee, Qe) => ee + Qe.byteLength), 0));
      let je = 0;
      for (const le of ee) Qe.set(le, je), je += le.byteLength;
      return Qe
    }
    je(43900);

    function Fe(ee, Qe, je, le) {
      const Me = ee / 1e3 + je;
      return {
        startMs: Me,
        endMs: Me + Qe / 1e3 + 1e3 / le
      }
    }
    const ge = 2,
      te = 18e5;

    function Be(ee, Qe) {
      const je = Qe[Qe.length - 1].timestampUs - ee.firstTimestampUs,
        {
          startMs: le,
          endMs: Me
        } = Fe(ee.firstTimestampUs, je, ee.epochOffsetMs, ee.fps);
      return {
        startMs: Math.round(le),
        endMs: Math.round(Me),
        width: ee.width,
        height: ee.height,
        codec: ee.codec
      }
    }
    async function ze(ee, Qe) {
      const je = [],
        le = new he(ee.containerCodec, ee.firstTimestampUs, 1 / ee.fps, ge, (ee => {
          let {
            bytes: Qe
          } = ee;
          je.push(Qe)
        }));
      for (const Me of Qe) le.addData(Me.data, Me.key ? "key" : "delta", Me.timestampUs, ee.decoderConfig);
      return await le.finish(), Ge(je).buffer
    }

    function Le(ee, Qe, je) {
      var le;
      const Me = null === (le = ee.videoProgress) || void 0 === le ? void 0 : le.find((ee => ee.segmentId === Qe));
      return void 0 !== Me && (null === je || Me.partsLanded > je.partsLanded) ? Me : je
    }
    const Te = 6e5;
    async function Ue(ee, Qe) {
      const je = {
        recordingId: Qe.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ee.nowMs() > ee.lateUploadUntilMs(Qe) - Te) return {
        ...je,
        outcome: "expired"
      };
      const le = new Set;
      let Me;
      try {
        Me = await async function(ee, Qe, je, le) {
          const {
            partJoiner: Me
          } = Qe;
          if (void 0 === Me) return je;
          const ae = ee.nowMs() > Qe.manifest.endedAtMs + te,
            Re = new Map;
          for (const {
              header: Ye,
              sequence: re,
              progress: oe
            }
            of je.video)
            if (null !== re && null === Le(Qe, Ye.segmentId, oe)) {
              let Qe;
              try {
                Qe = await ee.releaseJoined(Me, re)
              } catch (ne) {
                if (!ae) {
                  le.add(Ye.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${re} in time; uploading it from the journal.`, ne), Qe = null
              }
              null !== Qe && Re.set(Ye.segmentId, Qe)
            } return {
            ...je,
            joined: Re
          }
        }(ee, Qe, await ee.store.read(Qe), le)
      } catch (ve) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Qe.recordingId}; trying again later.`, ve), {
          ...je,
          outcome: "retryLater"
        }
      }
      const ae = [],
        Re = {
          ...Qe.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Me.dom.length + Me.domTails.length > 0 ? {
            domSegments: ae
          } : {}
        },
        ne = () => Re.videoSegments.length + Re.telemetrySegments.length + ae.length > 0,
        Ye = function(ee, Qe) {
          let je = ee.video.reduce(((ee, Qe) => {
            let {
              sequence: je
            } = Qe;
            return null === je ? ee : Math.max(ee, je + 1)
          }), Qe.nextVideoSequence);
          return {
            segments: [...ee.video].sort(((ee, Qe) => ee.header.segmentId - Qe.header.segmentId)).map((le => {
              var Me, ae, Re;
              let {
                header: ne,
                sequence: Ye,
                progress: re,
                chunks: oe
              } = le;
              const Ke = Le(Qe, ne.segmentId, re),
                ie = null === (Me = ee.joined) || void 0 === Me ? void 0 : Me.get(ne.segmentId),
                Ae = null !== Ye && void 0 !== ie ? {
                  sequence: Ye,
                  ...ie.meta
                } : null !== Ye && null !== Ke ? {
                  sequence: Ye,
                  ...Ke.meta,
                  startMs: Math.round(Ke.meta.startMs),
                  endMs: Math.round(Ke.meta.endMs),
                  parts: Ke.partsLanded
                } : null,
                we = null !== (ae = null !== (Re = null === ie || void 0 === ie ? void 0 : ie.completeUntilUs) && void 0 !== Re ? Re : null === Ke || void 0 === Ke ? void 0 : Ke.completeUntilUs) && void 0 !== ae ? ae : null,
                fe = function(ee) {
                  const Qe = [...ee].sort(((ee, Qe) => ee.index - Qe.index)),
                    je = [];
                  for (const le of Qe) {
                    if (0 === je.length ? !le.key : le.index !== je[0].index + je.length) break;
                    je.push(le)
                  }
                  return je
                }(null === we ? oe : oe.filter((ee => ee.timestampUs >= we))),
                Ne = 0 === fe.length ? null : {
                  sequence: je++,
                  header: {
                    ...ne,
                    firstTimestampUs: fe[0].timestampUs
                  },
                  chunks: fe
                };
              return {
                segmentId: ne.segmentId,
                landed: Ae,
                tail: Ne
              }
            })),
            nextSequence: je
          }
        }(Me, Qe),
        re = function(ee, Qe) {
          var je;
          let le = ee.dom.reduce(((ee, Qe) => {
            let {
              sequence: je
            } = Qe;
            return Math.max(ee, je + 1)
          }), null !== (je = Qe.nextDomSequence) && void 0 !== je ? je : 0);
          const Me = [...ee.domTails].sort(((ee, Qe) => ee.chunkIndex - Qe.chunkIndex || ee.fromChar - Qe.fromChar)),
            ae = [];
          for (const Re of Me) {
            const ee = ae[ae.length - 1],
              Qe = (null === ee || void 0 === ee ? void 0 : ee.chunkIndex) === Re.chunkIndex;
            Re.fromChar === (Qe ? ee.text.length : 0) && (Qe ? (ee.text += Re.text, ee.last = Re) : ae.push({
              chunkIndex: Re.chunkIndex,
              sequence: le++,
              text: Re.text,
              last: Re
            }))
          }
          return {
            tails: ae,
            nextSequence: le
          }
        }(Me, Qe),
        oe = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Ke = !1;
      const ie = async () => {
        if (0 !== oe.timelineUuids.length) try {
          await ee.store.forgetSent(Qe, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: oe.timelineUuids
          })
        } catch (ve) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Qe.recordingId} from its journal.`, ve)
        }
      }, Ae = async Me => {
        let ae = !1;
        if (ne()) {
          const ne = await Pe(ee, Qe, Re);
          if ("retryLater" === Me && "uploaded" === ne) {
            ae = !0;
            try {
              var Ke;
              const je = re.tails.find((ee => {
                  let {
                    chunkIndex: Qe
                  } = ee;
                  return !oe.domTailChunks.includes(Qe)
                })),
                le = null !== (Ke = null === je || void 0 === je ? void 0 : je.sequence) && void 0 !== Ke ? Ke : re.nextSequence;
              await ee.store.forgetSent({
                ...Qe,
                nextVideoSequence: Ye.nextSequence,
                nextDomSequence: le
              }, oe)
            } catch (ve) {
              console.warn(`Session replay couldn't drop what it sent of ${Qe.recordingId} from its journal.`, ve)
            }
          }
          if ("refused" === ne && le.size > 0) return {
            ...je,
            outcome: "refused"
          }
        }
        return "retryLater" !== Me || ae || await ie(), {
          ...je,
          outcome: Me
        }
      };
      for (const {
          segmentId: we,
          landed: Pe,
          tail: Se
        }
        of Ye.segments)
        if (!le.has(we)) {
          if (null !== Pe && Re.videoSegments.push(Pe), null !== Se) {
            const le = await Ne(ee, Qe, {
              kind: "video",
              sequence: Se.sequence,
              contentType: "video/mp4",
              bytes: () => ee.mux(Se.header, Se.chunks)
            });
            if ("retryLater" === le) return await Ae(le);
            "refused" === le ? Ke = !0 : (Re.videoSegments.push({
              sequence: Se.sequence,
              ...Be(Se.header, Se.chunks)
            }), je.videoSegments++)
          }
          oe.videoSegmentIds.push(we)
        } const fe = [...Me.telemetry].sort(((ee, Qe) => ee.sequence - Qe.sequence));
      for (const we of fe) {
        const le = we.landed ? "uploaded" : await Ne(ee, Qe, {
          kind: "telemetry",
          sequence: we.sequence,
          contentType: "application/octet-stream",
          bytes: async () => we.bytes
        });
        if ("retryLater" === le) return await Ae(le);
        oe.telemetrySequences.push(we.sequence), "refused" !== le ? (Re.telemetrySegments.push({
          sequence: we.sequence,
          startMs: Math.round(we.startMs),
          endMs: Math.round(we.endMs)
        }), je.telemetrySegments++) : Ke = !0
      }
      const me = [...Me.dom].sort(((ee, Qe) => ee.sequence - Qe.sequence));
      for (const {
          sequence: we,
          chunk: Pe,
          bytes: Se
        }
        of me) {
        const le = null === Se ? "uploaded" : await Ne(ee, Qe, {
          kind: "dom",
          sequence: we,
          contentType: "application/octet-stream",
          bytes: async () => Se
        });
        if ("retryLater" === le) return await Ae(le);
        oe.domSequences.push(we), ae.push({
          sequence: we,
          ...Pe
        }), "uploaded" === le && je.domSegments++
      }
      for (const {
          chunkIndex: we,
          sequence: Pe,
          text: Se,
          last: he
        }
        of re.tails) {
        let le;
        const Me = await Ne(ee, Qe, {
          kind: "dom",
          sequence: Pe,
          contentType: "application/octet-stream",
          bytes: async () => (le = await ee.packDom(Se), le.bytes.buffer)
        });
        if ("retryLater" === Me) return await Ae(Me);
        if (oe.domTailChunks.push(we), "refused" === Me) {
          Ke = !0;
          continue
        }
        const {
          bytes: Re,
          inflatedBytes: ne
        } = le, {
          startMs: Ye,
          endMs: re,
          summary: ie
        } = he;
        ae.push({
          sequence: Pe,
          startMs: Ye,
          endMs: re,
          byteLength: Re.byteLength,
          summary: {
            ...ie,
            size: ne
          }
        }), je.domSegments++
      }
      const pe = await async function(ee, Qe, je, le) {
        var Me;
        const ae = null === (Me = Qe.endpoints) || void 0 === Me ? void 0 : Me.timeline;
        let Re = 0;
        if (void 0 === ae || 0 === je.timeline.length) return {
          outcome: "done",
          sentEvents: Re
        };
        const ne = [...je.timeline].sort(((ee, Qe) => ee.event.timestampMs - Qe.event.timestampMs)).map((ee => {
            let {
              event: Qe
            } = ee;
            return Qe
          })),
          Ye = (0, we.e)(Qe.uploadToken, ne, ae, ee.nowMs());
        for (const [re, oe] of Ye.entries()) {
          if (!ee.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Re
          };
          const Qe = await ee.postTimeline(ae.url, {
            ...oe,
            sentAtMs: ee.nowMs()
          });
          if ("retryLater" === Qe) return {
            outcome: Qe,
            sentEvents: Re
          };
          if ("refused" === Qe) {
            for (const {
                uuid: ee
              }
              of Ye.slice(re).flatMap((ee => ee.events))) le.timelineUuids.push(ee);
            return {
              outcome: "done",
              sentEvents: Re
            }
          }
          for (const {
              uuid: ee
            }
            of oe.events) le.timelineUuids.push(ee);
          "uploaded" === Qe && (Re += oe.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Re
        }
      }(ee, Qe, Me, oe);
      if (je.timelineEvents = pe.sentEvents, le.size > 0 || "retryLater" === pe.outcome) return await Ae("retryLater");
      if (!ne()) return Ke ? {
        ...je,
        outcome: "refused"
      } : pe.sentEvents > 0 ? {
        ...je,
        outcome: "uploaded"
      } : je;
      const ce = await Pe(ee, Qe, Re);
      return "retryLater" === ce && await ie(), {
        ...je,
        outcome: ce
      }
    }
    var qe = je(43932),
      Je = je(43948);
    async function We() {
      const ee = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ie.e.supported || void 0 === ee) return;
      const Qe = new ie.e,
        je = new qe.b,
        Ye = new ae.d,
        re = await async function(ee) {
          const Qe = [];
          for (const le of await ee.store.listRecordings()) {
            let Me = {
              recordingId: le.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ee.withLock(le.recordingId, (async () => {
                const Qe = (await ee.store.listRecordings()).find((ee => {
                  let {
                    recordingId: Qe
                  } = ee;
                  return Qe === le.recordingId
                }));
                if (void 0 !== Qe) {
                  try {
                    Me = await Ue(ee, Qe)
                  } catch (je) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${le.recordingId}; forgetting it.`, je), Me = {
                      ...Me,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Me.outcome && await ee.store.deleteRecording(le.recordingId)
                } else Me = {
                  ...Me,
                  outcome: "nothing"
                }
              }))
            } catch (je) {
              console.warn(`Session replay couldn't forget ${le.recordingId}'s journal.`, je)
            }
            Qe.push(Me)
          }
          return Qe
        }({
          store: Qe,
          transportFor: ee => {
            var Qe;
            return new Je.f((null !== (Qe = ee.endpoints) && void 0 !== Qe ? Qe : (0, ne.b)()).segmentUploadUrl, {
              relay: je.for(ee)
            })
          },
          postManifest: (ee, Qe) => {
            var je;
            return (0, Ke.e)((null !== (je = ee.endpoints) && void 0 !== je ? je : (0, ne.b)()).manifestUrl, Qe)
          },
          withLock: async (Qe, je) => {
            await ee.request((0, Ae.t)(Qe), {
              ifAvailable: !0
            }, (async ee => {
              null !== ee && await je()
            }))
          },
          postTimeline: we.b,
          mux: ze,
          packDom: ee => Ye.pack(ee).catch((() => (0, Re.d)(ee))),
          releaseJoined: oe,
          nowMs: Date.now,
          lateUploadUntilMs: ee => {
            var Qe;
            return null !== (Qe = ee.lateUploadUntilMs) && void 0 !== Qe ? Qe : ee.expiresAtMs + le.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Ye.close()
        }));
      for (const le of re) "live" !== le.outcome && console.info(`Session replay: ${le.outcome} what an earlier page load left of ${le.recordingId} (${le.videoSegments} video, ${le.telemetrySegments} telemetry, ${le.domSegments} page recording, ${le.timelineEvents} timeline events).`);
      0 === (await Qe.listRecordings()).length && Me.i.removeItem(Ae.n)
    }
  },
  44e3: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      c: () => ne,
      e: () => Re
    });
    var le = je(43917),
      Me = je(1441);
    const ae = 3e4;

    function Re(ee, Qe, je, Me) {
      const ae = (0, le.k)(JSON.stringify({
          uploadToken: ee,
          sentAtMs: Me,
          events: []
        })),
        Re = [];
      let ne = [],
        Ye = ae;
      for (const re of Qe) {
        const Qe = (0, le.k)(JSON.stringify(re)) + 1;
        ne.length > 0 && (ne.length >= je.maxEvents || Ye + Qe > je.maxBodyBytes) && (Re.push({
          uploadToken: ee,
          sentAtMs: Me,
          events: ne
        }), ne = [], Ye = ae), ne.push(re), Ye += Qe
      }
      return ne.length > 0 && Re.push({
        uploadToken: ee,
        sentAtMs: Me,
        events: ne
      }), Re
    }
    async function ne(ee) {
      if (!ee.ok) return {
        outcome: 408 === ee.status || 429 === ee.status || ee.status >= 500 ? "retryLater" : "dropped"
      };
      const Qe = await ee.json();
      return "rejected" in Qe ? {
        outcome: Qe.retryable ? "retryLater" : "refused",
        reason: Qe.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ye(ee, Qe, je) {
      const le = (0, Me.A)(ae);
      try {
        const ae = await fetch(ee, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Qe),
            signal: void 0 === je ? le : (0, Me.p)([le, je])
          }),
          {
            outcome: Re,
            reason: Ye
          } = await ne(ae);
        return "refused" === Re || "dropped" === Re ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ye&&void 0!==Ye?Ye:ae.status}`), Re) : "sent" === Re ? "uploaded" : "retryLater"
      } catch (Re) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Re), "retryLater"
      }
    }
  },
  44088: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);