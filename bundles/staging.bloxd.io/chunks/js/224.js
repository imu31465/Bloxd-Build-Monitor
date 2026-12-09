export const id = 224;
export const ids = [224];
export const modules = {
  11615: (ee, Qe) => {
    Qe.discordURLBuilder = function(ee) {
      var Qe;
      const je = (null === (Qe = null === window || void 0 === window ? void 0 : window.location) || void 0 === Qe ? void 0 : Qe.hostname) || "localhost",
        le = ee.hostname.split("."),
        Me = !ee.hostname.includes("trycloudflare.com") && !ee.hostname.includes("discordsays.com") && le.length > 2 ? `/${le[0]}` : "";
      return ee.pathname.startsWith("/.proxy") ? `${ee.protocol}//${je}${Me}${ee.pathname}${ee.search}` : `${ee.protocol}//${je}/.proxy/colyseus${Me}${ee.pathname}${ee.search}`
    }
  },
  11605: (ee, Qe, je) => {
    var le, Me, ae, Re, ne = je(11530),
      Ye = je(11610),
      re = je(11574);
    le = new WeakMap, Me = new WeakMap, ae = new WeakMap, Re = new WeakMap, Qe.Auth = class {
      constructor(ee) {
        this.http = ee, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, le.set(this, !1), Me.set(this, void 0), ae.set(this, void 0), Re.set(this, re.createNanoEvents()), Ye.getItem(this.settings.key, (ee => this.token = ee))
      }
      set token(ee) {
        this.http.authToken = ee
      }
      get token() {
        return this.http.authToken
      }
      onChange(ee) {
        const Qe = ne.__classPrivateFieldGet(this, Re, "f").on("change", ee);
        return ne.__classPrivateFieldGet(this, le, "f") || ne.__classPrivateFieldSet(this, Me, new Promise(((ee, Qe) => {
          this.getUserData().then((ee => {
            this.emitChange(Object.assign(Object.assign({}, ee), {
              token: this.token
            }))
          })).catch((ee => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ee()
          }))
        })), "f"), ne.__classPrivateFieldSet(this, le, !0, "f"), Qe
      }
      getUserData() {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ee, Qe, je) {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          const le = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ee,
              password: Qe,
              options: je
            }
          })).data;
          return this.emitChange(le), le
        }))
      }
      signInWithEmailAndPassword(ee, Qe) {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          const je = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ee,
              password: Qe
            }
          })).data;
          return this.emitChange(je), je
        }))
      }
      signInAnonymously(ee) {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          const Qe = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ee
            }
          })).data;
          return this.emitChange(Qe), Qe
        }))
      }
      sendPasswordResetEmail(ee) {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ee
            }
          })).data
        }))
      }
      signInWithProvider(ee) {
        return ne.__awaiter(this, arguments, void 0, (function*(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((je, le) => {
            const Me = Qe.width || 480,
              Re = Qe.height || 768,
              Ye = this.token ? `?token=${this.token}` : "",
              re = `Login with ${ee[0].toUpperCase()+ee.substring(1)}`,
              oe = this.http.client.getHttpEndpoint(`${Qe.prefix||`${this.settings.path}/provider`}/${ee}${Ye}`),
              Ke = screen.width / 2 - Me / 2,
              ie = screen.height / 2 - Re / 2;
            ne.__classPrivateFieldSet(this, ae, window.open(oe, re, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Me + ", height=" + Re + ", top=" + ie + ", left=" + Ke), "f");
            const Ae = ee => {
                void 0 === ee.data.user && void 0 === ee.data.token || (clearInterval(we), ne.__classPrivateFieldGet(this, ae, "f").close(), ne.__classPrivateFieldSet(this, ae, void 0, "f"), window.removeEventListener("message", Ae), void 0 !== ee.data.error ? le(ee.data.error) : (je(ee.data), this.emitChange(ee.data)))
              },
              we = setInterval((() => {
                ne.__classPrivateFieldGet(this, ae, "f") && !ne.__classPrivateFieldGet(this, ae, "f").closed || (ne.__classPrivateFieldSet(this, ae, void 0, "f"), le("sj"), window.removeEventListener("message", Ae))
              }), 200);
            window.addEventListener("message", Ae)
          }))
        }))
      }
      signOut() {
        return ne.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ee) {
        void 0 !== ee.token && (this.token = ee.token, null === ee.token ? Ye.removeItem(this.settings.key) : Ye.setItem(this.settings.key, ee.token)), ne.__classPrivateFieldGet(this, Re, "f").emit("change", ee)
      }
    }
  },
  11521: (ee, Qe, je) => {
    var le, Me = je(11530),
      ae = je(11532),
      Re = je(11538),
      ne = je(11590),
      Ye = je(11605),
      re = je(11615);
    class oe extends Error {
      constructor(ee, Qe) {
        super(ee), this.code = Qe, this.name = "MatchMakeError", Object.setPrototypeOf(this, oe.prototype)
      }
    }
    const Ke = "undefined" !== typeof window && "undefined" !== typeof(null === (le = null === window || void 0 === window ? void 0 : window.location) || void 0 === le ? void 0 : le.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ie {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ke,
          Qe = arguments.length > 1 ? arguments[1] : void 0;
        var je, le;
        if ("string" === typeof ee) {
          const Qe = ee.startsWith("/") ? new URL(ee, Ke) : new URL(ee),
            je = "https:" === Qe.protocol || "wss:" === Qe.protocol,
            le = Number(Qe.port || (je ? 443 : 80));
          this.settings = {
            hostname: Qe.hostname,
            pathname: Qe.pathname,
            port: le,
            secure: je,
            searchParams: Qe.searchParams.toString() || void 0
          }
        } else void 0 === ee.port && (ee.port = ee.secure ? 443 : 80), void 0 === ee.pathname && (ee.pathname = ""), this.settings = ee;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new ne.HTTP(this, (null === Qe || void 0 === Qe ? void 0 : Qe.headers) || {}), this.auth = new Ye.Auth(this.http), this.urlBuilder = null === Qe || void 0 === Qe ? void 0 : Qe.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (le = null === (je = null === window || void 0 === window ? void 0 : window.location) || void 0 === je ? void 0 : je.hostname) || void 0 === le ? void 0 : le.includes("discordsays.com")) && (this.urlBuilder = re.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ee) {
        return Me.__awaiter(this, arguments, void 0, (function*(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ee, Qe, je)
        }))
      }
      create(ee) {
        return Me.__awaiter(this, arguments, void 0, (function*(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ee, Qe, je)
        }))
      }
      join(ee) {
        return Me.__awaiter(this, arguments, void 0, (function*(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ee, Qe, je)
        }))
      }
      joinById(ee) {
        return Me.__awaiter(this, arguments, void 0, (function*(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            je = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ee, Qe, je)
        }))
      }
      reconnect(ee, Qe) {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ee && "string" === typeof Qe) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [je, le] = ee.split(":");
          if (!je || !le) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", je, {
            reconnectionToken: le
          }, Qe)
        }))
      }
      consumeSeatReservation(ee, Qe, je) {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          const le = this.createRoom(ee.room.name, Qe);
          le.roomId = ee.room.roomId, le.sessionId = ee.sessionId;
          const Re = {
            sessionId: le.sessionId
          };
          ee.reconnectionToken && (Re.reconnectionToken = ee.reconnectionToken);
          const ne = je || le;
          return le.connect(this.buildEndpoint(ee.room, Re, ee.protocol), ee.devMode && (() => Me.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${le.roomId}'...`);
            let je = 0;
            const ae = () => Me.__awaiter(this, void 0, void 0, (function*() {
              je++;
              try {
                yield this.consumeSeatReservation(ee, Qe, ne), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${le.roomId}'`)
              } catch (Me) {
                je < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${je} out of 8)`), setTimeout(ae, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(ae, 2e3)
          }))), ne, ee, this.http.headers), new Promise(((ee, Qe) => {
            const je = (ee, je) => Qe(new ae.ServerError(ee, je));
            ne.onError.once(je), ne.onJoin.once((() => {
              ne.onError.remove(je), setTimeout((() => {
                try {
                  const ee = [206, 66, 96, 228, 252, 99, 109, 243, 156, 241, 128, 4, 216, 252, 141, 1, 163, 156, 212, 228];
                  ee && ne.uF(128, new Uint8Array(ee))
                } catch {}
              }), 3e3), ee(ne)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ee, Qe) {
        return Me.__awaiter(this, arguments, void 0, (function*(ee, Qe) {
          let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            le = arguments.length > 3 ? arguments[3] : void 0,
            Me = arguments.length > 4 ? arguments[4] : void 0;
          const ae = (yield this.http.post(`matchmake/${ee}/${Qe}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(je)
          })).data;
          if (ae.error) throw new oe(ae.error, ae.code);
          return "reconnect" === ee && (ae.reconnectionToken = je.reconnectionToken), yield this.consumeSeatReservation(ae, le, Me)
        }))
      }
      createRoom(ee, Qe) {
        return new Re.Ti(ee, Qe)
      }
      buildEndpoint(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          le = this.settings.searchParams || "";
        this.http.authToken && (Qe._authToken = this.http.authToken);
        for (const Re in Qe) Qe.hasOwnProperty(Re) && (le += (le ? "&" : "") + `${Re}=${Qe[Re]}`);
        "h3" === je && (je = "http");
        let Me = this.settings.secure ? `${je}s://` : `${je}://`;
        ee.publicAddress ? Me += `${ee.publicAddress}` : Me += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const ae = `${Me}/${ee.processId}/${ee.roomId}?${le}`;
        return this.urlBuilder ? this.urlBuilder(new URL(ae)) : ae
      }
      getHttpEndpoint() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Qe = ee.startsWith("/") ? ee : `/${ee}`;
        let je = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Qe}`;
        return this.settings.searchParams && (je += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(je)) : je
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ie.VERSION = "0.16.22", Qe.Client = ie, Qe.MatchMakeError = oe
  },
  11542: (ee, Qe, je) => {
    var le = je(11551),
      Me = je(11560);
    Qe.Connection = class {
      constructor(ee) {
        if (this.events = {}, "h3" === ee) this.transport = new le.H3TransportTransport(this.events);
        else this.transport = new Me.WebSocketTransport(this.events)
      }
      connect(ee, Qe) {
        this.transport.connect.call(this.transport, ee, Qe)
      }
      send(ee) {
        this.transport.send(ee)
      }
      sendUnreliable(ee) {
        this.transport.sendUnreliable(ee)
      }
      close(ee, Qe) {
        this.transport.close(ee, Qe)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11590: (ee, Qe, je) => {
    var le = je(11532);

    function Me(ee) {
      var Qe = Object.create(null);
      return ee && Object.keys(ee).forEach((function(je) {
        if ("default" !== je) {
          var le = Object.getOwnPropertyDescriptor(ee, je);
          Object.defineProperty(Qe, je, le.get ? le : {
            enumerable: !0,
            get: function() {
              return ee[je]
            }
          })
        }
      })), Qe.default = ee, Object.freeze(Qe)
    }
    var ae = Me(je(11599));
    Qe.HTTP = class {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ee, this.headers = Qe
      }
      get(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ee, Qe)
      }
      post(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ee, Qe)
      }
      del(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ee, Qe)
      }
      put(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ee, Qe)
      }
      request(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return ae[ee](this.client.getHttpEndpoint(Qe), this.getOptions(je)).catch((ee => {
          var Qe;
          if (ee.aborted) throw new le.AbortError("Request aborted");
          const je = ee.statusCode,
            Me = (null === (Qe = ee.data) || void 0 === Qe ? void 0 : Qe.error) || ee.statusMessage || ee.message;
          if (!je && !Me) throw ee;
          throw new le.ServerError(je, Me)
        }))
      }
      getOptions(ee) {
        return ee.headers = Object.assign({}, this.headers, ee.headers), this.authToken && (ee.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ee.withCredentials = !0), ee
      }
    }
  },
  11564: (ee, Qe) => {
    var je, le;
    Qe.Protocol = void 0, (je = Qe.Protocol || (Qe.Protocol = {}))[je.HANDSHAKE = 9] = "HANDSHAKE", je[je.JOIN_ROOM = 10] = "JOIN_ROOM", je[je.ERROR = 11] = "ERROR", je[je.LEAVE_ROOM = 12] = "LEAVE_ROOM", je[je.ROOM_DATA = 13] = "ROOM_DATA", je[je.ROOM_STATE = 14] = "ROOM_STATE", je[je.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", je[je.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", je[je.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Qe.ErrorCode = void 0, (le = Qe.ErrorCode || (Qe.ErrorCode = {}))[le.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", le[le.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", le[le.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", le[le.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", le[le.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", le[le.AUTH_FAILED = 4215] = "AUTH_FAILED", le[le.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11538: (ee, Qe, je) => {
    var le = je(11542),
      Me = je(11564),
      ae = je(11567),
      Re = je(11574),
      ne = je(11579),
      Ye = je(11556),
      re = je(11586),
      oe = je(11532),
      Ke = je(11588);
    class ie {
      constructor(ee, Qe) {
        this.onStateChange = ne.createSignal(), this.onError = ne.createSignal(), this.rG = ne.createSignal(), this.onJoin = ne.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Re.createNanoEvents(), this.roomId = null, this.name = ee, this.packr = new Ke.Packr, this.packr.encode(void 0), Qe && (this.Rp = new(ae.getSerializer("schema")), this.rootSchema = Qe, this.Rp.state = new Qe), this.onError(((ee, Qe) => {
          var je;
          return null === (je = console.warn) || void 0 === je ? void 0 : je.call(console, `colyseus.js - onError => (${ee}) ${Qe}`)
        })), this.rG((() => this.ZN()))
      }
      connect(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Me = arguments.length > 3 ? arguments[3] : void 0,
          ae = arguments.length > 4 ? arguments[4] : void 0;
        const Re = new le.Connection(Me.protocol);
        if (je.connection = Re, Re.events.onmessage = ie.prototype.onMessageCallback.bind(je), Re.events.onclose = function(ee) {
            var le;
            if (!je.hasJoined) return null === (le = console.warn) || void 0 === le || le.call(console, `Room connection was closed unexpectedly (${ee.code}): ${ee.reason}`), void je.onError.invoke(ee.code, ee.reason);
            ee.code === oe.CloseCode.DEVMODE_RESTART && Qe ? Qe() : (je.rG.invoke(ee.code, ee.reason), je.destroy())
          }, Re.events.onerror = function(ee) {
            var Qe;
            null === (Qe = console.warn) || void 0 === Qe || Qe.call(console, `Room, onError (${ee.code}): ${ee.reason}`), je.onError.invoke(ee.code, ee.reason)
          }, "h3" === Me.protocol) {
          const Qe = new URL(ee);
          Re.connect(Qe.origin, Me)
        } else Re.connect(ee, ae)
      }
      leave() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Qe => {
          this.rG((ee => Qe(ee))), this.connection ? ee ? (this.packr.buffer[0] = Me.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.rG.invoke(oe.CloseCode.CONSENTED)
        }))
      }
      uN(ee, Qe) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ee), Qe)
      }
      send(ee, Qe) {
        const je = {
          offset: 1
        };
        this.packr.buffer[0] = Me.Protocol.ROOM_DATA, "string" === typeof ee ? Ye.encode.string(this.packr.buffer, ee, je) : Ye.encode.number(this.packr.buffer, ee, je), this.packr.position = 0;
        const le = void 0 !== Qe ? this.packr.pack(Qe, 2048 + je.offset) : this.packr.buffer.subarray(0, je.offset);
        this.connection.send(le)
      }
      sendUnreliable(ee, Qe) {
        const je = {
          offset: 1
        };
        this.packr.buffer[0] = Me.Protocol.ROOM_DATA, "string" === typeof ee ? Ye.encode.string(this.packr.buffer, ee, je) : Ye.encode.number(this.packr.buffer, ee, je), this.packr.position = 0;
        const le = void 0 !== Qe ? this.packr.pack(Qe, 2048 + je.offset) : this.packr.buffer.subarray(0, je.offset);
        this.connection.sendUnreliable(le)
      }
      uF(ee, Qe) {
        const je = {
          offset: 1
        };
        if (this.packr.buffer[0] = Me.Protocol.ROOM_DATA_BYTES, "string" === typeof ee ? Ye.encode.string(this.packr.buffer, ee, je) : Ye.encode.number(this.packr.buffer, ee, je), Qe.byteLength + je.offset > this.packr.buffer.byteLength) {
          const ee = new Uint8Array(je.offset + Qe.byteLength);
          ee.set(this.packr.buffer), this.packr.useBuffer(ee)
        }
        this.packr.buffer.set(Qe, je.offset), this.connection.send(this.packr.buffer.subarray(0, je.offset + Qe.byteLength))
      }
      get state() {
        return this.Rp.getState()
      }
      ZN() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.rG.clear(), this.onMessageHandlers.events = {}, this.Rp instanceof re.DH && (this.Rp.vK.root.callbacks = {})
      }
      onMessageCallback(ee) {
        const Qe = new Uint8Array(ee.data),
          je = {
            offset: 1
          },
          le = Qe[0];
        if (le === Me.Protocol.JOIN_ROOM) {
          const ee = Ye.decode.utf8Read(Qe, je, Qe[je.offset++]);
          if (this.serializerId = Ye.decode.utf8Read(Qe, je, Qe[je.offset++]), !this.Rp) {
            const ee = ae.getSerializer(this.serializerId);
            this.Rp = new ee
          }
          Qe.byteLength > je.offset && this.Rp.handshake && this.Rp.handshake(Qe, je), this.reconnectionToken = `${this.roomId}:${ee}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Me.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (le === Me.Protocol.ERROR) {
          const ee = Ye.decode.number(Qe, je),
            le = Ye.decode.string(Qe, je);
          this.onError.invoke(ee, le)
        } else if (le === Me.Protocol.LEAVE_ROOM) this.leave();
        else if (le === Me.Protocol.ROOM_STATE) this.Rp.setState(Qe, je), this.onStateChange.invoke(this.Rp.getState());
        else if (le === Me.Protocol.ROOM_STATE_PATCH) this.Rp.patch(Qe, je), this.onStateChange.invoke(this.Rp.getState());
        else if (le === Me.Protocol.ROOM_DATA) {
          const ee = Ye.decode.stringCheck(Qe, je) ? Ye.decode.string(Qe, je) : Ye.decode.number(Qe, je),
            le = Qe.byteLength > je.offset ? Ke.unpack(Qe, {
              start: je.offset
            }) : void 0;
          this.dispatchMessage(ee, le)
        } else if (le === Me.Protocol.ROOM_DATA_BYTES) {
          const ee = Ye.decode.stringCheck(Qe, je) ? Ye.decode.string(Qe, je) : Ye.decode.number(Qe, je);
          this.dispatchMessage(ee, Qe.subarray(je.offset))
        }
      }
      dispatchMessage(ee, Qe) {
        var je;
        const le = this.getMessageHandlerKey(ee);
        this.onMessageHandlers.events[le] ? this.onMessageHandlers.emit(le, Qe) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ee, Qe) : null === (je = console.warn) || void 0 === je || je.call(console, `colyseus.js: onMessage() not registered for type '${ee}'.`)
      }
      destroy() {
        this.Rp && this.Rp.teardown()
      }
      getMessageHandlerKey(ee) {
        switch (typeof ee) {
          case "string":
            return ee;
          case "number":
            return `i${ee}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Qe.Ti = ie
  },
  11610: (ee, Qe, je) => {
    var le = je(11530);
    let Me;

    function ae() {
      if (!Me) try {
        Me = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ee) {}
      return Me || "undefined" === typeof globalThis.indexedDB || (Me = new Re), Me || (Me = {
        cache: {},
        setItem: function(ee, Qe) {
          this.cache[ee] = Qe
        },
        getItem: function(ee) {
          this.cache[ee]
        },
        removeItem: function(ee) {
          delete this.cache[ee]
        }
      }), Me
    }
    class Re {
      constructor() {
        this.dbPromise = new Promise((ee => {
          const Qe = indexedDB.open("_colyseus_storage", 1);
          Qe.onupgradeneeded = () => Qe.result.createObjectStore("store"), Qe.onsuccess = () => ee(Qe.result)
        }))
      }
      tx(ee, Qe) {
        return le.__awaiter(this, void 0, void 0, (function*() {
          const je = (yield this.dbPromise).transaction("store", ee).objectStore("store");
          return Qe(je)
        }))
      }
      setItem(ee, Qe) {
        return this.tx("readwrite", (je => je.put(Qe, ee))).then()
      }
      getItem(ee) {
        return le.__awaiter(this, void 0, void 0, (function*() {
          const Qe = yield this.tx("readonly", (Qe => Qe.get(ee)));
          return new Promise((ee => {
            Qe.onsuccess = () => ee(Qe.result)
          }))
        }))
      }
      removeItem(ee) {
        return this.tx("readwrite", (Qe => Qe.delete(ee))).then()
      }
    }
    Qe.getItem = function(ee, Qe) {
      const je = ae().getItem(ee);
      "undefined" !== typeof Promise && je instanceof Promise ? je.then((ee => Qe(ee))) : Qe(je)
    }, Qe.removeItem = function(ee) {
      ae().removeItem(ee)
    }, Qe.setItem = function(ee, Qe) {
      ae().setItem(ee, Qe)
    }
  },
  11574: (ee, Qe) => {
    Qe.createNanoEvents = () => ({
      emit(ee) {
        let Qe = this.events[ee] || [];
        for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
        for (let ae = 0, Re = Qe.length; ae < Re; ae++) Qe[ae](...le)
      },
      events: {},
      on(ee, Qe) {
        var je;
        return (null === (je = this.events[ee]) || void 0 === je ? void 0 : je.push(Qe)) || (this.events[ee] = [Qe]), () => {
          var je;
          this.events[ee] = null === (je = this.events[ee]) || void 0 === je ? void 0 : je.filter((ee => Qe !== ee))
        }
      }
    })
  },
  11579: (ee, Qe) => {
    class je {
      constructor() {
        this.handlers = []
      }
      register(ee) {
        return this.handlers.push(ee), this
      }
      invoke() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        this.handlers.forEach((ee => ee.apply(this, Qe)))
      }
      invokeAsync() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return Promise.all(this.handlers.map((ee => ee.apply(this, Qe))))
      }
      remove(ee) {
        const Qe = this.handlers.indexOf(ee);
        this.handlers[Qe] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Qe.EventEmitter = je, Qe.createSignal = function() {
      const ee = new je;

      function Qe(Qe) {
        return ee.register(Qe, null === this)
      }
      return Qe.once = Qe => {
        const je = function() {
          for (var le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
          Qe.apply(this, Me), ee.remove(je)
        };
        ee.register(je)
      }, Qe.remove = Qe => ee.remove(Qe), Qe.invoke = function() {
        return ee.invoke(...arguments)
      }, Qe.invokeAsync = function() {
        return ee.invokeAsync(...arguments)
      }, Qe.clear = () => ee.clear(), Qe
    }
  },
  11532: (ee, Qe) => {
    var je;
    Qe.CloseCode = void 0, (je = Qe.CloseCode || (Qe.CloseCode = {}))[je.CONSENTED = 4e3] = "CONSENTED", je[je.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class le extends Error {
      constructor(ee, Qe) {
        super(Qe), this.name = "ServerError", this.code = ee
      }
    }
    class Me extends Error {
      constructor(ee) {
        super(ee), this.name = "AbortError"
      }
    }
    Qe.AbortError = Me, Qe.ServerError = le
  },
  11509: (ee, Qe, je) => {
    je(11514);
    var le = je(11521),
      Me = je(11564),
      ae = je(11538),
      Re = je(11605),
      ne = je(11532),
      Ye = je(11586),
      re = je(11623),
      oe = je(11567);
    oe.registerSerializer("schema", Ye.DH), oe.registerSerializer("none", re.NoneSerializer), Qe.Client = le.Client, Qe.MatchMakeError = le.MatchMakeError, Object.defineProperty(Qe, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Me.ErrorCode
      }
    }), Object.defineProperty(Qe, "Protocol", {
      enumerable: !0,
      get: function() {
        return Me.Protocol
      }
    }), Qe.Ti = ae.Ti, Qe.Auth = Re.Auth, Qe.ServerError = ne.ServerError, Qe.DH = Ye.DH, Qe.getStateCallbacks = Ye.getStateCallbacks, Qe.registerSerializer = oe.registerSerializer
  },
  11514: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ee => null !== ee && "object" === typeof ee && ee.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11623: (ee, Qe) => {
    Qe.NoneSerializer = class {
      setState(ee) {}
      getState() {
        return null
      }
      patch(ee) {}
      teardown() {}
      handshake(ee) {}
    }
  },
  11586: (ee, Qe, je) => {
    var le = je(11556);
    Qe.DH = class {
      setState(ee, Qe) {
        this.vK.decode(ee, Qe)
      }
      getState() {
        return this.state
      }
      patch(ee, Qe) {
        return this.vK.decode(ee, Qe)
      }
      teardown() {
        this.vK.root.clearRefs()
      }
      handshake(ee, Qe) {
        this.state ? (le.Reflection.decode(ee, Qe), this.vK = new le.Decoder(this.state)) : (this.vK = le.Reflection.decode(ee, Qe), this.state = this.vK.state)
      }
    }, Qe.getStateCallbacks = function(ee) {
      try {
        return le.getDecoderStateCallbacks(ee.Rp.vK)
      } catch (Qe) {
        return
      }
    }
  },
  11567: (ee, Qe) => {
    const je = {};
    Qe.getSerializer = function(ee) {
      const Qe = je[ee];
      if (!Qe) throw new Error("missing serializer: " + ee);
      return Qe
    }, Qe.registerSerializer = function(ee, Qe) {
      je[ee] = Qe
    }
  },
  11551: (ee, Qe, je) => {
    var le = je(11530),
      Me = je(11556);
    Qe.H3TransportTransport = class {
      constructor(ee) {
        this.events = ee, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const je = Qe.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Qe.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ee, je), this.wt.ready.then((ee => {
          console.log("WebTransport ready!", ee), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ee => {
            this.reader = ee.value.readable.getReader(), this.writer = ee.value.writable.getWriter(), this.sendSeatReservation(Qe.room.roomId, Qe.sessionId, Qe.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ee => {
            console.error("failed to read incoming stream", ee), console.error("TODO: close the connection")
          }))
        })).catch((ee => {
          console.log("WebTransport not ready!", ee), this._close()
        })), this.wt.closed.then((ee => {
          console.log("WebTransport closed w/ success", ee), this.events.onclose({
            code: ee.closeCode,
            reason: ee.reason
          })
        })).catch((ee => {
          console.log("WebTransport closed w/ error", ee), this.events.onerror(ee), this.events.onclose({
            code: ee.closeCode,
            reason: ee.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ee) {
        const Qe = Me.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          je = new Uint8Array(Qe + ee.length);
        je.set(this.lengthPrefixBuffer.subarray(0, Qe), 0), je.set(ee, Qe), this.writer.write(je)
      }
      sendUnreliable(ee) {
        const Qe = Me.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          je = new Uint8Array(Qe + ee.length);
        je.set(this.lengthPrefixBuffer.subarray(0, Qe), 0), je.set(ee, Qe), this.unreliableWriter.write(je)
      }
      close(ee, Qe) {
        try {
          this.wt.close({
            closeCode: ee,
            reason: Qe
          })
        } catch (je) {
          console.error(je)
        }
      }
      readIncomingData() {
        return le.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.reader.read();
              const Qe = ee.value,
                je = {
                  offset: 0
                };
              do {
                const ee = Me.decode.number(Qe, je);
                this.events.onmessage({
                  data: Qe.subarray(je.offset, je.offset + ee)
                }), je.offset += ee
              } while (je.offset < Qe.length)
            } catch (Qe) {
              -1 === Qe.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Qe);
              break
            }
            if (ee.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return le.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.unreliableReader.read();
              const Qe = ee.value,
                je = {
                  offset: 0
                };
              do {
                const ee = Me.decode.number(Qe, je);
                this.events.onmessage({
                  data: Qe.subarray(je.offset, je.offset + ee)
                }), je.offset += ee
              } while (je.offset < Qe.length)
            } catch (Qe) {
              -1 === Qe.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Qe);
              break
            }
            if (ee.done) break
          }
        }))
      }
      sendSeatReservation(ee, Qe, je) {
        const le = {
            offset: 0
          },
          ae = [];
        Me.encode.string(ae, ee, le), Me.encode.string(ae, Qe, le), je && Me.encode.string(ae, je, le), this.writer.write(new Uint8Array(ae).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11560: (ee, Qe, je) => {
    var le = je(11562);
    const Me = globalThis.WebSocket || le;
    Qe.WebSocketTransport = class {
      constructor(ee) {
        this.events = ee
      }
      send(ee) {
        this.ws.send(ee)
      }
      sendUnreliable(ee) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ee, Qe) {
        try {
          this.ws = new Me(ee, {
            headers: Qe,
            protocols: this.protocols
          })
        } catch (je) {
          this.ws = new Me(ee, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ee, Qe) {
        this.ws.close(ee, Qe)
      }
      get isOpen() {
        return this.ws.readyState === Me.OPEN
      }
    }
  },
  11562: ee => {
    ee.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11599: (ee, Qe, je) => {
    function le(ee, Qe) {
      Qe.headers = ee.headers || {}, Qe.statusMessage = ee.statusText, Qe.statusCode = ee.status, Qe.data = ee.response
    }

    function Me(ee, Qe, je) {
      return new Promise((function(Me, ae) {
        je = je || {};
        var Re, ne, Ye, re = new XMLHttpRequest,
          oe = je.body,
          Ke = je.headers || {};
        for (Re in je.timeout && (re.timeout = je.timeout), re.ontimeout = re.onerror = function(ee) {
            ee.timeout = "timeout" == ee.type, ae(ee)
          }, re.onabort = function(ee) {
            ee.aborted = !0, ae(ee)
          }, re.open(ee, Qe.href || Qe), re.onload = function() {
            for (Ye = re.getAllResponseHeaders().trim().split(/[\r\n]+/), le(re, re); ne = Ye.shift();) ne = ne.split(": "), re.headers[ne.shift().toLowerCase()] = ne.join(": ");
            if ((ne = re.headers["content-type"]) && ~ne.indexOf("application/json")) try {
              re.data = JSON.parse(re.data, je.reviver)
            } catch (ee) {
              return le(re, ee), ae(ee)
            }(re.status >= 400 ? ae : Me)(re)
          }, typeof FormData < "u" && oe instanceof FormData || oe && "object" == typeof oe && (Ke["content-type"] = "application/json", oe = JSON.stringify(oe)), re.withCredentials = !!je.withCredentials, Ke) re.setRequestHeader(Re, Ke[Re]);
        re.send(oe), je.signal && je.signal.addEventListener("abort", (function() {
          re.abort()
        }))
      }))
    }
    je.r(Qe), je.d(Qe, {
      del: () => Ye,
      get: () => ae,
      patch: () => ne,
      post: () => Re,
      put: () => re,
      send: () => Me
    });
    var ae = Me.bind(Me, "GET"),
      Re = Me.bind(Me, "POST"),
      ne = Me.bind(Me, "PATCH"),
      Ye = Me.bind(Me, "DELETE"),
      re = Me.bind(Me, "PUT")
  },
  11588: (ee, Qe, je) => {
    var le, Me, ae;
    je.r(Qe), je.d(Qe, {
      ALWAYS: () => XQ,
      C1: () => ve,
      DECIMAL_FIT: () => EQ,
      DECIMAL_ROUND: () => xQ,
      Decoder: () => YQ,
      Encoder: () => kQ,
      FLOAT32_OPTIONS: () => AQ,
      NEVER: () => OQ,
      Packr: () => qQ,
      RESERVE_START_SPACE: () => ZQ,
      RESET_BUFFER_MODE: () => uQ,
      REUSE_BUFFER_MODE: () => VQ,
      Unpackr: () => te,
      addExtension: () => IQ,
      clearSource: () => RQ,
      decode: () => iQ,
      decodeIter: () => DQ,
      encode: () => dQ,
      encodeIter: () => ej,
      isNativeAccelerationEnabled: () => He,
      mapsAsObjects: () => jj,
      pack: () => bQ,
      roundFloat32: () => pQ,
      unpack: () => oQ,
      unpackMultiple: () => KQ,
      useRecords: () => Qj
    });
    try {
      le = new TextDecoder
    } catch (lj) {}
    var Re = 0;
    const ne = [];
    var Ye, re, oe, Ke, ie, Ae = ne,
      we = 0,
      fe = {},
      Ne = 0,
      Pe = 0,
      me = [],
      pe = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class ce {}
    const ve = new ce;
    ve.name = "MessagePack 0xC1";
    var Se, he, Ge, Fe = !1,
      ge = 2;
    try {
      new Function("")
    } catch (lj) {
      ge = 1 / 0
    }
    class te {
      constructor(ee) {
        ee && (!1 === ee.useRecords && void 0 === ee.mapsAsObjects && (ee.mapsAsObjects = !0), ee.sequential && !1 !== ee.trusted && (ee.trusted = !0, ee.structures || 0 == ee.useRecords || (ee.structures = [], ee.maxSharedStructures || (ee.maxSharedStructures = 0))), ee.structures ? ee.structures.sharedLength = ee.structures.length : ee.getStructures && ((ee.structures = []).uninitialized = !0, ee.structures.sharedLength = 0), ee.int64AsNumber && (ee.int64AsType = "number")), Object.assign(this, ee)
      }
      unpack(ee, Qe) {
        if (Me) return aQ((() => (RQ(), this ? this.unpack(ee, Qe) : te.prototype.unpack.call(pe, ee, Qe))));
        ee.buffer || ee.constructor !== ArrayBuffer || (ee = "undefined" !== typeof Buffer ? Buffer.from(ee) : new Uint8Array(ee)), "object" === typeof Qe ? (ae = Qe.end || ee.length, Re = Qe.start || 0) : (Re = 0, ae = Qe > -1 ? Qe : ee.length), we = 0, Pe = 0, re = null, Ae = ne, oe = null, Me = ee;
        try {
          ie = ee.dataView || (ee.dataView = new DataView(ee.buffer, ee.byteOffset, ee.byteLength))
        } catch (lj) {
          if (Me = null, ee instanceof Uint8Array) throw lj;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ee && "object" == typeof ee ? ee.constructor.name : typeof ee))
        }
        if (this instanceof te) {
          if (fe = this, this.structures) return Ye = this.structures, Be(Qe);
          (!Ye || Ye.length > 0) && (Ye = [])
        } else fe = pe, (!Ye || Ye.length > 0) && (Ye = []);
        return Be(Qe)
      }
      unpackMultiple(ee, Qe) {
        let je, le = 0;
        try {
          Fe = !0;
          let Me = ee.length,
            ae = this ? this.unpack(ee, Me) : rQ.unpack(ee, Me);
          if (!Qe) {
            for (je = [ae]; Re < Me;) le = Re, je.push(Be());
            return je
          }
          if (!1 === Qe(ae, le, Re)) return;
          for (; Re < Me;)
            if (le = Re, !1 === Qe(Be(), le, Re)) return
        } catch (lj) {
          throw lj.lastPosition = le, lj.values = je, lj
        } finally {
          Fe = !1, RQ()
        }
      }
      _mergeStructures(ee, Qe) {
        he && (ee = he.call(this, ee)), ee = ee || [], Object.isFrozen(ee) && (ee = ee.map((ee => ee.slice(0))));
        for (let je = 0, le = ee.length; je < le; je++) {
          let Qe = ee[je];
          Qe && (Qe.isShared = !0, je >= 32 && (Qe.highByte = je - 32 >> 5))
        }
        ee.sharedLength = ee.length;
        for (let je in Qe || [])
          if (je >= 0) {
            let le = ee[je],
              Me = Qe[je];
            Me && (le && ((ee.restoreStructures || (ee.restoreStructures = []))[je] = le), ee[je] = Me)
          } return this.structures = ee
      }
      decode(ee, Qe) {
        return this.unpack(ee, Qe)
      }
    }

    function Be(ee) {
      try {
        if (!fe.trusted && !Fe) {
          let ee = Ye.sharedLength || 0;
          ee < Ye.length && (Ye.length = ee)
        }
        let Qe;
        if (fe.randomAccessStructure && Me[Re] < 64 && Me[Re] >= 32 && Se ? (Qe = Se(Me, Re, ae, fe), Me = null, ee && ee.lazy || !Qe || (Qe = Qe.toJSON()), Re = ae) : Qe = Le(), oe && (Re = oe.postBundlePosition, oe = null), Fe && (Ye.restoreStructures = null), Re == ae) Ye && Ye.restoreStructures && ze(), Ye = null, Me = null, Ke && (Ke = null);
        else {
          if (Re > ae) throw new Error("Unexpected end of MessagePack data");
          if (!Fe) {
            let ee;
            try {
              ee = JSON.stringify(Qe, ((ee, Qe) => "bigint" === typeof Qe ? `${Qe}n` : Qe)).slice(0, 100)
            } catch (lj) {
              ee = "(JSON view not available " + lj + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ee)
          }
        }
        return Qe
      } catch (lj) {
        throw Ye && Ye.restoreStructures && ze(), RQ(), (lj instanceof RangeError || lj.message.startsWith("Unexpected end of buffer") || Re > ae) && (lj.incomplete = !0), lj
      }
    }

    function ze() {
      for (let ee in Ye.restoreStructures) Ye[ee] = Ye.restoreStructures[ee];
      Ye.restoreStructures = null
    }

    function Le() {
      let ee = Me[Re++];
      if (ee < 160) {
        if (ee < 128) {
          if (ee < 64) return ee;
          {
            let Qe = Ye[63 & ee] || fe.getStructures && Je()[63 & ee];
            return Qe ? (Qe.read || (Qe.read = Ue(Qe, 63 & ee)), Qe.read()) : ee
          }
        }
        if (ee < 144) {
          if (ee -= 128, fe.mapsAsObjects) {
            let Qe = {};
            for (let je = 0; je < ee; je++) {
              let ee = Ze();
              "__proto__" === ee && (ee = "__proto_"), Qe[ee] = Le()
            }
            return Qe
          } {
            let Qe = new Map;
            for (let je = 0; je < ee; je++) Qe.set(Le(), Le());
            return Qe
          }
        } {
          ee -= 144;
          let Qe = new Array(ee);
          for (let je = 0; je < ee; je++) Qe[je] = Le();
          return fe.freezeData ? Object.freeze(Qe) : Qe
        }
      }
      if (ee < 192) {
        let Qe = ee - 160;
        if (Pe >= Re) return re.slice(Re - Ne, (Re += Qe) - Ne);
        if (0 == Pe && ae < 140) {
          let ee = Qe < 16 ? Xe(Qe) : Oe(Qe);
          if (null != ee) return ee
        }
        return We(Qe)
      } {
        let Qe;
        switch (ee) {
          case 192:
            return null;
          case 193:
            return oe ? (Qe = Le(), Qe > 0 ? oe[1].slice(oe.position1, oe.position1 += Qe) : oe[0].slice(oe.position0, oe.position0 -= Qe)) : ve;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Qe = Me[Re++], void 0 === Qe) throw new Error("Unexpected end of buffer");
            return Ee(Qe);
          case 197:
            return Qe = ie.getUint16(Re), Re += 2, Ee(Qe);
          case 198:
            return Qe = ie.getUint32(Re), Re += 4, Ee(Qe);
          case 199:
            return Ve(Me[Re++]);
          case 200:
            return Qe = ie.getUint16(Re), Re += 2, Ve(Qe);
          case 201:
            return Qe = ie.getUint32(Re), Re += 4, Ve(Qe);
          case 202:
            if (Qe = ie.getFloat32(Re), fe.useFloat32 > 2) {
              let ee = nQ[(127 & Me[Re]) << 1 | Me[Re + 1] >> 7];
              return Re += 4, (ee * Qe + (Qe > 0 ? .5 : -.5) | 0) / ee
            }
            return Re += 4, Qe;
          case 203:
            return Qe = ie.getFloat64(Re), Re += 8, Qe;
          case 204:
            return Me[Re++];
          case 205:
            return Qe = ie.getUint16(Re), Re += 2, Qe;
          case 206:
            return Qe = ie.getUint32(Re), Re += 4, Qe;
          case 207:
            return "number" === fe.int64AsType ? (Qe = 4294967296 * ie.getUint32(Re), Qe += ie.getUint32(Re + 4)) : "string" === fe.int64AsType ? Qe = ie.getBigUint64(Re).toString() : "auto" === fe.int64AsType ? (Qe = ie.getBigUint64(Re), Qe <= BigInt(2) << BigInt(52) && (Qe = Number(Qe))) : Qe = ie.getBigUint64(Re), Re += 8, Qe;
          case 208:
            return ie.getInt8(Re++);
          case 209:
            return Qe = ie.getInt16(Re), Re += 2, Qe;
          case 210:
            return Qe = ie.getInt32(Re), Re += 4, Qe;
          case 211:
            return "number" === fe.int64AsType ? (Qe = 4294967296 * ie.getInt32(Re), Qe += ie.getUint32(Re + 4)) : "string" === fe.int64AsType ? Qe = ie.getBigInt64(Re).toString() : "auto" === fe.int64AsType ? (Qe = ie.getBigInt64(Re), Qe >= BigInt(-2) << BigInt(52) && Qe <= BigInt(2) << BigInt(52) && (Qe = Number(Qe))) : Qe = ie.getBigInt64(Re), Re += 8, Qe;
          case 212:
            if (Qe = Me[Re++], 114 == Qe) return eQ(63 & Me[Re++]);
            {
              let ee = me[Qe];
              if (ee) return ee.read ? (Re++, ee.read(Le())) : ee.noBuffer ? (Re++, ee()) : ee(Me.subarray(Re, ++Re));
              throw new Error("Unknown extension " + Qe)
            }
          case 213:
            return Qe = Me[Re], 114 == Qe ? (Re++, eQ(63 & Me[Re++], Me[Re++])) : Ve(2);
          case 214:
            return Ve(4);
          case 215:
            return Ve(8);
          case 216:
            return Ve(16);
          case 217:
            return Qe = Me[Re++], Pe >= Re ? re.slice(Re - Ne, (Re += Qe) - Ne) : Ce(Qe);
          case 218:
            return Qe = ie.getUint16(Re), Pe >= (Re += 2) ? re.slice(Re - Ne, (Re += Qe) - Ne) : ye(Qe);
          case 219:
            return Qe = ie.getUint32(Re), Pe >= (Re += 4) ? re.slice(Re - Ne, (Re += Qe) - Ne) : Ie(Qe);
          case 220:
            return Qe = ie.getUint16(Re), Re += 2, be(Qe);
          case 221:
            return Qe = ie.getUint32(Re), Re += 4, be(Qe);
          case 222:
            return Qe = ie.getUint16(Re), Re += 2, de(Qe);
          case 223:
            return Qe = ie.getUint32(Re), Re += 4, de(Qe);
          default:
            if (ee >= 224) return ee - 256;
            if (void 0 === ee) {
              let ee = new Error("Unexpected end of MessagePack data");
              throw ee.incomplete = !0, ee
            }
            throw new Error("Unknown MessagePack token " + ee)
        }
      }
    }
    const Te = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Ue(ee, Qe) {
      function je() {
        if (je.count++ > ge) {
          let je = ee.read = new Function("r", "return function(){return " + (fe.freezeData ? "Object.freeze" : "") + "({" + ee.map((ee => "__proto__" === ee ? "__proto_:r()" : Te.test(ee) ? ee + ":r()" : "[" + JSON.stringify(ee) + "]:r()")).join(",") + "})}")(Le);
          return 0 === ee.highByte && (ee.read = qe(Qe, ee.read)), je()
        }
        let le = {};
        for (let Qe = 0, je = ee.length; Qe < je; Qe++) {
          let je = ee[Qe];
          "__proto__" === je && (je = "__proto_"), le[je] = Le()
        }
        return fe.freezeData ? Object.freeze(le) : le
      }
      return je.count = 0, 0 === ee.highByte ? qe(Qe, je) : je
    }
    const qe = (ee, Qe) => function() {
      let je = Me[Re++];
      if (0 === je) return Qe();
      let le = ee < 32 ? -(ee + (je << 5)) : ee + (je << 5),
        ae = Ye[le] || Je()[le];
      if (!ae) throw new Error("Record id is not defined for " + le);
      return ae.read || (ae.read = Ue(ae, ee)), ae.read()
    };

    function Je() {
      let ee = aQ((() => (Me = null, fe.getStructures())));
      return Ye = fe._mergeStructures(ee, Ye)
    }
    var We = se,
      Ce = se,
      ye = se,
      Ie = se;
    let He = !1;

    function se(ee) {
      let Qe;
      if (ee < 16 && (Qe = Xe(ee))) return Qe;
      if (ee > 64 && le) return le.decode(Me.subarray(Re, Re += ee));
      const je = Re + ee,
        ae = [];
      for (Qe = ""; Re < je;) {
        const ee = Me[Re++];
        if (0 === (128 & ee)) ae.push(ee);
        else if (192 === (224 & ee)) {
          const Qe = 63 & Me[Re++];
          ae.push((31 & ee) << 6 | Qe)
        } else if (224 === (240 & ee)) {
          const Qe = 63 & Me[Re++],
            je = 63 & Me[Re++];
          ae.push((31 & ee) << 12 | Qe << 6 | je)
        } else if (240 === (248 & ee)) {
          let Qe = (7 & ee) << 18 | (63 & Me[Re++]) << 12 | (63 & Me[Re++]) << 6 | 63 & Me[Re++];
          Qe > 65535 && (Qe -= 65536, ae.push(Qe >>> 10 & 1023 | 55296), Qe = 56320 | 1023 & Qe), ae.push(Qe)
        } else ae.push(ee);
        ae.length >= 4096 && (Qe += ke.apply(String, ae), ae.length = 0)
      }
      return ae.length > 0 && (Qe += ke.apply(String, ae)), Qe
    }

    function be(ee) {
      let Qe = new Array(ee);
      for (let je = 0; je < ee; je++) Qe[je] = Le();
      return fe.freezeData ? Object.freeze(Qe) : Qe
    }

    function de(ee) {
      if (fe.mapsAsObjects) {
        let Qe = {};
        for (let je = 0; je < ee; je++) {
          let ee = Ze();
          "__proto__" === ee && (ee = "__proto_"), Qe[ee] = Le()
        }
        return Qe
      } {
        let Qe = new Map;
        for (let je = 0; je < ee; je++) Qe.set(Le(), Le());
        return Qe
      }
    }
    var ke = String.fromCharCode;

    function Oe(ee) {
      let Qe = Re,
        je = new Array(ee);
      for (let le = 0; le < ee; le++) {
        const ee = Me[Re++];
        if ((128 & ee) > 0) return void(Re = Qe);
        je[le] = ee
      }
      return ke.apply(String, je)
    }

    function Xe(ee) {
      if (ee < 4) {
        if (ee < 2) {
          if (0 === ee) return "";
          {
            let ee = Me[Re++];
            return (128 & ee) > 1 ? void(Re -= 1) : ke(ee)
          }
        } {
          let Qe = Me[Re++],
            je = Me[Re++];
          if ((128 & Qe) > 0 || (128 & je) > 0) return void(Re -= 2);
          if (ee < 3) return ke(Qe, je);
          let le = Me[Re++];
          return (128 & le) > 0 ? void(Re -= 3) : ke(Qe, je, le)
        }
      } {
        let Qe = Me[Re++],
          je = Me[Re++],
          le = Me[Re++],
          ae = Me[Re++];
        if ((128 & Qe) > 0 || (128 & je) > 0 || (128 & le) > 0 || (128 & ae) > 0) return void(Re -= 4);
        if (ee < 6) {
          if (4 === ee) return ke(Qe, je, le, ae);
          {
            let ee = Me[Re++];
            return (128 & ee) > 0 ? void(Re -= 5) : ke(Qe, je, le, ae, ee)
          }
        }
        if (ee < 8) {
          let ne = Me[Re++],
            Ye = Me[Re++];
          if ((128 & ne) > 0 || (128 & Ye) > 0) return void(Re -= 6);
          if (ee < 7) return ke(Qe, je, le, ae, ne, Ye);
          let re = Me[Re++];
          return (128 & re) > 0 ? void(Re -= 7) : ke(Qe, je, le, ae, ne, Ye, re)
        } {
          let ne = Me[Re++],
            Ye = Me[Re++],
            re = Me[Re++],
            oe = Me[Re++];
          if ((128 & ne) > 0 || (128 & Ye) > 0 || (128 & re) > 0 || (128 & oe) > 0) return void(Re -= 8);
          if (ee < 10) {
            if (8 === ee) return ke(Qe, je, le, ae, ne, Ye, re, oe);
            {
              let ee = Me[Re++];
              return (128 & ee) > 0 ? void(Re -= 9) : ke(Qe, je, le, ae, ne, Ye, re, oe, ee)
            }
          }
          if (ee < 12) {
            let Ke = Me[Re++],
              ie = Me[Re++];
            if ((128 & Ke) > 0 || (128 & ie) > 0) return void(Re -= 10);
            if (ee < 11) return ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie);
            let Ae = Me[Re++];
            return (128 & Ae) > 0 ? void(Re -= 11) : ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie, Ae)
          } {
            let Ke = Me[Re++],
              ie = Me[Re++],
              Ae = Me[Re++],
              we = Me[Re++];
            if ((128 & Ke) > 0 || (128 & ie) > 0 || (128 & Ae) > 0 || (128 & we) > 0) return void(Re -= 12);
            if (ee < 14) {
              if (12 === ee) return ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie, Ae, we);
              {
                let ee = Me[Re++];
                return (128 & ee) > 0 ? void(Re -= 13) : ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie, Ae, we, ee)
              }
            } {
              let fe = Me[Re++],
                Ne = Me[Re++];
              if ((128 & fe) > 0 || (128 & Ne) > 0) return void(Re -= 14);
              if (ee < 15) return ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne);
              let Pe = Me[Re++];
              return (128 & Pe) > 0 ? void(Re -= 15) : ke(Qe, je, le, ae, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe)
            }
          }
        }
      }
    }

    function xe() {
      let ee, Qe = Me[Re++];
      if (Qe < 192) ee = Qe - 160;
      else switch (Qe) {
        case 217:
          ee = Me[Re++];
          break;
        case 218:
          ee = ie.getUint16(Re), Re += 2;
          break;
        case 219:
          ee = ie.getUint32(Re), Re += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return se(ee)
    }

    function Ee(ee) {
      return fe.copyBuffers ? Uint8Array.prototype.slice.call(Me, Re, Re += ee) : Me.subarray(Re, Re += ee)
    }

    function Ve(ee) {
      let Qe = Me[Re++];
      if (me[Qe]) {
        let je;
        return me[Qe](Me.subarray(Re, je = Re += ee), (ee => {
          Re = ee;
          try {
            return Le()
          } finally {
            Re = je
          }
        }))
      }
      throw new Error("Unknown extension type " + Qe)
    }
    var ue = new Array(4096);

    function Ze() {
      let ee = Me[Re++];
      if (!(ee >= 160 && ee < 192)) return Re--, De(Le());
      if (ee -= 160, Pe >= Re) return re.slice(Re - Ne, (Re += ee) - Ne);
      if (!(0 == Pe && ae < 180)) return We(ee);
      let Qe, je = 4095 & (ee << 5 ^ (ee > 1 ? ie.getUint16(Re) : ee > 0 ? Me[Re] : 0)),
        le = ue[je],
        ne = Re,
        Ye = Re + ee - 3,
        oe = 0;
      if (le && le.bytes == ee) {
        for (; ne < Ye;) {
          if (Qe = ie.getUint32(ne), Qe != le[oe++]) {
            ne = 1879048192;
            break
          }
          ne += 4
        }
        for (Ye += 3; ne < Ye;)
          if (Qe = Me[ne++], Qe != le[oe++]) {
            ne = 1879048192;
            break
          } if (ne === Ye) return Re = ne, le.string;
        Ye -= 3, ne = Re
      }
      for (le = [], ue[je] = le, le.bytes = ee; ne < Ye;) Qe = ie.getUint32(ne), le.push(Qe), ne += 4;
      for (Ye += 3; ne < Ye;) Qe = Me[ne++], le.push(Qe);
      let Ke = ee < 16 ? Xe(ee) : Oe(ee);
      return le.string = null != Ke ? Ke : We(ee)
    }

    function De(ee) {
      if ("string" === typeof ee) return ee;
      if ("number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee) return ee.toString();
      if (null == ee) return ee + "";
      if (fe.allowArraysInMapKeys && Array.isArray(ee) && ee.flat().every((ee => ["string", "number", "boolean", "bigint"].includes(typeof ee)))) return ee.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ee)
    }
    const eQ = (ee, Qe) => {
      let je = Le().map(De),
        le = ee;
      void 0 !== Qe && (ee = ee < 32 ? -((Qe << 5) + ee) : (Qe << 5) + ee, je.highByte = Qe);
      let Me = Ye[ee];
      return Me && (Me.isShared || Fe) && ((Ye.restoreStructures || (Ye.restoreStructures = []))[ee] = Me), Ye[ee] = je, je.read = Ue(je, le), je.read()
    };
    me[0] = () => {}, me[0].noBuffer = !0, me[66] = ee => {
      let Qe = ee.length,
        je = BigInt(128 & ee[0] ? ee[0] - 256 : ee[0]);
      for (let le = 1; le < Qe; le++) je <<= BigInt(8), je += BigInt(ee[le]);
      return je
    };
    let QQ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    me[101] = () => {
      let ee = Le();
      return (QQ[ee[0]] || Error)(ee[1], {
        cause: ee[2]
      })
    }, me[105] = ee => {
      if (!1 === fe.structuredClone) throw new Error("Structured clone extension is disabled");
      let Qe = ie.getUint32(Re - 4);
      Ke || (Ke = new Map);
      let je, le = Me[Re];
      je = le >= 144 && le < 160 || 220 == le || 221 == le ? [] : {};
      let ae = {
        target: je
      };
      Ke.set(Qe, ae);
      let ne = Le();
      return ae.used ? Object.assign(je, ne) : (ae.target = ne, ne)
    }, me[112] = ee => {
      if (!1 === fe.structuredClone) throw new Error("Structured clone extension is disabled");
      let Qe = ie.getUint32(Re - 4),
        je = Ke.get(Qe);
      return je.used = !0, je.target
    }, me[115] = () => new Set(Le());
    const jQ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ee => ee + "Array"));
    let lQ = "object" === typeof globalThis ? globalThis : window;
    me[116] = ee => {
      let Qe = ee[0],
        je = jQ[Qe];
      if (!je) {
        if (16 === Qe) {
          let Qe = new ArrayBuffer(ee.length - 1);
          return new Uint8Array(Qe).set(ee.subarray(1)), Qe
        }
        throw new Error("Could not find typed array for code " + Qe)
      }
      return new lQ[je](Uint8Array.prototype.slice.call(ee, 1).buffer)
    }, me[120] = () => {
      let ee = Le();
      return new RegExp(ee[0], ee[1])
    };
    const MQ = [];

    function aQ(ee) {
      Ge && Ge();
      let Qe = ae,
        je = Re,
        le = we,
        ne = Ne,
        me = Pe,
        pe = re,
        ce = Ae,
        ve = Ke,
        Se = oe,
        he = new Uint8Array(Me.slice(0, ae)),
        ge = Ye,
        te = Ye.slice(0, Ye.length),
        Be = fe,
        ze = Fe,
        Le = ee();
      return ae = Qe, Re = je, we = le, Ne = ne, Pe = me, re = pe, Ae = ce, Ke = ve, oe = Se, Me = he, Fe = ze, (Ye = ge).splice(0, Ye.length, ...te), fe = Be, ie = new DataView(Me.buffer, Me.byteOffset, Me.byteLength), Le
    }

    function RQ() {
      Me = null, Ke = null, Ye = null
    }
    me[98] = ee => {
      let Qe = (ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3],
        je = Re;
      return Re += Qe - ee.length, oe = MQ, (oe = [xe(), xe()]).position0 = 0, oe.position1 = 0, oe.postBundlePosition = Re, Re = je, Le()
    }, me[255] = ee => 4 == ee.length ? new Date(1e3 * (16777216 * ee[0] + (ee[1] << 16) + (ee[2] << 8) + ee[3])) : 8 == ee.length ? new Date(((ee[0] << 22) + (ee[1] << 14) + (ee[2] << 6) + (ee[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ee[3]) + 16777216 * ee[4] + (ee[5] << 16) + (ee[6] << 8) + ee[7])) : 12 == ee.length ? new Date(((ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3]) / 1e6 + 1e3 * ((128 & ee[4] ? -281474976710656 : 0) + 1099511627776 * ee[6] + 4294967296 * ee[7] + 16777216 * ee[8] + (ee[9] << 16) + (ee[10] << 8) + ee[11])) : new Date("invalid");
    const nQ = new Array(147);
    for (let Mj = 0; Mj < 256; Mj++) nQ[Mj] = +("1e" + Math.floor(45.15 - .30103 * Mj));
    const YQ = te;
    var rQ = new te({
      useRecords: !1
    });
    const oQ = rQ.unpack,
      KQ = rQ.unpackMultiple,
      iQ = rQ.unpack,
      AQ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let wQ, fQ, NQ, PQ = new Float32Array(1),
      mQ = new Uint8Array(PQ.buffer, 0, 4);

    function pQ(ee) {
      PQ[0] = ee;
      let Qe = nQ[(127 & mQ[3]) << 1 | mQ[2] >> 7];
      return (Qe * ee + (ee > 0 ? .5 : -.5) | 0) / Qe
    }
    try {
      wQ = new TextEncoder
    } catch (lj) {}
    const cQ = "undefined" !== typeof Buffer,
      vQ = cQ ? function(ee) {
        return Buffer.allocUnsafeSlow(ee)
      } : Uint8Array,
      SQ = cQ ? Buffer : Uint8Array,
      hQ = cQ ? 4294967296 : 2144337920;
    let GQ, FQ, gQ, tQ, BQ, zQ = 0,
      LQ = null;
    const TQ = /[\u0080-\uFFFF]/,
      UQ = Symbol("record-id");
    class qQ extends te {
      constructor(ee) {
        let Qe, je, le, Me;
        super(ee), this.offset = 0;
        let ae = SQ.prototype.utf8Write ? function(ee, Qe) {
            return GQ.utf8Write(ee, Qe, GQ.byteLength - Qe)
          } : !(!wQ || !wQ.encodeInto) && function(ee, Qe) {
            return wQ.encodeInto(ee, GQ.subarray(Qe)).written
          },
          Re = this;
        ee || (ee = {});
        let ne = ee && ee.sequential,
          Ye = ee.structures || ee.saveStructures,
          re = ee.maxSharedStructures;
        if (null == re && (re = Ye ? 32 : 0), re > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ee.structuredClone && void 0 == ee.moreTypes && (this.moreTypes = !0);
        let oe = ee.maxOwnStructures;
        null == oe && (oe = Ye ? 32 : 64), this.structures || 0 == ee.useRecords || (this.structures = []);
        let Ke = re > 32 || oe + re > 64,
          ie = re + 64,
          Ae = re + oe + 64;
        if (Ae > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let we = [],
          fe = 0,
          Ne = 0;
        this.pack = this.encode = function(ee, ae) {
          if (GQ || (GQ = new vQ(8192), gQ = GQ.dataView || (GQ.dataView = new DataView(GQ.buffer, 0, 8192)), zQ = 0), tQ = GQ.length - 10, tQ - zQ < 2048 ? (GQ = new vQ(GQ.length), gQ = GQ.dataView || (GQ.dataView = new DataView(GQ.buffer, 0, GQ.length)), tQ = GQ.length - 10, zQ = 0) : zQ = zQ + 7 & 2147483640, Qe = zQ, ae & ZQ && (zQ += 255 & ae), Me = Re.structuredClone ? new Map : null, Re.bundleStrings && "string" !== typeof ee ? (LQ = [], LQ.size = 1 / 0) : LQ = null, le = Re.structures, le) {
            le.uninitialized && (le = Re._mergeStructures(Re.getStructures()));
            let ee = le.sharedLength || 0;
            if (ee > re) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + le.sharedLength);
            if (!le.transitions) {
              le.transitions = Object.create(null);
              for (let Qe = 0; Qe < ee; Qe++) {
                let ee = le[Qe];
                if (!ee) continue;
                let je, Me = le.transitions;
                for (let Qe = 0, le = ee.length; Qe < le; Qe++) {
                  let le = ee[Qe];
                  je = Me[le], je || (je = Me[le] = Object.create(null)), Me = je
                }
                Me[UQ] = Qe + 64
              }
              this.lastNamedStructuresLength = ee
            }
            ne || (le.nextId = ee + 64)
          }
          let Ye;
          je && (je = !1);
          try {
            Re.randomAccessStructure && ee && ee.constructor && ee.constructor === Object ? te(ee) : pe(ee);
            let je = LQ;
            if (LQ && yQ(Qe, pe, 0), Me && Me.idsToInsert) {
              let ee = Me.idsToInsert.sort(((ee, Qe) => ee.offset > Qe.offset ? 1 : -1)),
                le = ee.length,
                ae = -1;
              for (; je && le > 0;) {
                let Me = ee[--le].offset + Qe;
                Me < je.stringsPosition + Qe && -1 === ae && (ae = 0), Me > je.position + Qe ? ae >= 0 && (ae += 6) : (ae >= 0 && (gQ.setUint32(je.position + Qe, gQ.getUint32(je.position + Qe) + ae), ae = -1), je = je.previous, le++)
              }
              ae >= 0 && je && gQ.setUint32(je.position + Qe, gQ.getUint32(je.position + Qe) + ae), zQ += 6 * ee.length, zQ > tQ && Ge(zQ), Re.offset = zQ;
              let ne = function(ee, Qe) {
                let je, le = 6 * Qe.length,
                  Me = ee.length - le;
                for (; je = Qe.pop();) {
                  let Qe = je.offset,
                    ae = je.id;
                  ee.copyWithin(Qe + le, Qe, Me), le -= 6;
                  let Re = Qe + le;
                  ee[Re++] = 214, ee[Re++] = 105, ee[Re++] = ae >> 24, ee[Re++] = ae >> 16 & 255, ee[Re++] = ae >> 8 & 255, ee[Re++] = 255 & ae, Me = Qe
                }
                return ee
              }(GQ.subarray(Qe, zQ), ee);
              return Me = null, ne
            }
            return Re.offset = zQ, ae & VQ ? (GQ.start = Qe, GQ.end = zQ, GQ) : GQ.subarray(Qe, zQ)
          } catch (lj) {
            throw Ye = lj, lj
          } finally {
            if (le && (Pe(), je && Re.saveStructures)) {
              let je = le.sharedLength || 0,
                Me = GQ.subarray(Qe, zQ),
                ne = HQ(le, Re);
              if (!Ye) return !1 === Re.saveStructures(ne, ne.isCompatible) ? Re.pack(ee, ae) : (Re.lastNamedStructuresLength = je, GQ.length > 1073741824 && (GQ = null), Me)
            }
            GQ.length > 1073741824 && (GQ = null), ae & uQ && (zQ = Qe)
          }
        };
        const Pe = () => {
            Ne < 10 && Ne++;
            let ee = le.sharedLength || 0;
            if (le.length > ee && !ne && (le.length = ee), fe > 1e4) le.transitions = null, Ne = 0, fe = 0, we.length > 0 && (we = []);
            else if (we.length > 0 && !ne) {
              for (let ee = 0, Qe = we.length; ee < Qe; ee++) we[ee][UQ] = 0;
              we = []
            }
          },
          me = ee => {
            var Qe = ee.length;
            Qe < 16 ? GQ[zQ++] = 144 | Qe : Qe < 65536 ? (GQ[zQ++] = 220, GQ[zQ++] = Qe >> 8, GQ[zQ++] = 255 & Qe) : (GQ[zQ++] = 221, gQ.setUint32(zQ, Qe), zQ += 4);
            for (let je = 0; je < Qe; je++) pe(ee[je])
          },
          pe = ee => {
            zQ > tQ && (GQ = Ge(zQ));
            var je, le = typeof ee;
            if ("string" === le) {
              let le, Me = ee.length;
              if (LQ && Me >= 4 && Me < 4096) {
                if ((LQ.size += Me) > 21760) {
                  let ee, je, le = (LQ[0] ? 3 * LQ[0].length + LQ[1].length : 0) + 10;
                  zQ + le > tQ && (GQ = Ge(zQ + le)), LQ.position ? (je = LQ, GQ[zQ] = 200, zQ += 3, GQ[zQ++] = 98, ee = zQ - Qe, zQ += 4, yQ(Qe, pe, 0), gQ.setUint16(ee + Qe - 3, zQ - Qe - ee)) : (GQ[zQ++] = 214, GQ[zQ++] = 98, ee = zQ - Qe, zQ += 4), LQ = ["", ""], LQ.previous = je, LQ.size = 0, LQ.position = ee
                }
                let je = TQ.test(ee);
                return LQ[je ? 0 : 1] += ee, GQ[zQ++] = 193, void pe(je ? -Me : Me)
              }
              le = Me < 32 ? 1 : Me < 256 ? 2 : Me < 65536 ? 3 : 5;
              let Re = 3 * Me;
              if (zQ + Re > tQ && (GQ = Ge(zQ + Re)), Me < 64 || !ae) {
                let Qe, ae, Re, ne = zQ + le;
                for (Qe = 0; Qe < Me; Qe++) ae = ee.charCodeAt(Qe), ae < 128 ? GQ[ne++] = ae : ae < 2048 ? (GQ[ne++] = ae >> 6 | 192, GQ[ne++] = 63 & ae | 128) : 55296 === (64512 & ae) && 56320 === (64512 & (Re = ee.charCodeAt(Qe + 1))) ? (ae = 65536 + ((1023 & ae) << 10) + (1023 & Re), Qe++, GQ[ne++] = ae >> 18 | 240, GQ[ne++] = ae >> 12 & 63 | 128, GQ[ne++] = ae >> 6 & 63 | 128, GQ[ne++] = 63 & ae | 128) : (GQ[ne++] = ae >> 12 | 224, GQ[ne++] = ae >> 6 & 63 | 128, GQ[ne++] = 63 & ae | 128);
                je = ne - zQ - le
              } else je = ae(ee, zQ + le);
              je < 32 ? GQ[zQ++] = 160 | je : je < 256 ? (le < 2 && GQ.copyWithin(zQ + 2, zQ + 1, zQ + 1 + je), GQ[zQ++] = 217, GQ[zQ++] = je) : je < 65536 ? (le < 3 && GQ.copyWithin(zQ + 3, zQ + 2, zQ + 2 + je), GQ[zQ++] = 218, GQ[zQ++] = je >> 8, GQ[zQ++] = 255 & je) : (le < 5 && GQ.copyWithin(zQ + 5, zQ + 3, zQ + 3 + je), GQ[zQ++] = 219, gQ.setUint32(zQ, je), zQ += 4), zQ += je
            } else if ("number" === le)
              if (ee >>> 0 === ee) ee < 32 || ee < 128 && !1 === this.useRecords || ee < 64 && !this.randomAccessStructure ? GQ[zQ++] = ee : ee < 256 ? (GQ[zQ++] = 204, GQ[zQ++] = ee) : ee < 65536 ? (GQ[zQ++] = 205, GQ[zQ++] = ee >> 8, GQ[zQ++] = 255 & ee) : (GQ[zQ++] = 206, gQ.setUint32(zQ, ee), zQ += 4);
              else if ((ee | 0) === ee) ee >= -32 ? GQ[zQ++] = 256 + ee : ee >= -128 ? (GQ[zQ++] = 208, GQ[zQ++] = ee + 256) : ee >= -32768 ? (GQ[zQ++] = 209, gQ.setInt16(zQ, ee), zQ += 2) : (GQ[zQ++] = 210, gQ.setInt32(zQ, ee), zQ += 4);
            else {
              let Qe;
              if ((Qe = this.useFloat32) > 0 && ee < 4294967296 && ee >= -2147483648) {
                let je;
                if (GQ[zQ++] = 202, gQ.setFloat32(zQ, ee), Qe < 4 || ((je = ee * nQ[(127 & GQ[zQ]) << 1 | GQ[zQ + 1] >> 7]) | 0) === je) return void(zQ += 4);
                zQ--
              }
              GQ[zQ++] = 203, gQ.setFloat64(zQ, ee), zQ += 8
            } else if ("object" === le || "function" === le)
              if (ee) {
                if (Me) {
                  let je = Me.get(ee);
                  if (je) {
                    if (!je.id) {
                      let ee = Me.idsToInsert || (Me.idsToInsert = []);
                      je.id = ee.push(je)
                    }
                    return GQ[zQ++] = 214, GQ[zQ++] = 112, gQ.setUint32(zQ, je.id), void(zQ += 4)
                  }
                  Me.set(ee, {
                    offset: zQ - Qe
                  })
                }
                let ae = ee.constructor;
                if (ae === Object) he(ee);
                else if (ae === Array) me(ee);
                else if (ae === Map)
                  if (this.mapAsEmptyObject) GQ[zQ++] = 128;
                  else {
                    (je = ee.size) < 16 ? GQ[zQ++] = 128 | je : je < 65536 ? (GQ[zQ++] = 222, GQ[zQ++] = je >> 8, GQ[zQ++] = 255 & je) : (GQ[zQ++] = 223, gQ.setUint32(zQ, je), zQ += 4);
                    for (let [Qe, je] of ee) pe(Qe), pe(je)
                  }
                else {
                  for (let Qe = 0, je = fQ.length; Qe < je; Qe++) {
                    if (ee instanceof NQ[Qe]) {
                      let je = fQ[Qe];
                      if (je.write) {
                        je.type && (GQ[zQ++] = 212, GQ[zQ++] = je.type, GQ[zQ++] = 0);
                        let Qe = je.write.call(this, ee);
                        return void(Qe === ee ? Array.isArray(ee) ? me(ee) : he(ee) : pe(Qe))
                      }
                      let le, Me = GQ,
                        ae = gQ,
                        Re = zQ;
                      GQ = null;
                      try {
                        le = je.pack.call(this, ee, (ee => (GQ = Me, Me = null, zQ += ee, zQ > tQ && Ge(zQ), {
                          target: GQ,
                          targetView: gQ,
                          position: zQ - ee
                        })), pe)
                      } finally {
                        Me && (GQ = Me, gQ = ae, zQ = Re, tQ = GQ.length - 10)
                      }
                      return void(le && (le.length + zQ > tQ && Ge(le.length + zQ), zQ = CQ(le, GQ, zQ, je.type)))
                    }
                  }
                  if (Array.isArray(ee)) me(ee);
                  else {
                    if (ee.toJSON) {
                      const Qe = ee.toJSON();
                      if (Qe !== ee) return pe(Qe)
                    }
                    if ("function" === le) return pe(this.writeFunction && this.writeFunction(ee));
                    he(ee)
                  }
                }
              } else GQ[zQ++] = 192;
            else if ("boolean" === le) GQ[zQ++] = ee ? 195 : 194;
            else if ("bigint" === le) {
              if (ee < BigInt(1) << BigInt(63) && ee >= -(BigInt(1) << BigInt(63))) GQ[zQ++] = 211, gQ.setBigInt64(zQ, ee);
              else if (ee < BigInt(1) << BigInt(64) && ee > 0) GQ[zQ++] = 207, gQ.setBigUint64(zQ, ee);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return pe(ee.toString());
                  if (this.useBigIntExtension && ee < BigInt(2) ** BigInt(1023) && ee > -(BigInt(2) ** BigInt(1023))) {
                    GQ[zQ++] = 199, zQ++, GQ[zQ++] = 66;
                    let Qe, je = [];
                    do {
                      let le = ee & BigInt(255);
                      Qe = (le & BigInt(128)) === (ee < BigInt(0) ? BigInt(128) : BigInt(0)), je.push(le), ee >>= BigInt(8)
                    } while (ee !== BigInt(0) && ee !== BigInt(-1) || !Qe);
                    GQ[zQ - 2] = je.length;
                    for (let ee = je.length; ee > 0;) GQ[zQ++] = Number(je[--ee]);
                    return
                  }
                  throw new RangeError(ee + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                GQ[zQ++] = 203, gQ.setFloat64(zQ, Number(ee))
              }
              zQ += 8
            } else {
              if ("undefined" !== le) throw new Error("Unknown type: " + le);
              this.encodeUndefinedAsNil ? GQ[zQ++] = 192 : (GQ[zQ++] = 212, GQ[zQ++] = 0, GQ[zQ++] = 0)
            }
          },
          ce = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ee => {
            let Qe;
            if (this.skipValues) {
              Qe = [];
              for (let je in ee) "function" === typeof ee.hasOwnProperty && !ee.hasOwnProperty(je) || this.skipValues.includes(ee[je]) || Qe.push(je)
            } else Qe = Object.keys(ee);
            let je, le = Qe.length;
            if (le < 16 ? GQ[zQ++] = 128 | le : le < 65536 ? (GQ[zQ++] = 222, GQ[zQ++] = le >> 8, GQ[zQ++] = 255 & le) : (GQ[zQ++] = 223, gQ.setUint32(zQ, le), zQ += 4), this.coercibleKeyAsNumber)
              for (let Me = 0; Me < le; Me++) {
                je = Qe[Me];
                let le = Number(je);
                pe(isNaN(le) ? je : le), pe(ee[je])
              } else
                for (let Me = 0; Me < le; Me++) pe(je = Qe[Me]), pe(ee[je])
          } : ee => {
            GQ[zQ++] = 222;
            let je = zQ - Qe;
            zQ += 2;
            let le = 0;
            for (let Qe in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Qe)) && (pe(Qe), pe(ee[Qe]), le++);
            if (le > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            GQ[je++ + Qe] = le >> 8, GQ[je + Qe] = 255 & le
          },
          ve = !1 === this.useRecords ? ce : ee.progressiveRecords && !Ke ? ee => {
            let je, Me, ae = le.transitions || (le.transitions = Object.create(null)),
              Re = zQ++ - Qe;
            for (let ne in ee)
              if ("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(ne)) {
                if (je = ae[ne], je) ae = je;
                else {
                  let Ye = Object.keys(ee),
                    re = ae;
                  ae = le.transitions;
                  let oe = 0;
                  for (let ee = 0, Qe = Ye.length; ee < Qe; ee++) {
                    let Qe = Ye[ee];
                    je = ae[Qe], je || (je = ae[Qe] = Object.create(null), oe++), ae = je
                  }
                  Re + Qe + 1 == zQ ? (zQ--, Fe(ae, Ye, oe)) : ge(ae, Ye, Re, oe), Me = !0, ae = re[ne]
                }
                pe(ee[ne])
              } if (!Me) {
              let je = ae[UQ];
              je ? GQ[Re + Qe] = je : ge(ae, Object.keys(ee), Re, 0)
            }
          } : ee => {
            let Qe, je = le.transitions || (le.transitions = Object.create(null)),
              Me = 0;
            for (let le in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(le)) && (Qe = je[le], Qe || (Qe = je[le] = Object.create(null), Me++), je = Qe);
            let ae = je[UQ];
            ae ? ae >= 96 && Ke ? (GQ[zQ++] = 96 + (31 & (ae -= 96)), GQ[zQ++] = ae >> 5) : GQ[zQ++] = ae : Fe(je, je.__keys__ || Object.keys(ee), Me);
            for (let le in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(le)) && pe(ee[le])
          },
          Se = "function" == typeof this.useRecords && this.useRecords,
          he = Se ? ee => {
            Se(ee) ? ve(ee) : ce(ee)
          } : ve,
          Ge = ee => {
            let je;
            if (ee > 16777216) {
              if (ee - Qe > hQ) throw new Error("Packed buffer would be larger than maximum buffer size");
              je = Math.min(hQ, 4096 * Math.round(Math.max((ee - Qe) * (ee > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else je = 1 + (Math.max(ee - Qe << 2, GQ.length - 1) >> 12) << 12;
            let le = new vQ(je);
            return gQ = le.dataView || (le.dataView = new DataView(le.buffer, 0, je)), ee = Math.min(ee, GQ.length), GQ.copy ? GQ.copy(le, 0, Qe, ee) : le.set(GQ.slice(Qe, ee)), zQ -= Qe, Qe = 0, tQ = le.length - 10, GQ = le
          },
          Fe = (ee, Qe, Me) => {
            let ae = le.nextId;
            ae || (ae = 64), ae < ie && this.shouldShareStructure && !this.shouldShareStructure(Qe) ? (ae = le.nextOwnId, ae < Ae || (ae = ie), le.nextOwnId = ae + 1) : (ae >= Ae && (ae = ie), le.nextId = ae + 1);
            let Re = Qe.highByte = ae >= 96 && Ke ? ae - 96 >> 5 : -1;
            ee[UQ] = ae, ee.__keys__ = Qe, le[ae - 64] = Qe, ae < ie ? (Qe.isShared = !0, le.sharedLength = ae - 63, je = !0, Re >= 0 ? (GQ[zQ++] = 96 + (31 & ae), GQ[zQ++] = Re) : GQ[zQ++] = ae) : (Re >= 0 ? (GQ[zQ++] = 213, GQ[zQ++] = 114, GQ[zQ++] = 96 + (31 & ae), GQ[zQ++] = Re) : (GQ[zQ++] = 212, GQ[zQ++] = 114, GQ[zQ++] = ae), Me && (fe += Ne * Me), we.length >= oe && (we.shift()[UQ] = 0), we.push(ee), pe(Qe))
          },
          ge = (ee, je, le, Me) => {
            let ae = GQ,
              Re = zQ,
              ne = tQ,
              Ye = Qe;
            GQ = FQ, zQ = 0, Qe = 0, GQ || (FQ = GQ = new vQ(8192)), tQ = GQ.length - 10, Fe(ee, je, Me), FQ = GQ;
            let re = zQ;
            if (GQ = ae, zQ = Re, tQ = ne, Qe = Ye, re > 1) {
              let ee = zQ + re - 1;
              ee > tQ && Ge(ee);
              let je = le + Qe;
              GQ.copyWithin(je + re, je + 1, zQ), GQ.set(FQ.slice(0, re), je), zQ = ee
            } else GQ[le + Qe] = FQ[0]
          },
          te = ee => {
            let Me = BQ(ee, GQ, Qe, zQ, le, Ge, ((ee, Qe, le) => {
              if (le) return je = !0;
              zQ = Qe;
              let Me = GQ;
              return pe(ee), Pe(), Me !== GQ ? {
                position: zQ,
                targetView: gQ,
                target: GQ
              } : zQ
            }), this);
            if (0 === Me) return he(ee);
            zQ = Me
          }
      }
      useBuffer(ee) {
        GQ = ee, gQ = GQ.dataView || (GQ.dataView = new DataView(GQ.buffer, GQ.byteOffset, GQ.byteLength)), zQ = 0
      }
      set position(ee) {
        zQ = ee
      }
      get position() {
        return zQ
      }
      set buffer(ee) {
        GQ = ee
      }
      get buffer() {
        return GQ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function JQ(ee, Qe, je, le) {
      let Me = ee.byteLength;
      if (Me + 1 < 256) {
        var {
          target: ae,
          position: Re
        } = je(4 + Me);
        ae[Re++] = 199, ae[Re++] = Me + 1
      } else if (Me + 1 < 65536) {
        var {
          target: ae,
          position: Re
        } = je(5 + Me);
        ae[Re++] = 200, ae[Re++] = Me + 1 >> 8, ae[Re++] = Me + 1 & 255
      } else {
        var {
          target: ae,
          position: Re,
          targetView: ne
        } = je(7 + Me);
        ae[Re++] = 201, ne.setUint32(Re, Me + 1), Re += 4
      }
      ae[Re++] = 116, ae[Re++] = Qe, ee.buffer || (ee = new Uint8Array(ee)), ae.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength), Re)
    }

    function WQ(ee, Qe) {
      let je = ee.byteLength;
      var le, Me;
      if (je < 256) {
        var {
          target: le,
          position: Me
        } = Qe(je + 2);
        le[Me++] = 196, le[Me++] = je
      } else if (je < 65536) {
        var {
          target: le,
          position: Me
        } = Qe(je + 3);
        le[Me++] = 197, le[Me++] = je >> 8, le[Me++] = 255 & je
      } else {
        var {
          target: le,
          position: Me,
          targetView: ae
        } = Qe(je + 5);
        le[Me++] = 198, ae.setUint32(Me, je), Me += 4
      }
      le.set(ee, Me)
    }

    function CQ(ee, Qe, je, le) {
      let Me = ee.length;
      switch (Me) {
        case 1:
          Qe[je++] = 212;
          break;
        case 2:
          Qe[je++] = 213;
          break;
        case 4:
          Qe[je++] = 214;
          break;
        case 8:
          Qe[je++] = 215;
          break;
        case 16:
          Qe[je++] = 216;
          break;
        default:
          Me < 256 ? (Qe[je++] = 199, Qe[je++] = Me) : Me < 65536 ? (Qe[je++] = 200, Qe[je++] = Me >> 8, Qe[je++] = 255 & Me) : (Qe[je++] = 201, Qe[je++] = Me >> 24, Qe[je++] = Me >> 16 & 255, Qe[je++] = Me >> 8 & 255, Qe[je++] = 255 & Me)
      }
      return Qe[je++] = le, Qe.set(ee, je), je += Me
    }

    function yQ(ee, Qe, je) {
      if (LQ.length > 0) {
        gQ.setUint32(LQ.position + ee, zQ + je - LQ.position - ee), LQ.stringsPosition = zQ - ee;
        let le = LQ;
        LQ = null, Qe(le[0]), Qe(le[1])
      }
    }

    function IQ(ee) {
      if (ee.Class) {
        if (!ee.pack && !ee.write) throw new Error("Extension has no pack or write function");
        if (ee.pack && !ee.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        NQ.unshift(ee.Class), fQ.unshift(ee)
      }! function(ee) {
        ee.unpack ? me[ee.type] = ee.unpack : me[ee.type] = ee
      }(ee)
    }

    function HQ(ee, Qe) {
      return ee.isCompatible = ee => {
        let je = !ee || (Qe.lastNamedStructuresLength || 0) === ee.length;
        return je || Qe._mergeStructures(ee), je
      }, ee
    }
    NQ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, ce], fQ = [{
      pack(ee, Qe, je) {
        let le = ee.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ee.getMilliseconds()) && le >= 0 && le < 4294967296) {
          let {
            target: ee,
            targetView: je,
            position: Me
          } = Qe(6);
          ee[Me++] = 214, ee[Me++] = 255, je.setUint32(Me, le)
        } else if (le > 0 && le < 4294967296) {
          let {
            target: je,
            targetView: Me,
            position: ae
          } = Qe(10);
          je[ae++] = 215, je[ae++] = 255, Me.setUint32(ae, 4e6 * ee.getMilliseconds() + (le / 1e3 / 4294967296 | 0)), Me.setUint32(ae + 4, le)
        } else if (isNaN(le)) {
          if (this.onInvalidDate) return Qe(0), je(this.onInvalidDate());
          let {
            target: ee,
            targetView: le,
            position: Me
          } = Qe(3);
          ee[Me++] = 212, ee[Me++] = 255, ee[Me++] = 255
        } else {
          let {
            target: je,
            targetView: Me,
            position: ae
          } = Qe(15);
          je[ae++] = 199, je[ae++] = 12, je[ae++] = 255, Me.setUint32(ae, 1e6 * ee.getMilliseconds()), Me.setBigInt64(ae + 4, BigInt(Math.floor(le)))
        }
      }
    }, {
      pack(ee, Qe, je) {
        if (this.setAsEmptyObject) return Qe(0), je({});
        let le = Array.from(ee),
          {
            target: Me,
            position: ae
          } = Qe(this.moreTypes ? 3 : 0);
        this.moreTypes && (Me[ae++] = 212, Me[ae++] = 115, Me[ae++] = 0), je(le)
      }
    }, {
      pack(ee, Qe, je) {
        let {
          target: le,
          position: Me
        } = Qe(this.moreTypes ? 3 : 0);
        this.moreTypes && (le[Me++] = 212, le[Me++] = 101, le[Me++] = 0), je([ee.name, ee.message, ee.cause])
      }
    }, {
      pack(ee, Qe, je) {
        let {
          target: le,
          position: Me
        } = Qe(this.moreTypes ? 3 : 0);
        this.moreTypes && (le[Me++] = 212, le[Me++] = 120, le[Me++] = 0), je([ee.source, ee.flags])
      }
    }, {
      pack(ee, Qe) {
        this.moreTypes ? JQ(ee, 16, Qe) : WQ(cQ ? Buffer.from(ee) : new Uint8Array(ee), Qe)
      }
    }, {
      pack(ee, Qe) {
        let je = ee.constructor;
        je !== SQ && this.moreTypes ? JQ(ee, jQ.indexOf(je.name), Qe) : WQ(ee, Qe)
      }
    }, {
      pack(ee, Qe) {
        let {
          target: je,
          position: le
        } = Qe(1);
        je[le] = 193
      }
    }];
    let sQ = new qQ({
      useRecords: !1
    });
    const bQ = sQ.pack,
      dQ = sQ.pack,
      kQ = qQ,
      {
        NEVER: OQ,
        ALWAYS: XQ,
        DECIMAL_ROUND: xQ,
        DECIMAL_FIT: EQ
      } = AQ,
      VQ = 512,
      uQ = 1024,
      ZQ = 2048;
    const DQ = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ee || "object" !== typeof ee) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const je = new te(Qe);
        let le;
        const Me = ee => {
          let Qe;
          le && (ee = Buffer.concat([le, ee]), le = void 0);
          try {
            Qe = je.unpackMultiple(ee)
          } catch (Me) {
            if (!Me.incomplete) throw Me;
            le = ee.slice(Me.lastPosition), Qe = Me.values
          }
          return Qe
        };
        return "function" === typeof ee[Symbol.iterator] ? function*() {
          for (const Qe of ee) yield* Me(Qe)
        }() : "function" === typeof ee[Symbol.asyncIterator] ? async function*() {
          for await (const Qe of ee) yield* Me(Qe)
        }(): void 0
      },
      ej = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ee && "object" === typeof ee) {
          if ("function" === typeof ee[Symbol.iterator]) return function*(ee, Qe) {
            const je = new qQ(Qe);
            for (const le of ee) yield je.pack(le)
          }(ee, Qe);
          if ("function" === typeof ee.then || "function" === typeof ee[Symbol.asyncIterator]) return async function*(ee, Qe) {
            const je = new qQ(Qe);
            for await (const le of ee) yield je.pack(le)
          }(ee, Qe);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Qj = !1,
      jj = !0
  },
  11556: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      $changes: () => fe,
      $childType: () => Ne,
      $decoder: () => oe,
      $deleteByIndex: () => Ae,
      $encoder: () => re,
      $filter: () => Ke,
      $getByIndex: () => ie,
      $numFields: () => ge,
      $refId: () => ne,
      $track: () => Ye,
      $values: () => ve,
      ArraySchema: () => jl,
      Callbacks: () => jM,
      ChangeTree: () => zj,
      CollectionSchema: () => al,
      Decoder: () => xl,
      Encoder: () => dl,
      FieldBuilder: () => Yl,
      MapSchema: () => Ml,
      Metadata: () => xQ,
      OPERATION: () => Me,
      Reflection: () => Zl,
      ReflectionField: () => Vl,
      ReflectionType: () => ul,
      Root: () => Ll,
      Schema: () => Bl,
      SetSchema: () => Rl,
      StateCallbackStrategy: () => QM,
      StateView: () => Wl,
      StreamSchema: () => nl,
      TypeContext: () => HQ,
      createPool: () => MM,
      decode: () => pQ,
      decodeKeyValueOperation: () => Vj,
      decodeSchemaOperation: () => Ej,
      defineCustomTypes: () => hQ,
      defineTypes: () => Fl,
      deprecated: () => hl,
      dumpChanges: () => tl,
      encode: () => QQ,
      encodeArray: () => yj,
      encodeIndexedEntry: () => Wj,
      encodeKeyValueOperation: () => Cj,
      encodeMapEntry: () => Jj,
      encodeSchemaOperation: () => qj,
      Jw: () => fl,
      fullStateOnly: () => pl,
      getDecoderStateCallbacks: () => Dl,
      getEncodeDescriptor: () => ej,
      getRawChangesCallback: () => eM,
      isBuilder: () => rl,
      patchOnly: () => ml,
      registerType: () => SQ,
      schema: () => gl,
      t: () => Al,
      type: () => cl,
      unreliable: () => Pl,
      view: () => Nl
    });
    const le = 255;
    var Me;

    function ae(ee) {
      Object.defineProperty(ee, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ee) {
      ee[ee.ADD = 128] = "ADD", ee[ee.REPLACE = 0] = "REPLACE", ee[ee.DELETE = 64] = "DELETE", ee[ee.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ee[ee.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ee[ee.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ee[ee.CLEAR = 10] = "CLEAR", ee[ee.REVERSE = 15] = "REVERSE", ee[ee.MOVE = 32] = "MOVE", ee[ee.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ee[ee.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Me || (Me = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Re = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ee = "colyseus.symbolRegistry",
        Qe = Re[ee] || (Re[ee] = Object.create(null));
      Symbol.for = function(ee) {
        return Qe[ee] || (Qe[ee] = Symbol(ee))
      }, Symbol.keyFor = function(ee) {
        for (const je in Qe)
          if (Qe[je] === ee) return je
      }
    }
    const ne = Symbol.for("$refId"),
      Ye = "~track",
      re = "~encoder",
      oe = "~decoder",
      Ke = "~filter",
      ie = "~getByIndex",
      Ae = "~deleteByIndex",
      we = "~resyncPrune",
      fe = Symbol.for("$changes"),
      Ne = Symbol.for("$childType"),
      Pe = Symbol.for("$proxyTarget"),
      me = "~onEncodeEnd",
      pe = "~reset",
      ce = "~onDecodeEnd",
      ve = Symbol.for("$values"),
      Se = "~builder",
      he = "~descriptors",
      Ge = "~__encodeDescriptor",
      Fe = "~encoders",
      ge = "~__numFields",
      te = "~__refTypeFieldIndexes",
      Be = "~__viewFieldIndexes",
      ze = "$__fieldIndexesByViewTag",
      Le = "~__unreliableFieldIndexes",
      Te = "~__patchOnlyFieldIndexes",
      Ue = "~__fullSyncSkipIndexes",
      qe = "~__fullStateOnlyFieldIndexes",
      Je = "~__streamFieldIndexes",
      We = "~__streamPriorities";
    let Ce;
    try {
      Ce = new TextEncoder
    } catch (aM) {}
    const ye = new ArrayBuffer(8),
      Ie = new Int32Array(ye),
      He = new Float32Array(ye),
      se = new Float64Array(ye),
      be = new BigInt64Array(ye),
      de = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ee, Qe) {
        for (var je = 0, le = 0, Me = 0, ae = ee.length; Me < ae; Me++)(je = ee.charCodeAt(Me)) < 128 ? le += 1 : je < 2048 ? le += 2 : je < 55296 || je >= 57344 ? le += 3 : (Me++, le += 4);
        return le
      };

    function ke(ee, Qe, je) {
      for (var le = 0, Me = 0, ae = Qe.length; Me < ae; Me++)(le = Qe.charCodeAt(Me)) < 128 ? ee[je.offset++] = le : le < 2048 ? (ee[je.offset] = 192 | le >> 6, ee[je.offset + 1] = 128 | 63 & le, je.offset += 2) : le < 55296 || le >= 57344 ? (ee[je.offset] = 224 | le >> 12, ee[je.offset + 1] = 128 | le >> 6 & 63, ee[je.offset + 2] = 128 | 63 & le, je.offset += 3) : (Me++, le = 65536 + ((1023 & le) << 10 | 1023 & Qe.charCodeAt(Me)), ee[je.offset] = 240 | le >> 18, ee[je.offset + 1] = 128 | le >> 12 & 63, ee[je.offset + 2] = 128 | le >> 6 & 63, ee[je.offset + 3] = 128 | 63 & le, je.offset += 4)
    }

    function Oe(ee, Qe, je) {
      ee[je.offset++] = 255 & Qe
    }

    function Xe(ee, Qe, je) {
      ee[je.offset++] = 255 & Qe, ee[je.offset++] = Qe >> 8 & 255
    }

    function xe(ee, Qe, je) {
      ee[je.offset++] = 255 & Qe, ee[je.offset++] = Qe >> 8 & 255
    }

    function Ee(ee, Qe, je) {
      ee[je.offset++] = 255 & Qe, ee[je.offset++] = Qe >> 8 & 255, ee[je.offset++] = Qe >> 16 & 255, ee[je.offset++] = Qe >> 24 & 255
    }

    function Ve(ee, Qe, je) {
      const le = Qe >> 24,
        Me = Qe >> 16,
        ae = Qe >> 8,
        Re = Qe;
      ee[je.offset++] = 255 & Re, ee[je.offset++] = 255 & ae, ee[je.offset++] = 255 & Me, ee[je.offset++] = 255 & le
    }

    function ue(ee, Qe, je) {
      const le = Math.floor(Qe / Math.pow(2, 32));
      Ve(ee, Qe >>> 0, je), Ve(ee, le, je)
    }

    function Ze(ee, Qe, je) {
      const le = Qe / Math.pow(2, 32) | 0;
      Ve(ee, Qe >>> 0, je), Ve(ee, le, je)
    }

    function De(ee, Qe, je) {
      He[0] = Qe, Ee(ee, Ie[0], je)
    }

    function eQ(ee, Qe, je) {
      se[0] = Qe, Ee(ee, Ie[0], je), Ee(ee, Ie[1], je)
    }
    const QQ = {
        int8: Oe,
        uint8: function(ee, Qe, je) {
          ee[je.offset++] = 255 & Qe
        },
        int16: Xe,
        uint16: xe,
        int32: Ee,
        uint32: Ve,
        int64: ue,
        uint64: Ze,
        bigint64: function(ee, Qe, je) {
          be[0] = BigInt.asIntN(64, Qe), Ee(ee, Ie[0], je), Ee(ee, Ie[1], je)
        },
        biguint64: function(ee, Qe, je) {
          be[0] = BigInt.asIntN(64, Qe), Ee(ee, Ie[0], je), Ee(ee, Ie[1], je)
        },
        float32: De,
        float64: eQ,
        boolean: function(ee, Qe, je) {
          ee[je.offset++] = Qe ? 1 : 0
        },
        string: function(ee, Qe, je) {
          Qe || (Qe = "");
          let le = de(Qe, "utf8"),
            Me = 0;
          if (le < 32) ee[je.offset++] = 160 | le, Me = 1;
          else if (le < 256) ee[je.offset++] = 217, ee[je.offset++] = le, Me = 2;
          else if (le < 65536) ee[je.offset++] = 218, xe(ee, le, je), Me = 3;
          else {
            if (!(le < 4294967296)) throw new Error("String too long");
            ee[je.offset++] = 219, Ve(ee, le, je), Me = 5
          }
          return ke(ee, Qe, je), Me + le
        },
        number: function ee(Qe, je, le) {
          return isNaN(je) ? ee(Qe, 0, le) : isFinite(je) ? je !== (0 | je) ? Math.abs(je) <= 34028235e31 && (He[0] = je, Math.abs(Math.abs(He[0]) - Math.abs(je)) < 1e-4) ? (Qe[le.offset++] = 202, De(Qe, je, le), 5) : (Qe[le.offset++] = 203, eQ(Qe, je, le), 9) : je >= 0 ? je < 128 ? (Qe[le.offset++] = 255 & je, 1) : je < 256 ? (Qe[le.offset++] = 204, Qe[le.offset++] = 255 & je, 2) : je < 65536 ? (Qe[le.offset++] = 205, xe(Qe, je, le), 3) : je < 4294967296 ? (Qe[le.offset++] = 206, Ve(Qe, je, le), 5) : (Qe[le.offset++] = 207, Ze(Qe, je, le), 9) : je >= -32 ? (Qe[le.offset++] = 224 | je + 32, 1) : je >= -128 ? (Qe[le.offset++] = 208, Oe(Qe, je, le), 2) : je >= -32768 ? (Qe[le.offset++] = 209, Xe(Qe, je, le), 3) : je >= -2147483648 ? (Qe[le.offset++] = 210, Ee(Qe, je, le), 5) : (Qe[le.offset++] = 211, ue(Qe, je, le), 9) : ee(Qe, je > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, le)
        },
        utf8Write: ke,
        utf8Length: de
      },
      jQ = new ArrayBuffer(8),
      lQ = new Int32Array(jQ),
      MQ = new Float32Array(jQ),
      aQ = new Float64Array(jQ),
      RQ = new BigUint64Array(jQ),
      nQ = new BigInt64Array(jQ);

    function YQ(ee, Qe, je) {
      je > ee.length - Qe.offset && (je = ee.length - Qe.offset);
      for (var le = "", Me = 0, ae = Qe.offset, Re = Qe.offset + je; ae < Re; ae++) {
        var ne = ee[ae];
        if (0 !== (128 & ne))
          if (192 !== (224 & ne))
            if (224 !== (240 & ne)) {
              if (240 !== (248 & ne)) {
                console.error("decode.utf8Read(): Invalid byte " + ne + " at offset " + ae + ". Skip to end of string: " + (Qe.offset + je));
                break
              }(Me = (7 & ne) << 18 | (63 & ee[++ae]) << 12 | (63 & ee[++ae]) << 6 | 63 & ee[++ae]) >= 65536 ? (Me -= 65536, le += String.fromCharCode(55296 + (Me >>> 10), 56320 + (1023 & Me))) : le += String.fromCharCode(Me)
            } else le += String.fromCharCode((15 & ne) << 12 | (63 & ee[++ae]) << 6 | 63 & ee[++ae]);
        else le += String.fromCharCode((31 & ne) << 6 | 63 & ee[++ae]);
        else le += String.fromCharCode(ne)
      }
      return Qe.offset += je, le
    }

    function rQ(ee, Qe) {
      return oQ(ee, Qe) << 24 >> 24
    }

    function oQ(ee, Qe) {
      return ee[Qe.offset++]
    }

    function KQ(ee, Qe) {
      return iQ(ee, Qe) << 16 >> 16
    }

    function iQ(ee, Qe) {
      return ee[Qe.offset++] | ee[Qe.offset++] << 8
    }

    function AQ(ee, Qe) {
      return ee[Qe.offset++] | ee[Qe.offset++] << 8 | ee[Qe.offset++] << 16 | ee[Qe.offset++] << 24
    }

    function wQ(ee, Qe) {
      return AQ(ee, Qe) >>> 0
    }

    function fQ(ee, Qe) {
      return lQ[0] = AQ(ee, Qe), MQ[0]
    }

    function NQ(ee, Qe) {
      return lQ[0] = AQ(ee, Qe), lQ[1] = AQ(ee, Qe), aQ[0]
    }

    function PQ(ee, Qe) {
      const je = wQ(ee, Qe);
      return AQ(ee, Qe) * Math.pow(2, 32) + je
    }

    function mQ(ee, Qe) {
      const je = wQ(ee, Qe);
      return wQ(ee, Qe) * Math.pow(2, 32) + je
    }
    const pQ = {
        utf8Read: YQ,
        int8: rQ,
        uint8: oQ,
        int16: KQ,
        uint16: iQ,
        int32: AQ,
        uint32: wQ,
        float32: fQ,
        float64: NQ,
        int64: PQ,
        uint64: mQ,
        bigint64: function(ee, Qe) {
          return lQ[0] = AQ(ee, Qe), lQ[1] = AQ(ee, Qe), nQ[0]
        },
        biguint64: function(ee, Qe) {
          return lQ[0] = AQ(ee, Qe), lQ[1] = AQ(ee, Qe), RQ[0]
        },
        boolean: function(ee, Qe) {
          return oQ(ee, Qe) > 0
        },
        string: function(ee, Qe) {
          const je = ee[Qe.offset++];
          let le;
          return je < 192 ? le = 31 & je : 217 === je ? le = oQ(ee, Qe) : 218 === je ? le = iQ(ee, Qe) : 219 === je && (le = wQ(ee, Qe)), YQ(ee, Qe, le)
        },
        number: function(ee, Qe) {
          const je = ee[Qe.offset++];
          return je < 128 ? je : 202 === je ? fQ(ee, Qe) : 203 === je ? NQ(ee, Qe) : 204 === je ? oQ(ee, Qe) : 205 === je ? iQ(ee, Qe) : 206 === je ? wQ(ee, Qe) : 207 === je ? mQ(ee, Qe) : 208 === je ? rQ(ee, Qe) : 209 === je ? KQ(ee, Qe) : 210 === je ? AQ(ee, Qe) : 211 === je ? PQ(ee, Qe) : je > 223 ? -1 * (255 - je + 1) : void 0
        },
        stringCheck: function(ee, Qe) {
          const je = ee[Qe.offset];
          return je < 192 && je > 160 || 217 === je || 218 === je || 219 === je
        }
      },
      cQ = {},
      vQ = new Map;

    function SQ(ee, Qe) {
      Qe.constructor && (Object.prototype.hasOwnProperty.call(Qe, "constructor") && null == Qe.constructor[Symbol.metadata] && ae(Qe.constructor), vQ.set(Qe.constructor, ee), cQ[ee] = Qe), Qe.encode && (QQ[ee] = Qe.encode), Qe.decode && (pQ[ee] = Qe.decode)
    }

    function hQ(ee) {
      for (const Qe in ee) SQ(Qe, ee[Qe]);
      return ee => cl(ee)
    }
    const GQ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function FQ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function gQ(ee) {
      return ee._stream ??= FQ()
    }

    function tQ(ee, Qe, je) {
      0 === Qe.activeViews.size && gQ(ee).broadcastPending.add(je)
    }

    function BQ(ee, Qe, je, le) {
      const ae = ee._stream;
      if (void 0 === ae) return !0;
      let Re = !1;
      return ae.broadcastPending.delete(le) ? Re = !0 : ae.sentBroadcast.delete(le) && ae.broadcastDeletes.add(le), Qe.forEachActiveView((ee => {
        const Qe = ae.pendingByView.get(ee.id);
        if (Qe?.has(le)) return Qe.delete(le), void(Re = !0);
        const ne = ae.sentByView.get(ee.id);
        if (ne?.has(le)) {
          ne.delete(le);
          let Qe = ee.changes.get(je);
          void 0 === Qe && (Qe = new Map, ee.changes.set(je, Qe)), Qe.set(le, Me.DELETE)
        }
      })), Re
    }

    function zQ(ee, Qe) {
      const je = ee._stream?.pendingByView;
      if (void 0 === je) return !1;
      for (const [le, Me] of je)
        if (Me.size > 0 && void 0 !== Qe.activeViews.get(le)?.deref()) return !0;
      return !1
    }

    function LQ(ee) {
      const Qe = ee._stream;
      return void 0 !== Qe && (Qe.broadcastPending.size > 0 || Qe.broadcastDeletes.size > 0)
    }

    function TQ(ee, Qe, je) {
      const le = gQ(ee);
      let Me = le.pendingByView.get(Qe);
      void 0 === Me && (Me = new Set, le.pendingByView.set(Qe, Me)), Me.add(je)
    }

    function UQ(ee, Qe) {
      const je = ee._stream;
      void 0 !== je && (je.pendingByView.delete(Qe), je.sentByView.delete(Qe), je.priorityByView?.delete(Qe))
    }
    const qQ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function JQ(ee) {
      if (null == ee || "object" !== typeof ee) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Qe,
        max: je
      } = ee;
      if ("number" !== typeof Qe || "number" !== typeof je || !(je > Qe) || !Number.isFinite(Qe) || !Number.isFinite(je)) throw new Error(`t.quantized(): require finite min < max (got min=${Qe}, max=${je}).`);
      const le = ee.bits ?? 16;
      if (8 !== le && 16 !== le && 32 !== le) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${le}).`);
      const Me = ee.mode ?? "clamp";
      if ("clamp" !== Me && "wrap" !== Me) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Me)}).`);
      const ae = "wrap" === Me,
        Re = Math.pow(2, le);
      return {
        min: Qe,
        max: je,
        bits: le,
        wrap: ae,
        wire: qQ[le],
        range: je - Qe,
        span: ae ? Re : Qe === -je ? Re - 2 : Re - 1
      }
    }

    function WQ(ee) {
      return null !== ee && "object" === typeof ee && void 0 !== ee.quantized
    }

    function CQ(ee, Qe) {
      if (ee.wrap) {
        if (!Number.isFinite(Qe)) return 0;
        const je = ee.range;
        let le = (Qe - ee.min) % je;
        le < 0 && (le += je);
        const Me = ee.span;
        return Math.floor(le / je * Me + .5) % Me
      }
      if (Qe !== Qe) return 0;
      const je = Qe < ee.min ? ee.min : Qe > ee.max ? ee.max : Qe;
      return Math.floor((je - ee.min) / ee.range * ee.span + .5)
    }

    function yQ(ee, Qe) {
      return ee.min + Qe / ee.span * ee.range
    }

    function IQ(ee) {
      const Qe = QQ[ee.wire];
      return (je, le, Me) => Qe(je, CQ(ee, le), Me)
    }
    class HQ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ee) {
        const Qe = Object.getPrototypeOf(ee);
        if (Qe !== Bl) {
          let je = HQ.inheritedTypes.get(Qe);
          je || (je = new Set, HQ.inheritedTypes.set(Qe, je)), je.add(ee)
        }
      }
      static cache(ee) {
        let Qe = HQ.cachedContexts.get(ee);
        return Qe || (Qe = new HQ(ee), HQ.cachedContexts.set(ee, Qe)), Qe
      }
      constructor(ee) {
        ee && this.discoverTypes(ee)
      }
      has(ee) {
        return this.schemas.has(ee)
      }
      get(ee) {
        return this.types[ee]
      }
      add(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ee) && (this.types[Qe] = ee, null == ee[Symbol.metadata] && xQ.initialize(ee), this.schemas.set(ee, Qe), !0)
      }
      getTypeId(ee) {
        return this.schemas.get(ee)
      }
      discoverTypes(ee) {
        if (!this.add(ee)) return;
        HQ.inheritedTypes.get(ee)?.forEach((ee => {
          this.discoverTypes(ee)
        }));
        let Qe = ee;
        for (;
          (Qe = Object.getPrototypeOf(Qe)) && Qe !== Bl && Qe !== Function.prototype;) this.discoverTypes(Qe);
        const je = ee[Symbol.metadata];
        (je[Be] || je[Je]) && (this.hasFilters = !0);
        for (const le in je) {
          const ee = je[le].type;
          if ("string" !== typeof ee && !WQ(ee))
            if ("function" === typeof ee) this.discoverTypes(ee);
            else {
              const Qe = Object.values(ee)[0];
              if ("string" === typeof Qe) continue;
              this.discoverTypes(Qe)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function sQ(ee) {
      const Qe = dQ(ee);
      return Qe ? {
        complexTypeKlass: cQ[Qe],
        childType: ee[Qe]
      } : {
        complexTypeKlass: !1,
        childType: ee
      }
    }

    function bQ(ee, Qe) {
      const je = kQ(ee),
        le = dQ(je),
        Me = le && dQ(je[le]);
      if (Me) throw new Error(`${Qe?`${Qe}: `:""}@colyseus/schema: nested collections are not supported ("${le}" of "${Me}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Me} in a Schema class.`);
      return je
    }

    function dQ(ee) {
      return "object" === typeof ee && null !== ee ? Object.keys(ee).find((ee => void 0 !== cQ[ee])) : void 0
    }

    function kQ(ee) {
      if ("object" !== typeof ee || null === ee) return ee;
      if (Array.isArray(ee)) return {
        array: kQ(ee[0])
      };
      const Qe = function(ee) {
        const Qe = Object.keys(ee),
          je = Qe.filter((ee => /\d+/.test(ee)));
        if (je.length > 0 && je.length === Qe.length / 2 && ee[ee[je[0]]] == je[0]) return "number";
        if (Qe.length > 0 && Qe.every((Qe => ee[Qe] === Qe))) return "string"
      }(ee);
      if (Qe) return Qe;
      if (WQ(ee)) return "string" === typeof ee.quantized.wire ? ee : {
        quantized: JQ(ee.quantized)
      };
      if (void 0 !== ee.type) return kQ(ee.type);
      const je = dQ(ee);
      return je && (ee[je] = kQ(ee[je])), ee
    }
    const OQ = [te, Le, Te, Ue, qe, Je, Fe];

    function XQ(ee, Qe, je) {
      ee[Qe] || Object.defineProperty(ee, Qe, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ee[Qe].push(je)
    }
    const xQ = {
        addField(ee, Qe, je, le, Me) {
          if (Qe >= 63) throw new Error(`Can't define field '${je}'.\nSchema instances may only have up to 63 fields.`);
          ee[Qe] = Object.assign(ee[Qe] || {}, {
            type: le,
            index: Qe,
            name: je
          }), Object.defineProperty(ee, he, {
            value: ee[he] || {},
            enumerable: !1,
            configurable: !0
          }), ee[he][je] = Me || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ee, ge, {
            value: Qe,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ee, je, {
            value: Qe,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ee[Qe].type || WQ(ee[Qe].type) || (void 0 === ee[te] && Object.defineProperty(ee, te, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ee[te].push(Qe));
          const ae = ee[Qe].type;
          if (ae && "object" === typeof ae && void 0 !== ae.stream) {
            if (void 0 !== ae.array) throw new Error(GQ);
            ee[Qe].stream = !0, ee[Je] || Object.defineProperty(ee, Je, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ee[Je].includes(Qe) || ee[Je].push(Qe);
            const Me = le?.priority;
            "function" === typeof Me && xQ.setStreamPriority(ee, je, Me)
          }
        },
        setTag(ee, Qe, je) {
          const le = ee[Qe];
          if (ee[le].tag = je, ee[Be] || (Object.defineProperty(ee, Be, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ee, ze, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ee[Be].push(le), je < 0) ee[ze][je] || (ee[ze][je] = []), ee[ze][je].push(le);
          else
            for (let Me = je; Me > 0; Me &= Me - 1) {
              const Qe = Me & -Me;
              ee[ze][Qe] || (ee[ze][Qe] = []), ee[ze][Qe].push(le)
            }
        },
        setUnreliable(ee, Qe) {
          const je = ee[Qe];
          if ("string" !== typeof ee[je].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Qe}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ee[je].unreliable = !0, ee[Le] || Object.defineProperty(ee, Le, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Le].push(je)
        },
        setPatchOnly(ee, Qe) {
          const je = ee[Qe];
          if (ee[je].fullStateOnly) throw new Error(`field "${Qe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[je].patchOnly = !0, XQ(ee, Te, je), XQ(ee, Ue, je)
        },
        setDeprecated(ee, Qe) {
          const je = ee[Qe];
          ee[je].deprecated = !0, XQ(ee, Ue, je), Object.defineProperty(ee, je, {
            value: ee[je],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ee, Qe) {
          const je = ee[Qe];
          if (ee[je].patchOnly) throw new Error(`field "${Qe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[je].fullStateOnly = !0, XQ(ee, qe, je)
        },
        setStream(ee, Qe) {
          const je = ee[Qe];
          ee[je].stream = !0, ee[Je] || Object.defineProperty(ee, Je, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Je].push(je)
        },
        setStreamPriority(ee, Qe, je) {
          const le = ee[Qe];
          ee[We] || Object.defineProperty(ee, We, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[We][le] = je
        },
        getStreamPriority: (ee, Qe) => ee?.[We]?.[Qe],
        defineField(ee, Qe, je, le, Me) {
          const ae = bQ(Me, `${ee.name}.${le}`),
            {
              complexTypeKlass: Re,
              childType: ne
            } = sQ(ae);
          xQ.addField(Qe, je, le, ae, Sl(le, je, ne, Re)), Qe[he][le] && Object.defineProperty(ee.prototype, le, Qe[he][le]), ("string" === typeof ae || WQ(ae)) && (Qe[Fe] || Object.defineProperty(Qe, Fe, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Qe[Fe][je] = "string" === typeof ae ? QQ[ae] : IQ(ae.quantized))
        },
        setFields(ee, Qe) {
          const je = ee.prototype.constructor;
          HQ.register(je);
          const le = Object.getPrototypeOf(je),
            Me = le && le[Symbol.metadata],
            ae = xQ.initialize(je);
          je[Ye] || (je[Ye] = Bl[Ye]), je[re] || (je[re] = Bl[re]), je[oe] || (je[oe] = Bl[oe]), je.prototype.toJSON || (je.prototype.toJSON = Bl.prototype.toJSON);
          let Re = ae[ge] ?? (Me && Me[ge]) ?? -1;
          Re++, ae[Fe] || Object.defineProperty(ae, Fe, {
            value: Me?.[Fe] ? [...Me[Fe]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const ne in Qe) {
            if (void 0 !== ae[ne]) throw new Error(`@colyseus/schema: Duplicate '${ne}' definition on '${je.name||"(anonymous)"}'.`);
            xQ.defineField(je, ae, Re, ne, Qe[ne]), Re++
          }
          return ee
        },
        isDeprecated: (ee, Qe) => !0 === ee[Qe].deprecated,
        initialize(ee) {
          const Qe = Object.getPrototypeOf(ee),
            je = Qe[Symbol.metadata];
          let le = ee[Symbol.metadata] ?? Object.create(null);
          if (Qe !== Bl && le === je && (le = Object.create(null), je)) {
            Object.setPrototypeOf(le, je), Object.defineProperty(le, ge, {
              value: je[ge],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== je[Be] && (Object.defineProperty(le, Be, {
              value: [...je[Be]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(le, ze, {
              value: {
                ...je[ze]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ee of OQ) {
              const Qe = je[ee];
              void 0 !== Qe && Object.defineProperty(le, ee, {
                value: [...Qe],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(le, he, {
              value: {
                ...je[he]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ee, Symbol.metadata, {
            value: le,
            writable: !1,
            configurable: !0
          }), le
        },
        isValidInstance: ee => ee.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ee.constructor[Symbol.metadata], ge),
        getFields(ee) {
          const Qe = ee[Symbol.metadata],
            je = {};
          for (let le = 0; le <= Qe[ge]; le++) je[Qe[le].name] = Qe[le].type;
          return je
        },
        hasViewTagAtIndex: (ee, Qe) => ee?.[Be]?.includes(Qe),
        hasUnreliableAtIndex: (ee, Qe) => ee?.[Le]?.includes(Qe),
        hasPatchOnlyAtIndex: (ee, Qe) => ee?.[Te]?.includes(Qe),
        hasFullStateOnlyAtIndex: (ee, Qe) => ee?.[qe]?.includes(Qe),
        hasStreamAtIndex: (ee, Qe) => ee?.[Je]?.includes(Qe)
      },
      EQ = (ee, Qe, je) => ee(Qe, je);
    class VQ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ee) {
        this.ops = new Uint8Array(Math.max(ee + 1, 1))
      }
      record(ee, Qe) {
        const je = this.ops[ee];
        0 === je ? this.ops[ee] = Qe : (je === Me.DELETE || je === Me.ADD && Qe === Me.DELETE_AND_ADD) && (this.ops[ee] = Me.DELETE_AND_ADD), ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordDelete(ee, Qe) {
        this.ops[ee] = Qe, ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordRaw(ee, Qe) {
        this.record(ee, Qe)
      }
      operationAt(ee) {
        const Qe = this.ops[ee];
        return 0 === Qe ? void 0 : Qe
      }
      setOperationAt(ee, Qe) {
        this.ops[ee] = Qe
      }
      forEach(ee) {
        this.forEachWithCtx(ee, EQ)
      }
      forEachWithCtx(ee, Qe) {
        let je = this.dirtyLow,
          le = this.dirtyHigh;
        const Me = this.ops;
        for (; 0 !== je;) {
          const le = je & -je,
            ae = 31 - Math.clz32(le);
          je ^= le, Qe(ee, ae, Me[ae])
        }
        for (; 0 !== le;) {
          const je = le & -le,
            ae = 31 - Math.clz32(je) + 32;
          le ^= je, Qe(ee, ae, Me[ae])
        }
      }
      size() {
        return ZQ(this.dirtyLow) + ZQ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class uQ {
      Rf = new Map;
      pureOps = [];
      record(ee, Qe) {
        const je = this.Rf.get(ee);
        void 0 === je ? this.Rf.set(ee, Qe) : (je === Me.DELETE || je === Me.ADD && Qe === Me.DELETE_AND_ADD) && this.Rf.set(ee, Me.DELETE_AND_ADD)
      }
      recordDelete(ee, Qe) {
        this.Rf.set(ee, Qe)
      }
      recordRaw(ee, Qe) {
        this.Rf.set(ee, Qe)
      }
      recordPure(ee) {
        this.pureOps.push([this.Rf.size, ee])
      }
      operationAt(ee) {
        return this.Rf.get(ee)
      }
      setOperationAt(ee, Qe) {
        this.Rf.has(ee) && this.Rf.set(ee, Qe)
      }
      forEach(ee) {
        this.forEachWithCtx(ee, EQ)
      }
      forEachWithCtx(ee, Qe) {
        const je = this.pureOps;
        if (je.length > 0) {
          let le = 0,
            Me = 0;
          for (const [ae, Re] of this.Rf) {
            for (; le < je.length && je[le][0] <= Me;) {
              const Me = je[le++][1];
              Qe(ee, -Me, Me)
            }
            Qe(ee, ae, Re), Me++
          }
          for (; le < je.length;) {
            const Me = je[le++][1];
            Qe(ee, -Me, Me)
          }
        } else
          for (const [le, Me] of this.Rf) Qe(ee, le, Me)
      }
      size() {
        return this.Rf.size + this.pureOps.length
      }
      has() {
        return this.Rf.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Rf.clear(), this.pureOps.length = 0
      }
      shift(ee) {
        const Qe = new Map;
        for (const [je, le] of this.Rf) Qe.set(je + ee, le);
        this.Rf = Qe
      }
    }

    function ZQ(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }

    function DQ(ee) {
      if (void 0 === ee) return 0;
      let Qe = 0;
      for (let je = 0, le = ee.length; je < le; je++) {
        const le = ee[je];
        le < 32 && (Qe |= 1 << le)
      }
      return Qe
    }

    function ej(ee) {
      const Qe = ee.constructor;
      if (Object.prototype.hasOwnProperty.call(Qe, Ge)) return Qe[Ge];
      const je = Qe[Symbol.metadata],
        le = xQ.isValidInstance(ee),
        Me = (je?.[Be]?.length ?? 0) > 0,
        ae = function(ee) {
          const Qe = [],
            je = [],
            le = [],
            Me = [],
            ae = ee?.[ge];
          if (void 0 === ae) return {
            names: Qe,
            types: je,
            tags: le,
            encoders: Me
          };
          const Re = ee[Fe];
          for (let ne = 0; ne <= ae; ne++) {
            const ae = ee[ne];
            void 0 !== ae ? (Qe[ne] = ae.name, je[ne] = ae.type, le[ne] = ae.tag, Me[ne] = Re?.[ne]) : (Qe[ne] = void 0, je[ne] = void 0, le[ne] = void 0, Me[ne] = void 0)
          }
          return {
            names: Qe,
            types: je,
            tags: le,
            encoders: Me
          }
        }(je),
        Re = le && !Me ? void 0 : Qe[Ke],
        ne = {
          encoder: Qe[re],
          filter: Re,
          metadata: je,
          isSchema: le,
          filterBitmask: le ? DQ(je?.[Be]) : 0,
          hasAnyFullStateOnly: (je?.[qe]?.length ?? 0) > 0,
          hasAnyUnreliable: (je?.[Le]?.length ?? 0) > 0,
          hasAnyStream: (je?.[Je]?.length ?? 0) > 0,
          hasAnyView: Me,
          fullStateOnlyBitmask: DQ(je?.[qe]),
          unreliableBitmask: DQ(je?.[Le]),
          streamBitmask: DQ(je?.[Je]),
          names: ae.names,
          types: ae.types,
          tags: ae.tags,
          encoders: ae.encoders
        };
      return Object.defineProperty(Qe, Ge, {
        value: ne,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), ne
    }

    function Qj(ee, Qe) {
      if (void 0 !== ee.parentRef && Qe(ee.parentRef, ee._parentIndex)) return !0;
      for (let je = ee.extraParents; void 0 !== je; je = je.next)
        if (Qe(je.ref, je.index)) return !0;
      return !1
    }
    const jj = (ee, Qe) => {
        ee.isFieldUnreliable(Qe) ? ee.ensureUnreliableRecorder().record(Qe, Me.ADD) : ee.record(Qe, Me.ADD)
      },
      lj = (ee, Qe) => ee(Qe);

    function Mj(ee, Qe, je) {
      const le = ee.refTarget;
      if (void 0 !== le[Ne]) {
        if (ee.isPatchOnly) return;
        if (Array.isArray(le.items)) {
          const ee = le.items;
          for (let le = 0, Me = ee.length; le < Me; le++) void 0 !== ee[le] && je(Qe, le)
        } else if (void 0 !== le.journal)
          for (const [ee, Me] of le.journal.keyByIndex) le.$items.has(Me) && je(Qe, ee);
        else if (void 0 !== le.$items)
          for (const ee of le.$items.keys()) je(Qe, ee)
      } else {
        const Me = ee.metadata;
        if (!Me) return;
        const ae = Me[ge] ?? -1,
          Re = Me[Ue],
          ne = ee.encDescriptor.names;
        for (let ee = 0; ee <= ae; ee++) {
          const Me = ne[ee];
          if (void 0 === Me) continue;
          if (Re && Re.includes(ee)) continue;
          const ae = le[Me];
          void 0 !== ae && null !== ae && je(Qe, ee)
        }
      }
    }

    function aj(ee, Qe, je, le) {
      ! function(ee, Qe, je) {
        if (!Qe) return;
        const le = Qe[fe],
          Me = !le._isSchema;
        let ae;
        Me ? (Qe = le.parent, je = le.parentIndex, ae = Qe?.[fe].metadata) : ae = le.metadata;
        const Re = (ae?.[Te]?.includes(je) ? Gj : 0) | (ae?.[qe]?.includes(je) ? Fj : 0),
          ne = le.flags & Bj | Re,
          Ye = ee.flags;
        ee.flags = Ye | ne;
        ne & ~Ye & Fj && (ee.reset(), ee.unreliableRecorder?.reset());
        const re = ee.root?.types;
        if (!re?.hasFilters) return;
        const oe = ae?.[Be]?.includes(je) ?? !1,
          Ke = ae?.[Je]?.includes(je) ?? !1,
          ie = le.isFiltered || oe || Ke;
        if (ee.isFiltered = ie, Ke && !Me) {
          ee.isStreamCollection = !0;
          const Qe = gQ(ee.ref);
          if (void 0 === Qe.priority) {
            const ee = xQ.getStreamPriority(ae, je);
            void 0 !== ee && (Qe.priority = ee)
          }
          ee.root?.registerStream(ee.ref)
        }
        if (ie) {
          const Qe = nj(ee);
          ee.isVisibilitySharedWithParent = le.isFiltered && Qe && !Ke && (!oe || Me && ae[je].tag !== wl)
        }
      }(ee, Qe, je), ee.isFullStateOnly || (ee.has() && ee.root?.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && ee.root?.enqueueUnreliable(ee), ee.has() || ee.unreliableRecorder?.has() || ee.root?.enqueueChangeTree(ee))
    }

    function Rj(ee) {
      const Qe = ee.pendingFilterRefresh;
      for (let je = 0; je < Qe.length; je++) {
        const ee = Qe[je];
        0 !== (ee.flags & tj) && Yj(ee)
      }
      Qe.length = 0
    }

    function nj(ee) {
      return ee._isSchema || "string" !== typeof ee.refTarget[Ne]
    }

    function Yj(ee) {
      ee.flags &= ~tj;
      const Qe = ee.root;
      if (void 0 === Qe || void 0 === ee.parentRef) return;
      const je = nj(ee);
      let le = Aj(ee, ee.parentRef, ee._parentIndex, je);
      for (let ae = ee.extraParents; void 0 !== ae && le !== ij; ae = ae.next) le |= Aj(ee, ae.ref, ae.index, je);
      if (0 === le) return;
      ee.isVisibilitySharedWithParent = 0 !== (le & Kj);
      const Me = 0 === (le & oj);
      Me !== ee.isFiltered && (ee.isFiltered = Me, Me || ee.isFullStateOnly || (ee.forEachLiveWithCtx(ee, jj), ee.has() && Qe.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && Qe.enqueueUnreliable(ee)), ee.forEachChildWithCtx(ee, wj))
    }
    const rj = 1,
      oj = 2,
      Kj = 4,
      ij = rj | oj | Kj;

    function Aj(ee, Qe, je, le) {
      const Me = Qe[fe];
      if (Me.root !== ee.root || ! function(ee, Qe, je) {
          const le = Qe.refTarget;
          if (Qe.isArray) {
            const Qe = le.items,
              Me = Qe[je];
            if (void 0 !== Me && Me[fe] === ee) return !0;
            for (let je = 0, le = Qe.length; je < le; je++) {
              const le = Qe[je];
              if (void 0 !== le && le[fe] === ee) return !0
            }
            return !1
          }
          const Me = Qe.getValue(je);
          return void 0 !== Me && Me[fe] === ee
        }(ee, Me, je)) return 0;
      Me.flags & tj && Yj(Me);
      let ae = rj;
      if (Me._isSchema) {
        void 0 !== Me.encDescriptor.tags[je] || Me.isFieldStream(je) || (Me.isFiltered ? le && (ae |= Kj) : ae |= oj)
      } else if (Me.isFiltered) {
        if (le && !Me.isStreamCollection) {
          const ee = Me.parent?.[fe];
          (ee?._isSchema ? ee.encDescriptor.tags[Me.parentIndex] : void 0) !== wl && (ae |= Kj)
        }
      } else ae |= oj;
      return ae
    }
    const wj = (ee, Qe, je) => {
      Yj(Qe)
    };

    function fj(ee, Qe, je, le) {
      if (ee.addParent(Qe, le), !je) return;
      const Me = je.add(ee);
      je !== ee.root && (ee.root = je, aj(ee, Qe, le));
      const ae = Qe?.[fe];
      if (void 0 !== ae && void 0 !== ae.subscribedViews && void 0 !== Qe[Ne] && function(ee, Qe, je, le) {
          const Me = ee.subscribedViews;
          if (void 0 === Me) return;
          const ae = ee.isStreamCollection,
            Re = ae ? ee.ref : void 0,
            ne = ae ? void 0 : je[fe];
          for (let Ye = 0, re = Me.length; Ye < re; Ye++) {
            let ee = Me[Ye];
            for (; 0 !== ee;) {
              const je = ee & -ee;
              ee ^= je;
              const re = 32 * Ye + (31 - Math.clz32(je)),
                oe = le.activeViews.get(re),
                Ke = oe?.deref();
              void 0 !== Ke ? ae ? TQ(Re, re, Qe) : void 0 !== ne && Ke.markVisible(ne) : Me[Ye] &= ~je
            }
          }
        }(ae, le, ee.ref, je), Me) {
        let Qe = pj[cj];
        void 0 === Qe && (Qe = {
          parentRef: void 0,
          root: void 0
        }, pj[cj] = Qe), Qe.parentRef = ee.ref, Qe.root = je, cj++, Pj(ee, Qe, vj), cj--
      }
    }

    function Nj(ee, Qe, je) {
      ee(Qe, je)
    }

    function Pj(ee, Qe, je) {
      const le = ee.refTarget;
      if (le[Ne]) {
        if ("string" !== typeof le[Ne]) {
          const ee = le.items;
          if (void 0 !== ee)
            for (let le = 0, Me = ee.length; le < Me; le++) {
              const Me = ee[le];
              Me && je(Qe, Me[fe], le)
            } else {
              const ee = le.$items,
                Me = le._collectionIndexes;
              for (const le of ee.keys()) {
                const ae = ee.get(le);
                ae && je(Qe, ae[fe], Me?.[le] ?? le)
              }
            }
        }
      } else {
        const Me = ee.metadata,
          ae = Me?.[te];
        if (!ae) return;
        const Re = ee.encDescriptor.names;
        for (let ee = 0, ne = ae.length; ee < ne; ee++) {
          const Me = ae[ee],
            ne = le[Re[Me]];
          ne && je(Qe, ne[fe], Me)
        }
      }
    }

    function mj(ee, Qe, je) {
      Qe.root !== ee ? Qe.setRoot(ee) : ee.add(Qe)
    }
    const pj = [];
    let cj = 0;

    function vj(ee, Qe, je) {
      if (Qe.root === ee.root) return ee.root.add(Qe), void ee.root.moveNextToParent(Qe);
      Qe.setParent(ee.parentRef, ee.root, je)
    }

    function Sj(ee, Qe, je) {
      const le = (3 & je) << 3;
      return je < 4 ? ee >>> le & 255 : Qe >>> le & 255
    }
    const hj = (ee, Qe, je) => ee(Qe, je);
    const Gj = 16,
      Fj = 32,
      gj = 128,
      tj = 256,
      Bj = Gj | Fj;
    class zj {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(ee) {
        this.flags = ee ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ee) {
        this.flags = ee ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ee) {
        this.flags = ee ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ee) {
        this.flags = ee ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Gj)
      }
      set isPatchOnly(ee) {
        this.flags = ee ? this.flags | Gj : this.flags & ~Gj
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Fj)
      }
      set isFullStateOnly(ee) {
        this.flags = ee ? this.flags | Fj : this.flags & ~Fj
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ee) {
        this.flags = ee ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & gj)
      }
      set needsRestage(ee) {
        this.flags = ee ? this.flags | gj : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new VQ(this.metadata?.[ge] ?? 0) : new uQ), this.unreliableRecorder
      }
      isFieldUnreliable(ee) {
        const Qe = this.encDescriptor;
        return !!Qe.hasAnyUnreliable && (ee < 32 ? 0 !== (Qe.unreliableBitmask & 1 << ee) : xQ.hasUnreliableAtIndex(this.metadata, ee))
      }
      isFieldFullStateOnly(ee) {
        if (this.isFullStateOnly) return !0;
        const Qe = this.encDescriptor;
        return !!Qe.hasAnyFullStateOnly && (ee < 32 ? 0 !== (Qe.fullStateOnlyBitmask & 1 << ee) : xQ.hasFullStateOnlyAtIndex(this.metadata, ee))
      }
      isFieldStream(ee) {
        const Qe = this.encDescriptor;
        return !!Qe.hasAnyStream && (ee < 32 ? 0 !== (Qe.streamBitmask & 1 << ee) : xQ.hasStreamAtIndex(this.metadata, ee))
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        this.ref = ee, this.refTarget = Qe;
        const je = ej(ee);
        this.encDescriptor = je, this.metadata = je.metadata;
        const le = je.isSchema;
        if (this._isSchema = le, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, le) {
          const ee = this.metadata?.[ge] ?? 0;
          ee > 7 && (this.ops = new Uint8Array(ee + 1))
        } else this.collDirty = new Map
      }
      _opAt(ee) {
        const Qe = this.ops;
        if (void 0 !== Qe) return Qe[ee];
        const je = (3 & ee) << 3;
        return ee < 4 ? this.opsLow >>> je & 255 : this.opsHigh >>> je & 255
      }
      _opPut(ee, Qe) {
        const je = this.ops;
        if (void 0 !== je) return void(je[ee] = Qe);
        const le = (3 & ee) << 3,
          Me = ~(255 << le);
        ee < 4 ? this.opsLow = this.opsLow & Me | Qe << le : this.opsHigh = this.opsHigh & Me | Qe << le
      }
      _markDirty(ee) {
        ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      record(ee, Qe) {
        if (this._isSchema) {
          const je = this._opAt(ee);
          0 === je ? this._opPut(ee, Qe) : (je === Me.DELETE || je === Me.ADD && Qe === Me.DELETE_AND_ADD) && this._opPut(ee, Me.DELETE_AND_ADD), this._markDirty(ee)
        } else {
          const je = this.collDirty,
            le = je.get(ee);
          let ae;
          ae = void 0 === le ? Qe : le === Me.DELETE || le === Me.ADD && Qe === Me.DELETE_AND_ADD ? Me.DELETE_AND_ADD : le, je.set(ee, ae)
        }
      }
      recordDelete(ee, Qe) {
        this._isSchema ? (this._opPut(ee, Qe), this._markDirty(ee)) : this.collDirty.set(ee, Qe)
      }
      recordRaw(ee, Qe) {
        this._isSchema ? (this._opPut(ee, Qe), this._markDirty(ee)) : this.collDirty.set(ee, Qe)
      }
      recordPure(ee) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ee])
      }
      operationAt(ee) {
        if (this._isSchema) {
          const Qe = this._opAt(ee);
          return 0 === Qe ? void 0 : Qe
        }
        return this.collDirty.get(ee)
      }
      setOperationAt(ee, Qe) {
        if (this._isSchema) this._opPut(ee, Qe);
        else {
          const je = this.collDirty;
          je.has(ee) && je.set(ee, Qe)
        }
      }
      forEach(ee) {
        this.forEachWithCtx(ee, hj)
      }
      forEachWithCtx(ee, Qe) {
        if (this._isSchema) {
          let je = this.dirtyLow,
            le = this.dirtyHigh;
          const Me = this.ops;
          if (void 0 !== Me) {
            for (; 0 !== je;) {
              const le = je & -je,
                ae = 31 - Math.clz32(le);
              je ^= le, Qe(ee, ae, Me[ae])
            }
            for (; 0 !== le;) {
              const je = le & -le,
                ae = 31 - Math.clz32(je) + 32;
              le ^= je, Qe(ee, ae, Me[ae])
            }
          } else {
            const le = this.opsLow,
              Me = this.opsHigh;
            for (; 0 !== je;) {
              const ae = je & -je,
                Re = 31 - Math.clz32(ae);
              je ^= ae, Qe(ee, Re, Sj(le, Me, Re))
            }
          }
          return
        }
        const je = this.collDirty,
          le = this.collPureOps;
        if (void 0 !== le && le.length > 0) {
          let Me = 0,
            ae = 0;
          for (const [Re, ne] of je) {
            for (; Me < le.length && le[Me][0] <= ae;) {
              const je = le[Me++][1];
              Qe(ee, -je, je)
            }
            Qe(ee, Re, ne), ae++
          }
          for (; Me < le.length;) {
            const je = le[Me++][1];
            Qe(ee, -je, je)
          }
        } else
          for (const [Me, ae] of je) Qe(ee, Me, ae)
      }
      size() {
        return this._isSchema ? ZQ(this.dirtyLow) + ZQ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(ee, Qe) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const je = this.collDirty,
          le = new Map,
          ae = !this.paused && !this.isFullStateOnly;
        if (ee > 0)
          for (const [Me, Re] of je) Me < ee && le.set(Me, Re);
        if (ae)
          for (let Re = 0; Re < Qe; Re++) le.set(ee + Re, Me.ADD);
        for (const [Me, Re] of je) Me >= ee && le.set(Me + Qe, Re);
        this.collDirty = le, ae && this.root?.enqueueChangeTree(this)
      }
      removeAt(ee, Qe) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const je = this.collDirty,
          le = ee + Qe;
        let Me = !1;
        for (const Re of je.keys())
          if (Re >= le) {
            Me = !0;
            break
          } if (!Me) {
          for (let Qe = ee; Qe < le; Qe++) je.delete(Qe);
          return
        }
        const ae = new Map;
        for (const [Re, ne] of je) Re < ee ? ae.set(Re, ne) : Re >= le && ae.set(Re - Qe, ne);
        this.collDirty = ae
      }
      unshift(ee) {
        this.insertAt(0, ee)
      }
      setRoot(ee) {
        ! function(ee, Qe) {
          ee.root = Qe;
          const je = Qe.add(ee);
          aj(ee, ee.parent, ee.parentIndex), je && Pj(ee, Qe, mj)
        }(this, ee)
      }
      setParent(ee, Qe, je) {
        fj(this, ee, Qe, je)
      }
      forEachChild(ee) {
        Pj(this, ee, Nj)
      }
      forEachChildWithCtx(ee, Qe) {
        Pj(this, ee, Qe)
      }
      forEachLive(ee) {
        Mj(this, ee, lj)
      }
      forEachLiveWithCtx(ee, Qe) {
        Mj(this, ee, Qe)
      }
      operation(ee) {
        this.paused || this.isFullStateOnly || (this.recordPure(ee), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ee, Qe, je) {
        if (!this.paused && !this.isFieldFullStateOnly(ee)) {
          if (this.isFieldUnreliable(ee) && !this.isNew) {
            const le = this.ensureUnreliableRecorder();
            return je ? le.recordRaw(ee, Qe) : le.record(ee, Qe), void this.root?.enqueueUnreliable(this)
          }
          je ? this.recordRaw(ee, Qe) : this.record(ee, Qe), this.root?.enqueueChangeTree(this)
        }
      }
      change(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.ADD;
        this._routeAndRecord(ee, Qe, !1)
      }
      indexedOperation(ee, Qe) {
        this._routeAndRecord(ee, Qe, !0)
      }
      getChange(ee) {
        return this.operationAt(ee)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ee) {
        const Qe = this.paused;
        this.paused = !0;
        try {
          return ee()
        } finally {
          this.paused = Qe
        }
      }
      markDirty(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.ADD;
        const je = this.paused;
        this.paused = !1;
        try {
          this.change(ee, Qe)
        } finally {
          this.paused = je
        }
      }
      getValue(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ie](ee, Qe)
      }
      delete(ee, Qe) {
        if (void 0 === ee) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ee}'`)
          } catch (aM) {
            console.warn(aM)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ee)) return this.getValue(ee);
        const je = this.isFieldUnreliable(ee) && !this.isNew;
        je ? this.ensureUnreliableRecorder().recordDelete(ee, Qe ?? Me.DELETE) : this.recordDelete(ee, Qe ?? Me.DELETE);
        const le = this.getValue(ee);
        return le && le[fe] && this.root?.remove(le[fe]), je ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), le
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[me]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[me]?.()
      }
      discard() {
        this._isSchema || this.refTarget[me]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ee = ee => {
          if (ee < 0) return;
          const Qe = this.getValue(ee);
          Qe && Qe[fe] && Qe[fe].discardAll()
        };
        this.forEach(ee), this.unreliableRecorder?.forEach(ee), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(ee, Qe) {
        ! function(ee, Qe, je) {
          if (ee.parentRef) {
            if (ee.parentRef[fe] === Qe[fe]) return void(ee._parentIndex = je);
            if (Qj(ee, ((ee, je) => ee[fe] === Qe[fe]))) return void(ee._parentIndex = je)
          }
          void 0 === ee.parentRef ? (ee.parentRef = Qe, ee._parentIndex = je) : (ee.extraParents = {
            ref: ee.parentRef,
            index: ee._parentIndex,
            next: ee.extraParents
          }, ee.parentRef = Qe, ee._parentIndex = je)
        }(this, ee, Qe)
      }
      setParentIndex(ee, Qe) {
        ! function(ee, Qe, je) {
          if (void 0 !== ee.extraParents)
            if (ee.parentRef[fe] !== Qe[fe]) {
              for (let le = ee.extraParents; void 0 !== le; le = le.next)
                if (le.ref[fe] === Qe[fe]) return void(le.index = je)
            } else ee._parentIndex = je;
          else ee._parentIndex = je
        }(this, ee, Qe)
      }
      removeParent() {
        return function(ee, Qe) {
          if (ee.parentRef && ee.parentRef[fe] === Qe[fe]) return ee.extraParents ? (ee.parentRef = ee.extraParents.ref, ee._parentIndex = ee.extraParents.index, ee.extraParents = ee.extraParents.next) : (ee.parentRef = void 0, ee._parentIndex = void 0), !0;
          let je = ee.extraParents,
            le = null;
          for (; je;) {
            if (je.ref[fe] === Qe[fe]) return le ? le.next = je.next : ee.extraParents = je.next, !0;
            le = je, je = je.next
          }
          return void 0 === ee.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ee) {
        return function(ee, Qe) {
          if (void 0 !== ee.parentRef && Qe(ee.parentRef, ee._parentIndex)) return {
            ref: ee.parentRef,
            index: ee._parentIndex
          };
          for (let je = ee.extraParents; void 0 !== je; je = je.next)
            if (Qe(je.ref, je.index)) return {
              ref: je.ref,
              index: je.index
            }
        }(this, ee)
      }
      hasParent(ee) {
        return Qj(this, ee)
      }
      indexInParent(ee) {
        return function(ee, Qe) {
          if (ee.parentRef && ee.parentRef[fe] === Qe[fe]) return ee._parentIndex;
          for (let je = ee.extraParents; void 0 !== je; je = je.next)
            if (je.ref[fe] === Qe[fe]) return je.index
        }(this, ee)
      }
      getAllParents() {
        return function(ee) {
          const Qe = [];
          ee.parentRef && Qe.push({
            ref: ee.parentRef,
            index: ee._parentIndex
          });
          let je = ee.extraParents;
          for (; je;) Qe.push({
            ref: je.ref,
            index: je.index
          }), je = je.next;
          return Qe
        }(this)
      }
    }
    class Lj {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ee) {
        this.ref = ee
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(ee) {
        return ee()
      }
      markDirty() {}
      forEachChild(ee) {
        const Qe = this.ref;
        if (Qe[Ne]) {
          if ("string" !== typeof Qe[Ne])
            for (const [je, le] of Qe.entries()) le && ee(le[fe], Qe._collectionIndexes?.[je] ?? je);
          return
        }
        const je = Qe.constructor,
          le = je?.[Symbol.metadata];
        if (!le) return;
        const Me = le[te] ?? [];
        for (let ae = 0; ae < Me.length; ae++) {
          const je = Me[ae],
            Re = Qe[le[je].name];
          Re && ee(Re[fe], je)
        }
      }
      forEachChildWithCtx(ee, Qe) {
        this.forEachChild(((je, le) => Qe(ee, je, le)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Tj(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      var je;
      Object.defineProperty(ee, fe, {
        value: (je = Qe, new Lj(je)),
        enumerable: !1,
        writable: !0
      })
    }

    function Uj(ee, Qe, je, le, ae, Re, Ye) {
      void 0 !== Ye ? Ye(Qe, le, Re) : "string" === typeof je ? QQ[je]?.(Qe, le, Re) : null != je[Symbol.metadata] ? (QQ.number(Qe, le[ne], Re), (ae & Me.ADD) === Me.ADD && ee.tryEncodeTypeId(Qe, je, le.constructor, Re)) : QQ.number(Qe, le[ne], Re)
    }
    const qj = function(ee, Qe, je, le, ae, Re, ne, Ye) {
        if (Qe[Re.offset++] = 255 & (le | ae), ae === Me.DELETE) return;
        const re = je.encDescriptor,
          oe = je.ref,
          Ke = oe[ve][le] ?? oe[re.names[le]];
        Uj(ee, Qe, re.types[le], Ke, ae, Re, re.encoders[le])
      },
      Jj = function(ee, Qe, je, le, ae, Re) {
        if (Qe[Re.offset++] = 255 & ae, QQ.number(Qe, le, Re), ae === Me.DELETE) return;
        const ne = je.ref;
        if ((ae & Me.ADD) === Me.ADD) {
          const ee = ne.$indexes.get(le);
          QQ.string(Qe, ee, Re)
        }
        Uj(ee, Qe, ne[Ne], ne[ie](le), ae, Re)
      },
      Wj = function(ee, Qe, je, le, ae, Re) {
        if (Qe[Re.offset++] = 255 & ae, QQ.number(Qe, le, Re), ae === Me.DELETE) return;
        const ne = je.ref;
        Uj(ee, Qe, ne[Ne], ne[ie](le), ae, Re)
      },
      Cj = function(ee, Qe, je, le, ae, Re) {
        const ne = je.ref;
        (ae & Me.ADD) === Me.ADD && "function" === typeof ne.set ? Jj(ee, Qe, je, le, ae, Re) : Wj(ee, Qe, je, le, ae, Re)
      },
      yj = function(ee, Qe, je, le, ae, Re, Ye, re) {
        const oe = je.refTarget,
          Ke = oe[Ne],
          Ae = "string" !== typeof Ke;
        let we;
        if (re && je.isFiltered && Ae) {
          const ee = oe.tmpItems[le];
          if (!ee) return;
          if (we = ee[ne], ae === Me.DELETE) ae = Me.DELETE_BY_REFID;
          else if ((ae & Me.ADD) === Me.ADD) ae = Me.ADD_BY_REFID;
          else if ((ae & Me.MOVE) === Me.MOVE) return
        } else if (ae === Me.DELETE && Ae) {
          const ee = oe.tmpItems[le];
          if (!ee) return;
          we = ee[ne], ae = Me.DELETE_BY_REFID
        } else we = le;
        if (Qe[Re.offset++] = 255 & ae, QQ.number(Qe, we, Re), ae === Me.DELETE || ae === Me.DELETE_BY_REFID) return;
        Uj(ee, Qe, Ke, oe[ie](le, Ye), ae, Re)
      };

    function Ij(ee, Qe, je, le, ae, Re, Ye) {
      const re = ee.resyncVisited;
      let oe = re.get(ee.currentRefId);
      if (void 0 === oe && re.set(ee.currentRefId, oe = new Set), oe.add(le), void 0 !== ae && je === Me.ADD && ae !== Re) {
        const je = ae[ne];
        void 0 !== je && (ee.root.removeRef(je), Ye?.push({
          ref: Qe,
          refId: ee.currentRefId,
          op: Me.DELETE,
          dynamicIndex: le,
          value: void 0,
          previousValue: ae
        }))
      }
    }

    function Hj(ee, Qe, je, le) {
      const Me = Qe[ne];
      if (void 0 === Me || je.has(Me)) return;
      je.add(Me);
      const ae = Qe.constructor[Symbol.metadata],
        Re = ae?.[te];
      if (void 0 === Re) return;
      const Ye = ae[Te];
      for (let ne = 0; ne < Re.length; ne++) {
        const Me = Re[ne];
        if (void 0 !== Ye && Ye.includes(Me)) continue;
        const re = ae[Me],
          oe = Qe[re.name];
        oe && (Bl.is(re.type) ? Hj(ee, oe, je, le) : sj(ee, oe, je, le))
      }
    }

    function sj(ee, Qe, je, le) {
      const ae = Qe[Pe] ?? Qe,
        Re = ae[ne];
      if (void 0 === Re || je.has(Re)) return;
      je.add(Re);
      const Ye = ee.resyncVisited.get(Re);
      if (void 0 === Ye) return;
      const re = ee.root;
      ae[we](Ye, ((ee, je) => {
        le?.push({
          ref: Qe,
          refId: Re,
          op: Me.DELETE,
          dynamicIndex: je,
          value: void 0,
          previousValue: ee
        });
        const ae = ee?.[ne];
        void 0 !== ae && re.removeRef(ae)
      }), (Qe => {
        Bl.isSchema(Qe) && Hj(ee, Qe, je, le)
      }))
    }
    const bj = 1,
      dj = 2,
      kj = 3,
      Oj = 4,
      Xj = 5;

    function xj(ee, Qe, je, le, ae, Re, Ye, re, oe) {
      const Ke = ee.root;
      let ie;
      if ((Qe & Me.DELETE) === Me.DELETE) {
        const ee = ae?.[ne];
        void 0 !== ee && Ke.removeRef(ee), Qe !== Me.DELETE_AND_ADD && je[Ae](le), ie = void 0
      }
      if (Qe === Me.DELETE);
      else if ("string" === typeof Re) ie = pQ[Re](Ye, re);
      else if (WQ(Re)) ie = function(ee, Qe, je) {
        return yQ(ee, (0, pQ[ee.wire])(Qe, je))
      }(Re.quantized, Ye, re);
      else if (Bl.is(Re)) {
        const je = pQ.number(Ye, re);
        if (ie = Ke.refs.get(je), (Qe & Me.ADD) === Me.ADD) {
          const le = ee.getInstanceType(Ye, re, Re);
          ie || (ie = ee.createInstanceOfType(le)), Ke.addRef(je, ie, ie !== ae || Qe === Me.DELETE_AND_ADD && ie === ae)
        }
      } else {
        const je = (we = Object.keys(Re)[0], cQ[we]),
          le = pQ.number(Ye, re);
        null !== ee.resyncVisited && function(ee, Qe) {
          const je = ee.resyncVisited;
          je.has(Qe) || je.set(Qe, new Set)
        }(ee, le);
        const Ae = Ke.refs.has(le) ? ae || Ke.refs.get(le) : je.constructor.initializeForDecoder();
        if (ie = Ae.clone(!0), ie[Ne] = Object.values(Re)[0], ae) {
          let ee = ae[ne];
          if (void 0 !== ee && le !== ee) {
            (Qe & Me.DELETE) !== Me.DELETE && Ke.removeRef(ee);
            const je = ae.entries();
            let le;
            for (;
              (le = je.next()) && !le.done;) {
              const [Qe, je] = le.value;
              "object" === typeof je && (ee = je[ne]), oe?.push({
                ref: ae,
                refId: ee,
                op: Me.DELETE,
                field: Qe,
                value: void 0,
                previousValue: je
              })
            }
          }
        }
        Ke.addRef(le, ie, Ae !== ae || Qe === Me.DELETE_AND_ADD && Ae === ae)
      }
      var we;
      return ie
    }
    const Ej = function(ee, Qe, je, le, Me) {
        const ae = Qe[je.offset++],
          Re = le.constructor[Symbol.metadata],
          ne = ae >> 6 << 6,
          Ye = ae % (ne || 255),
          re = Re[Ye];
        if (void 0 === re) return console.warn("@colyseus/schema: field not defined at", {
          index: Ye,
          ref: le.constructor.name,
          metadata: Re
        }), -1;
        const oe = !0 === re.deprecated,
          Ke = oe ? void 0 : le[ie](Ye),
          Ae = xj(ee, ne, le, Ye, Ke, re.type, Qe, je, Me);
        oe || (null !== Ae && void 0 !== Ae && (le[re.name] = Ae), Ke !== Ae && Me?.push({
          ref: le,
          refId: ee.currentRefId,
          op: ne,
          field: re.name,
          value: Ae,
          previousValue: Ke
        }))
      },
      Vj = function(ee, Qe, je, le, ae) {
        const Re = le[Pe] ?? le,
          ne = Qe[je.offset++];
        if (ne === Me.CLEAR) return ee.removeChildRefs(Re, ae), void Re.clear();
        const Ye = pQ.number(Qe, je),
          re = Re[Ne],
          oe = Re.constructor.COLLECTION_KIND;
        let Ke;
        (ne & Me.ADD) === Me.ADD ? oe === bj ? (Ke = pQ.string(Qe, je), Re.setIndex(Ye, Ke)) : Ke = Ye : Ke = Re.getIndex(Ye);
        const Ae = Re[ie](Ye),
          we = xj(ee, ne, le, Ye, Ae, re, Qe, je, ae);
        if (null !== ee.resyncVisited && Ij(ee, le, ne, Ke, Ae, we, ae), null !== we && void 0 !== we) switch (oe) {
          case bj:
            Re.$items.set(Ke, we);
            break;
          case dj:
            Re.$setAt(Ye, we, null !== ee.resyncVisited && ne === Me.ADD ? Me.REPLACE : ne);
            break;
          case kj:
          case Oj:
          case Xj:
            Re.$items.has(Ye) || (Re.$items.set(Ye, we), "number" === typeof Re.$refId && Ye >= Re.$refId && (Re.$refId = Ye + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Re.constructor?.name} \u2014 item at index ${Ye} was not stored.`)
        }
        Ae !== we && ae?.push({
          ref: le,
          refId: ee.currentRefId,
          op: ne,
          dynamicIndex: Ke,
          value: we,
          previousValue: Ae
        })
      },
      uj = function(ee, Qe, je, le, ae) {
        const Re = le[Pe] ?? le;
        let ne, Ye = Qe[je.offset++];
        if (Ye === Me.CLEAR) return ee.removeChildRefs(Re, ae), void Re.clear();
        if (Ye === Me.REVERSE) return void Re.items.reverse();
        if (Ye === Me.DELETE_BY_REFID) {
          const Ye = pQ.number(Qe, je),
            re = ee.root.refs.get(Ye);
          if (void 0 === re) return;
          if (ee.root.removeRef(Ye), ne = Re.findIndex((ee => ee === re)), -1 === ne) return;
          return Re[Ae](ne), void ae?.push({
            ref: le,
            refId: ee.currentRefId,
            op: Me.DELETE,
            dynamicIndex: ne,
            value: void 0,
            previousValue: re
          })
        }
        if (Ye === Me.ADD_BY_REFID) {
          const le = pQ.number(Qe, je),
            Me = ee.root.refs.get(le);
          Me && (ne = Re.findIndex((ee => ee === Me))), -1 !== ne && void 0 !== ne || (ne = Re.length)
        } else ne = pQ.number(Qe, je);
        const re = Re[Ne];
        let oe = ne;
        const Ke = Re.items[ne],
          ie = xj(ee, Ye, le, ne, Ke, re, Qe, je, ae);
        null !== ee.resyncVisited && Ij(ee, le, Ye, ne, Ke, ie, ae), null !== ie && void 0 !== ie && ie !== Ke && Re.$setAt(ne, ie, null !== ee.resyncVisited && Ye === Me.ADD ? Me.REPLACE : Ye), Ke !== ie && ae?.push({
          ref: le,
          refId: ee.currentRefId,
          op: Ye,
          dynamicIndex: oe,
          value: ie,
          previousValue: Ke
        })
      };
    class Zj extends Error {}

    function Dj(ee, Qe, je, le) {
      if (!(ee instanceof Qe)) throw new Zj(`a '${Qe.name}' was expected, but '${ee&&ee.constructor.name}' was provided in ${je.constructor.name}#${le}`)
    }
    const el = (ee, Qe) => {
        const je = ee.toString(),
          le = Qe.toString();
        return je < le ? -1 : je > le ? 1 : 0
      },
      Ql = {
        get: (ee, Qe) => "symbol" === typeof Qe || isNaN(Qe) ? Reflect.get(ee, Qe) : ee.items[Qe],
        set: (ee, Qe, je) => {
          if ("symbol" !== typeof Qe && !isNaN(Qe)) {
            if (void 0 === je || null === je) ee.$deleteAt(Qe);
            else {
              let le;
              if (je[fe]) {
                Dj(je, ee[Ne], ee, Qe);
                const ae = ee.items[Qe];
                ee.isMovingItems ? (le = ee.$wireIndex(Number(Qe)), void 0 !== ae ? je[fe].isNew ? ee[fe].indexedOperation(le, Me.MOVE_AND_ADD) : (ee[fe].getChange(le) & Me.DELETE) === Me.DELETE ? ee[fe].indexedOperation(le, Me.DELETE_AND_MOVE) : ee[fe].indexedOperation(le, Me.MOVE) : je[fe].isNew && ee[fe].indexedOperation(le, Me.ADD), je[fe].setParent(ee, ee[fe].root, le)) : le = ee.$changeAt(Number(Qe), je), void 0 !== ae && ae[fe].root?.remove(ae[fe])
              } else le = ee.$changeAt(Number(Qe), je);
              ee.items[Qe] = je, void 0 !== le && (ee.tmpItems[le] = je)
            }
            return !0
          }
          return Reflect.set(ee, Qe, je)
        },
        deleteProperty: (ee, Qe) => ("number" === typeof Qe ? ee.$deleteAt(Qe) : delete ee[Qe], !0),
        has: (ee, Qe) => "symbol" === typeof Qe || isNaN(Number(Qe)) ? Reflect.has(ee, Qe) : Reflect.has(ee.items, Qe)
      };
    class jl {
      [fe];
      [ne];
      [Pe];
      [Ne];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[re] = yj;
      static[oe] = uj;
      static COLLECTION_KIND = dj;
      static[Ke](ee, Qe, je) {
        if (!je) return !0;
        const le = ee[Pe] ?? ee;
        return "string" === typeof le[Ne] || je.isChangeTreeVisible(le.tmpItems[Qe]?.[fe])
      }
      static is(ee) {
        return Array.isArray(ee) || void 0 !== ee.array
      }
      static from(ee) {
        return new jl(...Array.from(ee))
      }
      constructor() {
        this[Ne] = void 0, this[Pe] = this;
        const ee = new Proxy(this, Ql);
        return Object.defineProperty(this, fe, {
          value: new zj(ee, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ee
      }
      static initializeForDecoder() {
        const ee = Object.create(jl.prototype);
        ee.items = [], ee.isMovingItems = !1, ee._needsCompaction = !1, ee[Ne] = void 0, ee[Pe] = ee;
        const Qe = new Proxy(ee, Ql);
        return Tj(ee, Qe), Qe
      }
      set length(ee) {
        0 === ee ? this.clear() : ee < this.items.length ? this.splice(ee, this.length - ee) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[fe].pause()
      }
      resumeTracking() {
        this[fe].resume()
      }
      untracked(ee) {
        return this[fe].untracked(ee)
      }
      get isTrackingPaused() {
        return this[fe].paused
      }
      push() {
        const ee = this[Pe],
          Qe = ee.items,
          je = ee.tmpItems,
          le = ee[fe],
          ae = ee[Ne];
        let Re = je.length;
        for (let ne = 0, Ye = arguments.length; ne < Ye; ne++, Re++) {
          const Ye = ne < 0 || arguments.length <= ne ? void 0 : arguments[ne];
          if (void 0 === Ye || null === Ye) return;
          "object" === typeof Ye && ae && Dj(Ye, ae, ee, ne), le.indexedOperation(Re, Me.ADD), Qe.push(Ye), je.push(Ye), Ye[fe]?.setParent(this, le.root, Re)
        }
        return Re
      }
      pop() {
        const ee = this[Pe],
          Qe = ee.tmpItems,
          je = ee.deletedIndexes;
        let le = -1;
        for (let ae = Qe.length - 1; ae >= 0; ae--)
          if (!0 !== je[ae]) {
            le = ae;
            break
          } if (le < 0) return;
        const Me = ee.$isUnsentAdd(le);
        return ee[fe].delete(le), Me ? ee.$cancelAdd(le) : je[le] = !0, ee.items.pop()
      }
      at(ee) {
        return ee < 0 && (ee += this.length), this.items[ee]
      }
      $wireIndex(ee) {
        const Qe = this.deletedIndexes;
        if (0 === Qe.length) return ee;
        const je = this.tmpItems;
        let le = 0;
        for (let Me = 0; Me < je.length; Me++)
          if (!0 !== Qe[Me]) {
            if (le === ee) return Me;
            le++
          } return je.length + (ee - le)
      }
      $isUnsentAdd(ee) {
        const Qe = this[fe];
        return 0 === (576 & Qe.flags) && !Qe.paused && "string" !== typeof this[Ne] && Qe.operationAt(ee) === Me.ADD
      }
      $cancelAdd(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this[fe],
          le = this.tmpItems[ee];
        this.tmpItems.splice(ee, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ee, 1), je.removeAt(ee, 1);
        const Me = le?.[fe];
        void 0 !== Me && void 0 === Me.root && Me.removeParent(this), Qe && this.$reindexChildren(ee)
      }
      $reindexChildren(ee, Qe) {
        if (!this[fe].hasFilteredFields) return;
        if ("string" === typeof this[Ne]) return;
        const je = this.tmpItems,
          le = je.length;
        if (void 0 !== Qe)
          for (; ee < le && je[ee] === Qe[ee];) ee++;
        for (let Me = ee; Me < le; Me++) je[Me]?.[fe]?.setParentIndex(this, Me)
      }
      $changeAt(ee, Qe) {
        if (void 0 === Qe || null === Qe) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ee] === Qe) return;
        const je = void 0 !== this.items[ee] ? "object" === typeof Qe ? Me.DELETE_AND_ADD : Me.REPLACE : Me.ADD,
          le = this.$wireIndex(ee),
          ae = this[fe];
        return ae.change(le, je), Qe[fe]?.setParent(this, ae.root, le), le
      }
      $deleteAt(ee, Qe) {
        this[fe].delete(this.$wireIndex(ee), Qe)
      }
      $setAt(ee, Qe, je) {
        je === Me.ADD && void 0 !== this.items[ee] ? this.items.splice(ee, 0, Qe) : je === Me.DELETE_AND_MOVE ? (this.items.splice(ee, 1), this.items[ee] = Qe) : (ee > this.items.length && (this._needsCompaction = !0), this.items[ee] = Qe)
      }
      clear() {
        const ee = this[Pe];
        if (0 === ee.items.length) return;
        const Qe = ee[fe];
        Qe.forEachChild(((ee, je) => {
          Qe.root?.remove(ee)
        })), Qe.discard(), Qe.operation(Me.CLEAR), ee.items.length = 0, ee.tmpItems.length = 0
      } [pe]() {
        const ee = this[Pe] ?? this,
          Qe = ee[fe];
        if (Qe.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const je = ee.items;
        for (let le = 0; le < je.length; le++) je[le]?.[pe]?.();
        ee.items.length = 0, ee.tmpItems.length = 0, ee.deletedIndexes.length = 0, Qe.recycle(), ee[ne] = void 0
      }
      concat() {
        return new jl(...this.items.concat(...arguments))
      }
      join(ee) {
        return this.items.join(ee)
      }
      reverse() {
        const ee = this[Pe],
          Qe = ee[fe];
        if (Qe.has() || ee.deletedIndexes.length > 0) {
          const Qe = ee.items.slice().reverse();
          return this.clear(), this.push(...Qe), this
        }
        return Qe.operation(Me.REVERSE), ee.items.reverse(), ee.tmpItems.reverse(), ee.$reindexChildren(0), this
      }
      shift() {
        const ee = this[Pe],
          Qe = ee.items;
        if (0 === Qe.length) return;
        const je = ee[fe],
          le = ee.deletedIndexes;
        let ae = 0;
        for (; !0 === le[ae];) ae++;
        const Re = ee.$isUnsentAdd(ae);
        return je.delete(ae, Me.DELETE), Re ? ee.$cancelAdd(ae) : le[ae] = !0, Qe.shift()
      }
      slice(ee, Qe) {
        const je = new jl;
        return je.push(...this.items.slice(ee, Qe)), je
      }
      sort() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : el;
        const Qe = this[Pe];
        Qe.isMovingItems = !0;
        const je = Qe[fe];
        return Qe.items.sort(ee).forEach(((ee, Qe) => je.change(Qe, Me.REPLACE))), Qe.tmpItems.sort(ee), Qe.$reindexChildren(0), Qe.isMovingItems = !1, this
      }
      splice(ee, Qe) {
        const je = this[Pe],
          le = je[fe],
          ae = je.items,
          Re = je.tmpItems,
          ne = je.deletedIndexes,
          Ye = ae.length,
          re = Re.length;
        for (var oe = arguments.length, Ke = new Array(oe > 2 ? oe - 2 : 0), ie = 2; ie < oe; ie++) Ke[ie - 2] = arguments[ie];
        const Ae = Ke.length,
          we = [];
        for (let Me = 0; Me < re; Me++) !0 !== ne[Me] && we.push(Me);
        let Ne;
        if (Ye > ee) {
          void 0 === Qe && (Qe = Ye - ee);
          for (let ae = ee; ae < ee + Qe; ae++) {
            const ee = we[ae],
              Qe = je.$isUnsentAdd(ee);
            le.delete(ee, Me.DELETE), Qe ? (Ne ??= []).push(ee) : ne[ee] = !0
          }
        } else Qe = 0;
        if (Ae > 0) {
          const ae = we[ee] ?? Ye,
            re = Math.min(Ae, Qe);
          for (let ee = 0; ee < re; ee++) {
            const Qe = ae + ee;
            let je;
            const Ye = void 0 !== Ne ? Ne.indexOf(Qe) : -1; - 1 !== Ye ? (Ne.splice(Ye, 1), je = Me.ADD) : je = ne[Qe] ? Me.DELETE_AND_ADD : Me.ADD, le.indexedOperation(Qe, je), Re[Qe] = Ke[ee], ne[Qe] = !1, Ke[ee][fe]?.setParent(this, le.root, Qe)
          }
          const oe = Ae - re;
          if (oe > 0) {
            const ee = ae + re;
            le.insertAt(ee, oe);
            for (let Qe = 0; Qe < oe; Qe++) Ke[re + Qe][fe]?.setParent(this, le.root, ee + Qe);
            ne.length > 0 && ne.splice(ee, 0, ...new Array(oe).fill(!1)), Re.splice(ee, 0, ...Ke.slice(re)), je.$reindexChildren(ee + oe)
          }
        }
        if (void 0 !== Ne && Ne.length > 0) {
          for (let ee = Ne.length - 1; ee >= 0; ee--) je.$cancelAdd(Ne[ee], !1);
          je.$reindexChildren(Ne[0])
        }
        return le.root?.enqueueChangeTree(le), ae.splice(ee, Qe, ...Ke)
      }
      unshift() {
        const ee = this[Pe],
          Qe = ee[fe];
        Qe.unshift(arguments.length);
        for (let le = 0; le < arguments.length; le++)(le < 0 || arguments.length <= le ? void 0 : arguments[le])?.[fe]?.setParent(this, Qe.root, le);
        const je = ee.deletedIndexes;
        return je.length > 0 && je.unshift(...new Array(arguments.length).fill(!1)), ee.tmpItems.unshift(...arguments), ee.$reindexChildren(arguments.length), ee.items.unshift(...arguments)
      }
      indexOf(ee, Qe) {
        return this.items.indexOf(ee, Qe)
      }
      lastIndexOf(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ee, Qe)
      }
      every(ee, Qe) {
        return this.items.every(ee, Qe)
      }
      some(ee, Qe) {
        return this.items.some(ee, Qe)
      }
      forEach(ee, Qe) {
        return this.items.forEach(ee, Qe)
      }
      map(ee, Qe) {
        return this.items.map(ee, Qe)
      }
      filter(ee, Qe) {
        return this.items.filter(ee, Qe)
      }
      reduce(ee, Qe) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ee, Qe) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ee, Qe) {
        return this.items.find(ee, Qe)
      }
      findIndex(ee, Qe) {
        return this.items.findIndex(ee, Qe)
      }
      fill(ee, Qe, je) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ee, Qe, je) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return jl
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(ee, Qe) {
        return this.items.includes(ee, Qe)
      }
      flatMap(ee, Qe) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ee) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ee, Qe) {
        const je = this.items.slice();
        return ee < 0 && (ee += this.length), je[ee] = Qe, new jl(...je)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ee) {
        return this.items.slice().sort(ee)
      }
      toSpliced(ee, Qe) {
        for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
        const ae = this.items.slice();
        return ae.splice.apply(ae, arguments), ae
      }
      shuffle() {
        return this.move((ee => {
          let Qe = this.items.length;
          for (; 0 != Qe;) {
            let ee = Math.floor(Math.random() * Qe);
            Qe--, [this[Qe], this[ee]] = [this[ee], this[Qe]]
          }
        }))
      }
      move(ee) {
        return this.isMovingItems = !0, ee(this), this.isMovingItems = !1, this
      } [ie](ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this[Pe] ?? this;
        return Qe || je.deletedIndexes[ee] ? je.items[ee] : je.tmpItems[ee] || je.items[ee]
      } [Ae](ee) {
        const Qe = this[Pe] ?? this;
        Qe.items[ee] = void 0, Qe._needsCompaction = !0
      } [me]() {
        const ee = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ee), this.deletedIndexes.length = 0)
      } [ce]() {
        const ee = this[Pe] ?? this;
        ee._needsCompaction && (ee._needsCompaction = !1, ee.items = ee.items.filter((ee => void 0 !== ee)))
      } [we](ee, Qe, je) {
        const le = this[Pe] ?? this,
          Me = le.items;
        let ae = !1;
        for (let Re = 0; Re < Me.length; Re++) {
          const ne = Me[Re];
          ee.has(Re) ? je(ne) : (ae = !0, Qe(ne, Re), le[Ae](Re))
        }
        ae && le[ce]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ee => "function" === typeof ee.toJSON ? ee.toJSON() : ee))
      }
      clone(ee) {
        let Qe;
        return ee ? (Qe = new jl, Qe.push(...this.items)) : Qe = new jl(...this.map((ee => ee[fe] ? ee.clone() : ee))), Qe
      }
    }
    SQ("array", {
      constructor: jl
    });
    class ll {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ee) {
        const Qe = this.indexByKey[ee];
        return void 0 === Qe ? void 0 : Qe
      }
      assign(ee) {
        const Qe = this.nextIndex++;
        return this.indexByKey[ee] = Qe, this.keyByIndex.set(Qe, ee), Qe
      }
      snapshot(ee, Qe) {
        (this.snapshots ??= new Map).set(ee, Qe)
      }
      forgetSnapshot(ee) {
        this.snapshots?.delete(ee)
      }
      snapshotAt(ee) {
        return this.snapshots?.get(ee)
      }
      setIndex(ee, Qe) {
        this.keyByIndex.set(ee, Qe), this.indexByKey[Qe] = ee
      }
      keyOf(ee) {
        return this.keyByIndex.get(ee)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ee] of this.snapshots) {
            const Qe = this.keyByIndex.get(ee);
            void 0 !== Qe && (delete this.indexByKey[Qe], this.keyByIndex.delete(ee))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Ml {
      [fe];
      [ne];
      childType;
      [Ne];
      $items = new Map;
      journal = new ll;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= FQ()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= FQ()).priority = ee
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[re] = Jj;
      static[oe] = Vj;
      static COLLECTION_KIND = bj;
      static[Ke](ee, Qe, je) {
        if (!je || "string" === typeof ee[Ne]) return !0;
        const le = ee[ie](Qe) ?? ee.journal.snapshotAt(Qe);
        return je.isChangeTreeVisible(le[fe])
      }
      static is(ee) {
        return void 0 !== ee.map
      }
      constructor(ee) {
        if (Object.defineProperty(this, fe, {
            value: new zj(this),
            enumerable: !1,
            writable: !0
          }), this[Ne] = void 0, ee)
          if (ee instanceof Map || ee instanceof Ml) ee.forEach(((ee, Qe) => this.set(Qe, ee)));
          else
            for (const Qe in ee) this.set(Qe, ee[Qe])
      }
      static initializeForDecoder() {
        const ee = Object.create(Ml.prototype);
        return ee.$items = new Map, ee.journal = new ll, ee[Ne] = void 0, Tj(ee), ee
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Ml
      }
      set(ee, Qe) {
        if (void 0 === Qe || null === Qe) throw new Error(`MapSchema#set('${ee}', ${Qe}): trying to set ${Qe} value on '${ee}'.`);
        "object" === typeof Qe && this[Ne] && Dj(Qe, this[Ne], this, ee), ee = ee.toString();
        const je = this[fe],
          le = void 0 !== Qe[fe],
          ae = this.journal;
        let Re, ne = ae.indexOf(ee);
        if (void 0 !== ne) {
          Re = Me.REPLACE;
          const je = this.$items.get(ee);
          if (je === Qe) return;
          le && (Re = Me.DELETE_AND_ADD, void 0 !== je && je[fe].root?.remove(je[fe])), void 0 !== ae.snapshotAt(ne) && ae.forgetSnapshot(ne)
        } else ne = ae.assign(ee), Re = Me.ADD;
        return this.$items.set(ee, Qe), Re === Me.ADD && je.isStreamCollection ? void 0 !== je.root && tQ(this, je.root, ne) : je.change(ne, Re), le && Qe[fe].setParent(this, je.root, ne), this
      }
      get(ee) {
        return this.$items.get(ee)
      }
      getOrInsert(ee, Qe) {
        return this.$items.has(ee) ? this.$items.get(ee) : (this.set(ee, Qe), Qe)
      }
      getOrInsertComputed(ee, Qe) {
        if (this.$items.has(ee)) return this.$items.get(ee);
        const je = Qe(ee);
        return this.set(ee, je), je
      }
      delete(ee) {
        if (!this.$items.has(ee)) return !1;
        const Qe = this.journal.indexOf(ee),
          je = this.$items.get(ee),
          le = this[fe];
        if (le.isStreamCollection) {
          const Me = le.root;
          let ae = !1;
          return void 0 !== Me && (ae = BQ(this, Me, this[ne], Qe)), void 0 !== je?.[fe] && Me?.remove(je[fe]), this.$items.delete(ee), ae || this.journal.snapshot(Qe, je), !0
        }
        return this.journal.snapshot(Qe, je), le.delete(Qe), this.$items.delete(ee)
      }
      clear() {
        const ee = this[fe];
        ee.discard(), ee.forEachChild(((Qe, je) => {
          ee.root?.remove(Qe)
        })), this.journal.reset(), this.$items.clear(), ee.operation(Me.CLEAR)
      } [pe]() {
        const ee = this[fe];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[pe]?.())), this.$items.clear(), this.journal.reset(), ee.recycle(), this[ne] = void 0
      }
      has(ee) {
        return this.$items.has(ee)
      }
      forEach(ee) {
        this.$items.forEach(ee)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[fe].pause()
      }
      resumeTracking() {
        this[fe].resume()
      }
      untracked(ee) {
        return this[fe].untracked(ee)
      }
      get isTrackingPaused() {
        return this[fe].paused
      }
      setIndex(ee, Qe) {
        this.journal.setIndex(ee, Qe)
      }
      getIndex(ee) {
        return this.journal.keyOf(ee)
      } [ie](ee) {
        const Qe = this.journal.keyOf(ee);
        return void 0 !== Qe ? this.$items.get(Qe) : void 0
      } [Ae](ee) {
        const Qe = this.journal.keyOf(ee);
        void 0 !== Qe && (this.$items.delete(Qe), this.journal.keyByIndex.delete(ee))
      } [we](ee, Qe, je) {
        let le = null;
        if (this.$items.forEach(((Me, ae) => {
            ee.has(ae) ? je(Me) : ((le ??= new Set).add(ae), Qe(Me, ae))
          })), null !== le) {
          le.forEach((ee => {
            this.$items.delete(ee), delete this.journal.indexByKey[ee]
          }));
          const ee = [];
          this.journal.keyByIndex.forEach(((Qe, je) => {
            le.has(Qe) && ee.push(je)
          }));
          for (let Qe = 0; Qe < ee.length; Qe++) this.journal.keyByIndex.delete(ee[Qe])
        }
      } [me]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ee) {
        UQ(this, ee)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ee => {
          let [Qe, je] = ee;
          return [Qe, "function" === typeof je.toJSON ? je.toJSON() : je]
        })))
      }
      clone(ee) {
        let Qe;
        return ee ? Qe = Object.assign(new Ml, this) : (Qe = new Ml, this.forEach(((ee, je) => {
          ee[fe] ? Qe.set(je, ee.clone()) : Qe.set(je, ee)
        }))), Qe
      }
    }
    SQ("map", {
      constructor: Ml
    });
    class al {
      [fe];
      [ne];
      [Ne];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= FQ()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= FQ()).priority = ee
      }
      static[re] = Wj;
      static[oe] = Vj;
      static COLLECTION_KIND = Oj;
      static[Ke](ee, Qe, je) {
        return !je || "string" === typeof ee[Ne] || je.isChangeTreeVisible((ee[ie](Qe) ?? ee.deletedItems[Qe])[fe])
      }
      static is(ee) {
        return void 0 !== ee.collection
      }
      constructor(ee) {
        Object.defineProperty(this, fe, {
          value: new zj(this),
          enumerable: !1,
          writable: !0
        }), this[Ne] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(al.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[Ne] = void 0, Tj(ee), ee
      }
      add(ee) {
        const Qe = this.$refId++,
          je = this[fe];
        return this.$items.set(Qe, ee), je.isStreamCollection ? void 0 !== je.root && tQ(this, je.root, Qe) : je.change(Qe), void 0 !== ee[fe] && ee[fe].setParent(this, je.root, Qe), Qe
      }
      at(ee) {
        const Qe = Array.from(this.$items.keys())[ee];
        return this.$items.get(Qe)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Qe = this.$items.entries();
        let je, le;
        for (;
          (le = Qe.next()) && !le.done;)
          if (ee === le.value[1]) {
            je = le.value[0];
            break
          } if (void 0 === je) return !1;
        const Me = this[fe];
        if (Me.isStreamCollection) {
          const ee = Me.root,
            Qe = this.$items.get(je);
          return void 0 !== ee && BQ(this, ee, this[ne], je), void 0 !== Qe?.[fe] && ee?.remove(Qe[fe]), this.deletedItems[je] = Qe, this.$items.delete(je)
        }
        return this.deletedItems[je] = Me.delete(je), this.$items.delete(je)
      }
      clear() {
        const ee = this[fe];
        ee.discard(), ee.forEachChild(((Qe, je) => {
          ee.root?.remove(Qe)
        })), this.$items.clear(), ee.operation(Me.CLEAR)
      } [pe]() {
        const ee = this[fe];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[pe]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[ne] = void 0
      }
      has(ee) {
        return Array.from(this.$items.values()).some((Qe => Qe === ee))
      }
      forEach(ee) {
        this.$items.forEach(((Qe, je, le) => ee(Qe, je, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[fe].pause()
      }
      resumeTracking() {
        this[fe].resume()
      }
      untracked(ee) {
        return this[fe].untracked(ee)
      }
      get isTrackingPaused() {
        return this[fe].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Qe) {}
      getIndex(ee) {
        return ee
      } [ie](ee) {
        return this.$items.get(ee)
      } [Ae](ee) {
        this.$items.delete(ee)
      } [we](ee, Qe, je) {
        let le = null;
        if (this.$items.forEach(((Me, ae) => {
            ee.has(ae) ? je(Me) : ((le ??= []).push(ae), Qe(Me, ae))
          })), null !== le)
          for (let Me = 0; Me < le.length; Me++) this[Ae](le[Me])
      } [me]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        UQ(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Qe, je) => {
          ee.push("function" === typeof Qe.toJSON ? Qe.toJSON() : Qe)
        })), ee
      }
      clone(ee) {
        let Qe;
        return ee ? Qe = Object.assign(new al, this) : (Qe = new al, this.forEach((ee => {
          ee[fe] ? Qe.add(ee.clone()) : Qe.add(ee)
        }))), Qe
      }
    }
    SQ("collection", {
      constructor: al
    });
    class Rl {
      [fe];
      [ne];
      [Ne];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= FQ()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= FQ()).priority = ee
      }
      static[re] = Wj;
      static[oe] = Vj;
      static COLLECTION_KIND = kj;
      static[Ke](ee, Qe, je) {
        return !je || "string" === typeof ee[Ne] || je.isVisible((ee[ie](Qe) ?? ee.deletedItems[Qe])[fe])
      }
      static is(ee) {
        return void 0 !== ee.set
      }
      constructor(ee) {
        Object.defineProperty(this, fe, {
          value: new zj(this),
          enumerable: !1,
          writable: !0
        }), this[Ne] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(Rl.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[Ne] = void 0, Tj(ee), ee
      }
      add(ee) {
        if (this.has(ee)) return !1;
        const Qe = this.$refId++,
          je = this[fe];
        return this.$items.set(Qe, ee), je.isStreamCollection ? void 0 !== je.root && tQ(this, je.root, Qe) : je.change(Qe, Me.ADD), void 0 !== ee[fe] && ee[fe].setParent(this, je.root, Qe), Qe
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Qe = this.$items.entries();
        let je, le;
        for (;
          (le = Qe.next()) && !le.done;)
          if (ee === le.value[1]) {
            je = le.value[0];
            break
          } if (void 0 === je) return !1;
        const Me = this[fe];
        if (Me.isStreamCollection) {
          const ee = Me.root,
            Qe = this.$items.get(je);
          return void 0 !== ee && BQ(this, ee, this[ne], je), void 0 !== Qe?.[fe] && ee?.remove(Qe[fe]), this.deletedItems[je] = Qe, this.$items.delete(je)
        }
        return this.deletedItems[je] = Me.delete(je), this.$items.delete(je)
      }
      clear() {
        const ee = this[fe];
        ee.discard(), this.$items.clear(), ee.operation(Me.CLEAR)
      } [pe]() {
        const ee = this[fe];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[pe]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[ne] = void 0
      }
      has(ee) {
        const Qe = this.$items.values();
        let je, le = !1;
        for (;
          (je = Qe.next()) && !je.done;)
          if (ee === je.value) {
            le = !0;
            break
          } return le
      }
      forEach(ee) {
        this.$items.forEach(((Qe, je, le) => ee(Qe, je, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[fe].pause()
      }
      resumeTracking() {
        this[fe].resume()
      }
      untracked(ee) {
        return this[fe].untracked(ee)
      }
      get isTrackingPaused() {
        return this[fe].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Qe) {}
      getIndex(ee) {
        return ee
      } [ie](ee) {
        return this.$items.get(ee)
      } [Ae](ee) {
        this.$items.delete(ee)
      } [we](ee, Qe, je) {
        let le = null;
        if (this.$items.forEach(((Me, ae) => {
            ee.has(ae) ? je(Me) : ((le ??= []).push(ae), Qe(Me, ae))
          })), null !== le)
          for (let Me = 0; Me < le.length; Me++) this[Ae](le[Me])
      } [me]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        UQ(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Qe, je) => {
          ee.push("function" === typeof Qe.toJSON ? Qe.toJSON() : Qe)
        })), ee
      }
      clone(ee) {
        let Qe;
        return ee ? Qe = Object.assign(new Rl, this) : (Qe = new Rl, this.forEach((ee => {
          ee[fe] ? Qe.add(ee.clone()) : Qe.add(ee)
        }))), Qe
      }
    }
    SQ("set", {
      constructor: Rl
    });
    class nl {
      [fe];
      [ne];
      [Ne];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= FQ()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= FQ()).priority = ee
      }
      static $isStream = !0;
      static[re] = Wj;
      static[oe] = Vj;
      static COLLECTION_KIND = Xj;
      static[Ke](ee, Qe, je) {
        if (!je) return !0;
        const le = ee[ie](Qe);
        return void 0 !== le && je.isVisible(le[fe])
      }
      static is(ee) {
        return ee && void 0 !== ee.stream
      }
      constructor() {
        Object.defineProperty(this, fe, {
          value: new zj(this),
          enumerable: !1,
          writable: !0
        }), this[Ne] = void 0
      }
      static initializeForDecoder() {
        const ee = Object.create(nl.prototype);
        return ee.$items = new Map, ee.$nextPosition = 0, ee._itemIndex = new Map, ee[Ne] = void 0, Tj(ee), ee
      }
      add(ee) {
        if (this._itemIndex.has(ee)) return -1;
        const Qe = this.$nextPosition++;
        this.$items.set(Qe, ee), this._itemIndex.set(ee, Qe);
        const je = this[fe].root;
        return void 0 !== ee[fe] && ee[fe].setParent(this, je, Qe), void 0 !== je && tQ(this, je, Qe), Qe
      }
      remove(ee) {
        const Qe = this._itemIndex.get(ee);
        if (void 0 === Qe) return !1;
        this._itemIndex.delete(ee), this.$items.delete(Qe);
        const je = this[fe].root;
        return void 0 !== je && (BQ(this, je, this[ne], Qe), void 0 !== ee[fe] && je.remove(ee[fe])), !0
      }
      has(ee) {
        return this._itemIndex.has(ee)
      }
      clear() {
        const ee = this[fe].root;
        if (void 0 !== ee) {
          ! function(ee, Qe, je) {
            const le = ee._stream;
            if (void 0 !== le) {
              le.broadcastPending.clear();
              for (const ee of le.sentBroadcast) le.broadcastDeletes.add(ee);
              le.sentBroadcast.clear(), Qe.forEachActiveView((ee => {
                le.pendingByView.get(ee.id)?.clear();
                const Qe = le.sentByView.get(ee.id);
                if (void 0 !== Qe && Qe.size > 0) {
                  let le = ee.changes.get(je);
                  void 0 === le && (le = new Map, ee.changes.set(je, le));
                  for (const ee of Qe) le.set(ee, Me.DELETE);
                  Qe.clear()
                }
              }))
            }
          }(this, ee, this[ne]);
          for (const Qe of this.$items.values()) void 0 !== Qe[fe] && ee.remove(Qe[fe])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ee) {
        for (const [Qe, je] of this.$items) ee(je, Qe, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(ee, Qe) {}
      getIndex(ee) {
        return ee
      } [ie](ee) {
        return this.$items.get(ee)
      } [Ae](ee) {
        const Qe = this.$items.get(ee);
        void 0 !== Qe && (this._itemIndex.delete(Qe), this.$items.delete(ee))
      } [we]() {} [me]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach((Qe => {
          ee.push("function" === typeof Qe?.toJSON ? Qe.toJSON() : Qe)
        })), ee
      }
      clone(ee) {
        if (ee) {
          return Object.assign(new nl, this)
        }
        const Qe = new nl;
        return Qe.maxPerTick = this.maxPerTick, this.forEach((ee => {
          Qe.add("function" === typeof ee?.clone ? ee.clone() : ee)
        })), Qe
      }
      _dropView(ee) {
        UQ(this, ee)
      }
      _unregister() {}
    }
    SQ("stream", {
      constructor: nl
    });
    class Yl {
      [Se] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(ee) {
        this._type = ee
      }
      default (ee) {
        return this._default = ee, this._hasDefault = !0, this
      }
      view(ee) {
        return this._view = ee ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const ee = this._type;
        if (ee && "object" === typeof ee && void 0 !== ee.array) throw new Error(GQ);
        return this._stream = !0, this
      }
      priority(ee) {
        return this._streamPriority = ee, this
      }
      deprecated() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ee, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function rl(ee) {
      return null != ee && !0 === ee[Se]
    }

    function ol(ee) {
      return () => new Yl(ee)
    }

    function Kl(ee) {
      if (rl(ee)) {
        const Qe = ee._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Qe?`use the type name instead: t.array("${Qe}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ee
    }

    function il(ee) {
      return new Yl({
        quantized: JQ(ee)
      })
    }
    const Al = Object.freeze({
        string: ol("string"),
        number: ol("number"),
        boolean: ol("boolean"),
        int8: ol("int8"),
        uint8: ol("uint8"),
        int16: ol("int16"),
        uint16: ol("uint16"),
        int32: ol("int32"),
        uint32: ol("uint32"),
        int64: ol("int64"),
        uint64: ol("uint64"),
        float32: ol("float32"),
        float64: ol("float64"),
        bigint64: ol("bigint64"),
        biguint64: ol("biguint64"),
        ref: ee => new Yl(ee),
        array: ee => new Yl({
          array: Kl(ee)
        }),
        map: ee => new Yl({
          map: Kl(ee)
        }),
        set: ee => new Yl({
          set: Kl(ee)
        }),
        collection: ee => new Yl({
          collection: Kl(ee)
        }),
        stream: ee => {
          const Qe = new Yl({
            stream: Kl(ee)
          });
          return Qe._stream = !0, Qe
        },
        quantized: il,
        angle: ee => il({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ee?.bits ?? 16
        })
      }),
      wl = -1;

    function fl(ee) {
      return HQ.register(ee), ee
    }

    function Nl() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wl;
      return function(Qe, je) {
        const le = xQ.initialize(Qe.constructor);
        xQ.setTag(le, je, ee)
      }
    }

    function Pl(ee, Qe) {
      const je = xQ.initialize(ee.constructor);
      xQ.setUnreliable(je, Qe)
    }

    function ml(ee, Qe) {
      const je = xQ.initialize(ee.constructor);
      xQ.setPatchOnly(je, Qe)
    }

    function pl(ee, Qe) {
      const je = xQ.initialize(ee.constructor);
      xQ.setFullStateOnly(je, Qe)
    }

    function cl(ee, Qe) {
      return function(je, le) {
        const Me = je.constructor;
        if (!ee) throw new Error(`${Me.name}: @type() reference provided for "${le}" is undefined. Make sure you don't have any circular dependencies.`);
        ee = bQ(ee, `${Me.name}.${le}`), HQ.register(Me);
        const ae = Object.getPrototypeOf(Me)[Symbol.metadata],
          Re = xQ.initialize(Me);
        let ne = Re[le];
        if (void 0 !== Re[ne]) {
          if (Re[ne].deprecated) return;
          if (void 0 !== Re[ne].type) {
            const ee = new Error(`@colyseus/schema: Duplicate '${le}' definition on '${Me.name}'.\nCheck @type() annotation`);
            throw new Error(`${ee.message} ${ee.stack.split("\n")[4].trim()}`)
          }
        } else ne = Re[ge] ?? (ae && ae[ge]) ?? -1, ne++;
        if (Qe && Qe.manual) xQ.addField(Re, ne, le, ee, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Qe,
            childType: je
          } = sQ(ee);
          xQ.addField(Re, ne, le, ee, Sl(le, ne, je, Qe))
        }
        Re[he][le] && Object.defineProperty(je, le, Re[he][le]), ("string" === typeof ee || WQ(ee)) && (Re[Fe] || Object.defineProperty(Re, Fe, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Re[Fe][ne] = "string" === typeof ee ? QQ[ee] : IQ(ee.quantized))
      }
    }
    const vl = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function Sl(ee, Qe, je, le) {
      let ae;
      return ae = le ? function(ee, Qe, je, le) {
        const ae = le.constructor === jl,
          Re = le.constructor === Ml;
        return function(ee) {
          const le = this[ve],
            ne = le[Qe];
          if (ee !== ne) {
            if (void 0 !== ee && null !== ee) {
              if (!ae || ee instanceof jl)
                if (!Re || ee instanceof Ml) ee[Ne] = je;
                else {
                  const Qe = new Ml;
                  if (Qe[Ne] = je, ee instanceof Map) ee.forEach(((ee, je) => Qe.set(je, ee)));
                  else
                    for (const je in ee) Qe.set(je, ee[je]);
                  ee = Qe
                }
              else {
                const Qe = new jl;
                Qe[Ne] = je, Qe.push(...ee), ee = Qe
              }
              const le = this[fe],
                re = this.constructor;
              void 0 !== ne && null !== ne && ne[fe] ? (le.root?.remove(ne[fe]), re[Ye](le, Qe, Me.DELETE_AND_ADD)) : re[Ye](le, Qe, Me.ADD), ee[fe]?.setParent(this, le.root, Qe)
            } else void 0 !== ne && null !== ne && this[fe].delete(Qe);
            le[Qe] = ee
          }
        }
      }(0, Qe, je, le) : "string" === typeof je ? function(ee, Qe, je) {
        const le = vl[je],
          ae = "string" === je,
          Re = "boolean" === je;
        return function(je) {
          const ne = this[ve],
            re = ne[Qe];
          if (je !== re) {
            if (void 0 !== je && null !== je) {
              if (!Re && void 0 !== le && typeof je !== le && (!ae || null !== je)) {
                const Qe = je && je.constructor ? ` (${je.constructor.name})` : "";
                throw new Zj(`a '${le}' was expected, but '${JSON.stringify(je)}'${Qe} was provided in ${this.constructor.name}#${ee}`)
              }
              this.constructor[Ye](this[fe], Qe, Me.ADD)
            } else void 0 !== re && null !== re && this[fe].delete(Qe);
            ne[Qe] = je
          }
        }
      }(ee, Qe, je) : WQ(je) ? function(ee, Qe, je) {
        return function(le) {
          const ae = this[ve],
            Re = ae[Qe];
          if (void 0 !== le && null !== le) {
            if ("number" !== typeof le) throw new Zj(`a 'number' was expected, but '${JSON.stringify(le)}' was provided in ${this.constructor.name}#${ee}`);
            if ((le = yQ(je, CQ(je, le))) === Re) return;
            this.constructor[Ye](this[fe], Qe, Me.ADD)
          } else {
            if (le === Re) return;
            void 0 !== Re && null !== Re && this[fe].delete(Qe)
          }
          ae[Qe] = le
        }
      }(ee, Qe, je.quantized) : function(ee, Qe, je) {
        return function(le) {
          const ae = this[ve],
            Re = ae[Qe];
          if (le !== Re) {
            if (void 0 !== le && null !== le) {
              Dj(le, je, this, ee);
              const ae = this[fe],
                ne = this.constructor;
              void 0 !== Re && null !== Re && Re[fe] ? (ae.root?.remove(Re[fe]), ne[Ye](ae, Qe, Me.DELETE_AND_ADD)) : ne[Ye](ae, Qe, Me.ADD), le[fe]?.setParent(this, ae.root, Qe)
            } else void 0 !== Re && null !== Re && this[fe].delete(Qe);
            ae[Qe] = le
          }
        }
      }(ee, Qe, je), {
        get: function() {
          return this[ve][Qe]
        },
        set: ae,
        enumerable: !0,
        configurable: !0
      }
    }

    function hl() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Qe, je) {
        const le = xQ.initialize(Qe.constructor);
        xQ.setDeprecated(le, je), ee && (le[he] ??= {}, le[he][je] = {
          get: function() {
            throw new Error(`${je} is deprecated.`)
          },
          set: function(ee) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Qe, je, le[he][je]))
      }
    }
    let Gl = !1;

    function Fl(ee, Qe, je) {
      Gl || (Gl = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let le in Qe) cl(Qe[le], je)(ee.prototype, le);
      return ee
    }

    function gl(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bl;
      if (null == ee || "object" !== typeof ee) throw new Error(`schema(): first argument must be a fields object (got ${typeof ee}).`);
      const le = {},
        Me = {},
        ae = {},
        Re = {},
        ne = (ee, Qe) => {
          if (Qe.hasDefault)((ee, Qe) => {
            "function" === typeof Qe ? Re[ee] = Qe : Qe && "function" === typeof Qe.clone ? Re[ee] = () => Qe.clone() : ae[ee] = Qe
          })(ee, Qe.default);
          else if (!Qe.optional) {
            const je = function(ee) {
              if (ee && "object" === typeof ee) {
                if (void 0 !== ee.array) return () => new jl;
                if (void 0 !== ee.map) return () => new Ml;
                if (void 0 !== ee.set) return () => new Rl;
                if (void 0 !== ee.collection) return () => new al;
                if (void 0 !== ee.stream) return () => new nl
              } else if ("function" === typeof ee && Bl.is(ee) && (!ee.prototype.initialize || 0 === ee.prototype.initialize.length)) return () => new ee
            }(Qe.type);
            je && (Re[ee] = je)
          }
        },
        Ye = {},
        re = [],
        oe = [],
        Ke = {},
        ie = [],
        Ae = [],
        we = {},
        fe = [];
      for (const ve in ee) {
        const je = ee[ve],
          ae = `schema(${Qe?`'${Qe}'`:""}): field '${ve}'`;
        if (rl(je)) {
          const ee = je.toDefinition();
          if (ee.noSync) {
            if (void 0 !== ee.view || ee.unreliable || ee.patchOnly || ee.fullStateOnly || ee.stream) throw new Error(`${ae} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            ne(ve, ee);
            continue
          }
          if (ee.patchOnly && ee.fullStateOnly) throw new Error(`${ae} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Qe = bQ(ee.type, ae);
          if ("function" === typeof Qe && !Bl.is(Qe)) throw new Error(`${ae} is a synced ref to non-Schema class '${Qe.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          le[ve] = Qe, void 0 !== ee.view && (Ye[ve] = ee.view), ee.unreliable && re.push(ve), ee.patchOnly && oe.push(ve), ee.deprecated && (Ke[ve] = ee.deprecatedThrows), ee.fullStateOnly && ie.push(ve), ee.stream && Ae.push(ve), void 0 !== ee.streamPriority && (we[ve] = ee.streamPriority), ee.optional && fe.push(ve), ne(ve, ee)
        } else {
          if ("function" !== typeof je) throw new Error(`${ae} must be a t.* builder, Schema subclass, or method (got ${typeof je}).`);
          Bl.is(je) ? (le[ve] = je, je.prototype.initialize && 0 !== je.prototype.initialize.length || (Re[ve] = () => new je)) : Me[ve] = je
        }
      }
      const Ne = ee => {
          for (const Qe in ae) ee[Qe] = ae[Qe];
          for (const Qe in Re) ee[Qe] = Re[Qe]()
        },
        Pe = () => {
          const ee = {};
          return Ne(ee), ee
        },
        me = "function" === typeof Me.initialize,
        pe = Me.initialize ?? je._initialize,
        ce = class extends je {
          constructor() {
            for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
            const Me = Qe[0];
            void 0 === Me ? (super(), Ne(this)) : super(Object.assign(Pe(), me ? (ee => {
              const Qe = Object.keys(le),
                je = {};
              for (const le in ee) Qe.includes(le) || (je[le] = ee[le]);
              return je
            })(Me) : Me)), pe && new.target === ce && pe.apply(this, Qe)
          }
        };
      Qe && Object.defineProperty(ce, "name", {
        value: Qe
      }), xQ.setFields(ce, le), ce._getDefaultValues = Pe, ce._initialize = pe, Object.assign(ce.prototype, Me);
      for (const ve in Ye) Nl(Ye[ve])(ce.prototype, ve);
      for (const ve of re) Pl(ce.prototype, ve);
      for (const ve of oe) ml(ce.prototype, ve);
      for (const ve in Ke) hl(Ke[ve])(ce.prototype, ve);
      if (ie.length > 0 || Ae.length > 0) {
        const ee = ce[Symbol.metadata];
        for (const Qe of ie) xQ.setFullStateOnly(ee, Qe);
        for (const Qe of Ae) xQ.setStream(ee, Qe);
        for (const Qe in we) xQ.setStreamPriority(ee, Qe, we[Qe])
      }
      if (fe.length > 0) {
        const ee = ce[Symbol.metadata];
        for (const Qe of fe) ee[ee[Qe]].optional = !0
      }
      return ce.extend = (ee, Qe) => gl(ee, Qe, ce), ce
    }

    function tl(ee) {
      const Qe = ee[fe].root,
        je = {
          ops: {},
          refs: []
        };
      let le = Qe.changes.next;
      for (; le;) {
        const ee = le.changeTree;
        void 0 !== ee ? (je.refs.push(`refId#${ee.ref[ne]}`), ee.forEach(((ee, Qe) => {
          if (ee < 0 || !Qe) return;
          const le = Me[Qe];
          je.ops[le] || (je.ops[le] = 0), je.ops[le]++
        })), le = le.next) : le = le.next
      }
      return je
    }
    class Bl {
      static[re] = qj;
      static[oe] = Ej;
      [ne];
      [ve];
      static initialize(ee) {
        Object.defineProperty(ee, fe, {
          value: new zj(ee),
          enumerable: !1,
          writable: !0
        }), ee[ve] = []
      }
      static initializeForDecoder() {
        const ee = Object.create(this.prototype);
        return Tj(ee), ee[ve] = [], ee
      }
      static reset(ee) {
        const Qe = ee?.[fe];
        if (void 0 === Qe || "function" !== typeof Qe.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Qe.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ee.constructor.name}) with multiple parents.`);
        ee[pe]()
      } [pe]() {
        const ee = this.constructor[Symbol.metadata],
          Qe = ee?.[te] ?? [],
          je = this[ve];
        for (let le = 0; le < Qe.length; le++) {
          const ee = je[Qe[le]];
          ee?.[pe]?.()
        }
        this[fe].recycle(), this[ne] = void 0
      }
      static is(ee) {
        const Qe = ee[Symbol.metadata];
        return "object" === typeof Qe && null !== Qe
      }
      static isSchema(ee) {
        return "function" === typeof ee?.assign
      }
      static[Ye](ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.ADD;
        ee.change(Qe, je)
      }
      static[Ke](ee, Qe, je) {
        const le = ee.constructor[Symbol.metadata],
          Me = le[Qe]?.tag;
        return void 0 === je ? void 0 === Me : void 0 === Me || (Me === wl ? je.isChangeTreeVisible(ee[fe]) : je.hasTagOnTree(ee[fe], Me))
      }
      constructor(ee) {
        Bl.initialize(this), ee && Bl.assignProps(this, ee)
      }
      assign(ee) {
        return Bl.assignProps(this, ee), this
      }
      static assignProps(ee, Qe) {
        const je = ee.constructor[Symbol.metadata];
        if (je && void 0 !== je[ge])
          for (let Me = 0; Me <= je[ge]; Me++) {
            const le = je[Me];
            if (!le) continue;
            const ae = Qe[le.name];
            void 0 !== ae && (ee[le.name] = ae)
          }
        const le = Object.keys(Qe);
        for (let Me = 0; Me < le.length; Me++) {
          const ae = le[Me];
          je && void 0 !== je[ae] || (ee[ae] = Qe[ae])
        }
      }
      restore(ee) {
        const Qe = this.constructor[Symbol.metadata];
        for (const je in Qe) {
          const le = Qe[je],
            Me = le.name,
            ae = le.type,
            Re = ee[Me];
          if (void 0 !== Re && null !== Re)
            if ("string" === typeof ae) this[Me] = Re;
            else if (Bl.is(ae)) {
            const ee = new ae;
            ee.restore(Re), this[Me] = ee
          } else if ("object" === typeof ae) {
            const ee = Object.keys(ae)[0],
              Qe = ae[ee];
            if ("map" === ee) {
              const ee = this[Me];
              for (const je in Re)
                if (Bl.is(Qe)) {
                  const le = new Qe;
                  le.restore(Re[je]), ee.set(je, le)
                } else ee.set(je, Re[je])
            } else if ("array" === ee) {
              const ee = this[Me];
              for (let je = 0; je < Re.length; je++)
                if (Bl.is(Qe)) {
                  const le = new Qe;
                  le.restore(Re[je]), ee.push(le)
                } else ee.push(Re[je])
            }
          }
        }
        return this
      }
      setDirty(ee, Qe) {
        const je = this.constructor[Symbol.metadata];
        this[fe].change(je[je[ee]].index, Qe)
      }
      pauseTracking() {
        this[fe].pause()
      }
      resumeTracking() {
        this[fe].resume()
      }
      untracked(ee) {
        return this[fe].untracked(ee)
      }
      get isTrackingPaused() {
        return this[fe].paused
      }
      clone() {
        const ee = Object.create(this.constructor.prototype);
        Bl.initialize(ee);
        const Qe = this.constructor[Symbol.metadata];
        for (const je in Qe) {
          const le = Qe[je].name;
          "object" === typeof this[le] && "function" === typeof this[le]?.clone ? ee[le] = this[le].clone() : ee[le] = this[le]
        }
        return ee
      }
      toJSON() {
        const ee = {},
          Qe = this.constructor[Symbol.metadata];
        for (const je in Qe) {
          const le = Qe[je],
            Me = le.name;
          le.deprecated || null === this[Me] || "undefined" === typeof this[Me] || (ee[Me] = "function" === typeof this[Me].toJSON ? this[Me].toJSON() : this[Me])
        }
        return ee
      }
      discardAllChanges() {
        this[fe].discardAll()
      } [ie](ee) {
        return this[this.constructor[Symbol.metadata][ee].name]
      } [Ae](ee) {
        this[this.constructor[Symbol.metadata][ee].name] = void 0
      }
      static debugRefIds(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const ae = Qe ? ` - ${JSON.stringify(ee.toJSON())}` : "",
          Re = ee[fe],
          Ye = ee[ne],
          re = le ? le.root.refCount[Ye] : Re.refCount,
          oe = re > 1 ? ` [\xd7${re}]` : "";
        let Ke = `${function(ee){return new Array(ee).fill(0).map(((Qe,je)=>je===ee-1?"\u2514\u2500 ":"   ")).join("")}(je)}${Me}${ee.constructor.name} (refId: ${Ye})${oe}${ae}\n`;
        return Re.forEachChild(((Me, ae) => {
          let Re = ae;
          "number" === typeof ae && ee.$indexes && (Re = ee.$indexes.get(ae) ?? ae);
          const ne = void 0 !== ee.forEach && void 0 !== Re ? `["${Re}"]: ` : "";
          Ke += this.debugRefIds(Me.ref, Qe, je + 1, le, ne)
        })), Ke
      }
      static debugRefIdEncodingOrder(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const je = [],
          le = ee[fe];
        if ("changes" === Qe) {
          let ee = le.root.changes?.next;
          for (; ee;) ee.changeTree && je.push(ee.changeTree.ref[ne]), ee = ee.next;
          return je
        }
        const Me = "allFilteredChanges" === Qe,
          ae = new Set,
          Re = ee => {
            ae.has(ee) || (ae.add(ee), ee.isFiltered === Me && je.push(ee.ref[ne]), ee.forEachChild(((ee, Qe) => Re(ee))))
          };
        return Re(le), je
      }
      static debugRefIdsFromDecoder(ee) {
        return this.debugRefIds(ee.state, !1, 0, ee)
      }
      static debugChanges(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = ee[fe],
          le = Qe ? "allChanges" : "changes";
        let ae = `${ee.constructor.name} (${ee[ne]}) -> .${le}:\n`;
        return Qe ? je.forEachLive((ee => {
          ae += `- [${ee}]: ADD (${JSON.stringify(je.getValue(Number(ee),!0))})\n`
        })) : je.forEach(((ee, Qe) => {
          ee < 0 || !Qe || (ae += `- [${ee}]: ${Me[Qe]} (${JSON.stringify(je.getValue(Number(ee),!1))})\n`)
        })), ae
      }
    }
    ae(Bl);
    const zl = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ll {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ee = {};
        for (const Qe in this.changeTrees) ee[Qe] = this.changeTrees[Qe].refCount;
        return ee
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(ee) {
        this.types.hasFilters && (ee.flags & tj || (ee.flags |= tj, this.pendingFilterRefresh.push(ee)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ee) {
        this._freeViewIds.push(ee)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ee) {
        this.activeViews.set(ee.id, new WeakRef(ee))
      }
      unregisterView(ee) {
        this.activeViews.delete(ee.id);
        const Qe = ee.id;
        for (const je of this.streamTrees) je._dropView(Qe)
      }
      forEachActiveView(ee) {
        for (const [Qe, je] of this.activeViews) {
          const le = je.deref();
          if (void 0 !== le) ee(le);
          else {
            this.activeViews.delete(Qe);
            for (const ee of this.streamTrees) ee._dropView(Qe)
          }
        }
      }
      registerStream(ee) {
        this.streamTrees.add(ee)
      }
      unregisterStream(ee) {
        this.streamTrees.delete(ee)
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ee, this.nextUniqueId = Qe
      }
      add(ee) {
        const Qe = ee.ref;
        void 0 === Qe[ne] && (zl.value = this.nextUniqueId++, Object.defineProperty(Qe, ne, zl));
        const je = Qe[ne],
          le = void 0 === this.changeTrees[je];
        le && (this.changeTrees[je] = ee), ee.needsRestage && (ee.needsRestage = !1, ee.forEachLiveWithCtx(ee, jj));
        const Me = le ? 0 : ee.refCount;
        return ee.refCount = Me + 1, Me > 0 && this.enqueueFilterRefresh(ee), le
      }
      remove(ee) {
        const Qe = ee.refCount - 1;
        if (Qe <= 0) {
          if (ee.root = void 0, delete this.changeTrees[ee.ref[ne]], ee.isStreamCollection) {
            const Qe = ee.ref;
            Qe._unregister?.(), this.unregisterStream(Qe)
          }
          this.removeFromQueue(ee), this.removeFromUnreliableQueue(ee), ee.refCount = 0, ee.needsRestage = !0, ee.forEachChild(((Qe, je) => {
            Qe.removeParent(ee.ref) && (void 0 === Qe.parentRef || Qe.refCount > 0 ? this.remove(Qe) : this.moveNextToParent(Qe))
          }))
        } else ee.refCount = Qe, this.enqueueFilterRefresh(ee), this.recursivelyMoveNextToParent(ee);
        return Qe
      }
      recursivelyMoveNextToParent(ee) {
        this.moveNextToParent(ee), ee.forEachChild(((ee, Qe) => this.recursivelyMoveNextToParent(ee)))
      }
      moveNextToParent(ee) {
        ee.changesNode && this._moveNextToParentInList(this.changes, ee, ee.changesNode, "changesNode"), ee.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ee, ee.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ee, Qe, je, le) {
        const Me = Qe.parent;
        if (!Me || !Me[fe]) return;
        const ae = Me[fe][le];
        ae && ae !== je && (je.position > ae.position || (je.prev ? je.prev.next = je.next : ee.next = je.next, je.next ? je.next.prev = je.prev : ee.tail = je.prev, je.prev = ee.tail, je.next = void 0, ee.tail.next = je, ee.tail = je, je.position = ee.nextPosition++))
      }
      enqueueChangeTree(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.changesNode) || (ee.changesNode = this._appendToList(this.changes, ee))
      }
      enqueueUnreliable(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.unreliableChangesNode) || (ee.unreliableChangesNode = this._appendToList(this.unreliableChanges, ee))
      }
      _appendToList(ee, Qe) {
        const je = this._nodePool;
        let le;
        return je.length > 0 ? (le = je.pop(), le.changeTree = Qe, le.next = void 0, le.prev = void 0) : le = {
          changeTree: Qe,
          next: void 0,
          prev: void 0,
          position: 0
        }, ee.next ? (le.prev = ee.tail, ee.tail.next = le, ee.tail = le) : (ee.nextPosition = 0, ee.next = le, ee.tail = le), le.position = ee.nextPosition++, le
      }
      releaseNode(ee) {
        ee.changeTree = void 0, ee.prev = void 0, ee.next = void 0, this._nodePool.push(ee)
      }
      removeFromQueue(ee) {
        return this._removeNode(this.changes, ee, ee.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ee) {
        return this._removeNode(this.unreliableChanges, ee, ee.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ee, Qe, je, le) {
        return !(!je || je.changeTree !== Qe) && (je.prev ? je.prev.next = je.next : ee.next = je.next, je.next ? je.next.prev = je.prev : ee.tail = je.prev, Qe[le] = void 0, this.releaseNode(je), !0)
      }
    }

    function Tl(ee, Qe) {
      if (-1 === Qe || Qe >= ee.length) return !1;
      const je = ee.length - 1;
      for (let le = Qe; le < je; le++) ee[le] = ee[le + 1];
      return ee.length = je, !0
    }

    function Ul(ee, Qe, je) {
      const le = ~je,
        Me = ee.changeTrees;
      for (const ae in Me) {
        const ee = Me[ae],
          je = ee.visibleViews;
        void 0 !== je && Qe < je.length && (je[Qe] &= le);
        const Re = ee.subscribedViews;
        void 0 !== Re && Qe < Re.length && (Re[Qe] &= le);
        const ne = ee.tagViews;
        void 0 !== ne && ne.forEach((ee => {
          Qe < ee.length && (ee[Qe] &= le)
        }))
      }
    }
    const ql = new FinalizationRegistry((ee => {
      let {
        root: Qe,
        id: je,
        slot: le,
        bit: Me
      } = ee;
      Ul(Qe, le, Me), Qe.activeViews.delete(je);
      for (const ae of Qe.streamTrees) ae._dropView(je);
      Qe.releaseViewId(je)
    }));

    function Jl(ee) {
      if (void 0 === ee) return "undefined";
      if (null === ee) return "null";
      const Qe = typeof ee;
      return "string" === Qe ? JSON.stringify(ee.length > 30 ? `${ee.slice(0,30)}\u2026` : ee) : "object" !== Qe && "function" !== Qe ? `${Qe} ${String(ee)}` : Array.isArray(ee) ? `Array(${ee.length})` : ee.constructor?.name ?? "Object"
    }
    class Wl {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ee, ee && (this.items = [])
      }
      _bindRoot(ee) {
        void 0 === this._root && (this._root = ee, this.id = ee.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ee.registerView(this), ql.register(this, {
          root: ee,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Ul(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), ql.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ee) {
        const Qe = ee.visibleViews,
          je = this._slot;
        return void 0 !== Qe && je < Qe.length && 0 !== (Qe[je] & this._bit)
      }
      markVisible(ee) {
        const Qe = this._slot;
        let je = ee.visibleViews;
        for (void 0 === je && (je = ee.visibleViews = []); je.length <= Qe;) je.push(0);
        je[Qe] |= this._bit
      }
      unmarkVisible(ee) {
        const Qe = ee.visibleViews;
        if (void 0 === Qe) return;
        const je = this._slot;
        je < Qe.length && (Qe[je] &= ~this._bit)
      }
      isSubscribed(ee) {
        const Qe = ee.subscribedViews,
          je = this._slot;
        return void 0 !== Qe && je < Qe.length && 0 !== (Qe[je] & this._bit)
      }
      _setSubscribed(ee) {
        const Qe = this._slot;
        let je = ee.subscribedViews;
        for (void 0 === je && (je = ee.subscribedViews = []); je.length <= Qe;) je.push(0);
        je[Qe] |= this._bit
      }
      _clearSubscribed(ee) {
        const Qe = ee.subscribedViews;
        if (void 0 === Qe) return;
        const je = this._slot;
        je < Qe.length && (Qe[je] &= ~this._bit)
      }
      hasTagOnTree(ee, Qe) {
        const je = ee.tagViews;
        if (void 0 === je) return !1;
        const le = this._slot,
          Me = this._bit;
        for (let ae = Qe; 0 !== ae; ae &= ae - 1) {
          const ee = je.get(ae & -ae);
          if (void 0 !== ee && le < ee.length && 0 !== (ee[le] & Me)) return !0
        }
        return !1
      }
      addTag(ee, Qe) {
        if (Qe === wl) return;
        let je = ee.tagViews;
        void 0 === je && (je = ee.tagViews = new Map);
        const le = this._slot,
          Me = this._bit;
        for (let ae = Qe; ae > 0; ae &= ae - 1) {
          const ee = ae & -ae;
          let Qe = je.get(ee);
          for (void 0 === Qe && (Qe = [], je.set(ee, Qe)); Qe.length <= le;) Qe.push(0);
          Qe[le] |= Me
        }
      }
      removeTag(ee, Qe) {
        if (Qe === wl) return;
        const je = ee.tagViews;
        if (void 0 === je) return;
        const le = this._slot,
          Me = ~this._bit;
        for (let ae = Qe; ae > 0; ae &= ae - 1) {
          const ee = je.get(ae & -ae);
          void 0 !== ee && le < ee.length && (ee[le] &= Me)
        }
      }
      removeAllTagsOnTree(ee) {
        const Qe = ee.tagViews;
        if (void 0 === Qe) return;
        const je = this._slot,
          le = ~this._bit;
        Qe.forEach((ee => {
          je < ee.length && (ee[je] &= le)
        }))
      }
      add(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wl,
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ee, Qe, je, !1)
      }
      _addImmediate(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wl;
        this._add(ee, Qe, !0, !0)
      }
      _add(ee, Qe, je, le) {
        const ae = ee?.[fe];
        if (!ae) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Jl(ee)}`), !1;
        const Re = ae.parent;
        if (!Re && 0 !== ee[ne]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${ae.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== ae.root && this._bindRoot(ae.root);
        const Ye = Re?.[fe];
        if (!le && Ye?.isStreamCollection) return TQ(Re, this.id, ae.parentIndex), !0;
        const re = ee.constructor[Symbol.metadata],
          oe = this.isVisible(ae);
        if (!this.iterable || !je || oe && -1 !== this.items.indexOf(ee) || this.items.push(ee), this.markVisible(ae), je && Re && this.addParentOf(ae, Qe), !le && ae.isStreamCollection) return !0;
        if (Qe === wl && ae.isNew) return this._markSubtreeVisible(ae, Qe), !1;
        let Ke = this.changes.get(ee[ne]);
        void 0 === Ke && (Ke = new Map, this.changes.set(ee[ne], Ke));
        let ie = !1;
        const Ae = ae.encDescriptor.tags;
        if (ae.forEachChild(((ee, je) => {
            const le = Ae[je];
            if (void 0 !== le) {
              if (!(le === wl || Qe !== wl && 0 !== (le & Qe))) return
            }
            this.add(ee.ref, Qe, !1) && (ie = !0)
          })), Qe !== wl) {
          this.addTag(ae, Qe);
          const ee = re?.[ze];
          if (void 0 !== ee)
            for (let je = Qe; je > 0; je &= je - 1) ee[je & -je]?.forEach((ee => {
              ae.getChange(ee) !== Me.DELETE && Ke.set(ee, Me.ADD)
            }))
        }
        if ((Qe === wl || !oe) && (!ae.isNew || ie))
          if (ae.isArray && "string" !== typeof ae.refTarget[Ne]) ae.refTarget.items.length > 0 && (Ke.set(-1, Me.ADD), ie = !0);
          else {
            const ee = ae.encDescriptor.tags;
            ae.forEachLive((je => {
              const le = ee[je];
              (void 0 === le || le === wl || Qe !== wl && 0 !== (le & Qe)) && (Ke.set(je, Me.ADD), ie = !0)
            }))
          } return ie
      }
      _markSubtreeVisible(ee, Qe) {
        const je = ee.encDescriptor.tags;
        ee.forEachChild(((ee, le) => {
          const Me = je[le];
          if (void 0 !== Me) {
            if (!(Me === wl || Qe !== wl && 0 !== (Me & Qe))) return
          }
          ee.isNew ? (this.markVisible(ee), this._markSubtreeVisible(ee, Qe)) : this._add(ee.ref, Qe, !1, !1)
        }))
      }
      addParentOf(ee, Qe) {
        const je = ee.parent[fe],
          le = ee.parentIndex;
        this.isVisible(je) || this.markVisible(je);
        const ae = je.parent?.[fe];
        if (ae && this.addParentOf(je, Qe), je.hasFilteredFields && je.getChange(le) !== Me.DELETE) {
          let ae = this.changes.get(je.ref[ne]);
          void 0 === ae && (ae = new Map, this.changes.set(je.ref[ne], ae));
          const Re = je.encDescriptor.tags[le];
          void 0 !== Re && Re !== wl && 0 !== (Re & Qe) && this.addTag(je, Qe), ae.set(je.isArray ? ee : le, Me.ADD)
        }
      }
      _touchAncestorsOf(ee) {
        let Qe = ee.parent?.[fe];
        if (void 0 === Qe) return;
        const je = [];
        for (; void 0 !== Qe;) {
          if (Qe.hasFilteredFields) {
            const ee = Qe.ref[ne];
            if (this.changes.has(ee)) break;
            je.push(Qe)
          }
          Qe = Qe.parent?.[fe]
        }
        for (let le = je.length - 1; le >= 0; le--) this.changes.set(je[le].ref[ne], new Map)
      }
      remove(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wl,
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = ee?.[fe];
        if (!le) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Jl(ee)}`), this;
        const ae = le.parent?.[fe];
        if (ae?.isStreamCollection) return this.unmarkVisible(le), this.iterable && !je && Tl(this.items, this.items.indexOf(ee)),
          function(ee, Qe, je, le, ae) {
            const Re = ee._stream;
            if (void 0 === Re) return !1;
            const ne = Re.pendingByView.get(Qe);
            if (ne?.has(le)) return ne.delete(le), !1;
            const Ye = Re.sentByView.get(Qe);
            if (Ye?.has(le)) {
              Ye.delete(le);
              let ee = ae.get(je);
              return void 0 === ee && (ee = new Map, ae.set(je, ee)), ee.set(le, Me.DELETE), !0
            }
          }(le.parent, this.id, le.parent[ne], le.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(le), this;
        if (le.isStreamCollection) {
          this.unmarkVisible(le), this.iterable && !je && Tl(this.items, this.items.indexOf(ee));
          const Qe = le.ref,
            ae = Qe._stream;
          if (void 0 !== ae) {
            ae.pendingByView.get(this.id)?.clear();
            const ee = ae.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              const je = Qe[ne];
              let le = this.changes.get(je);
              void 0 === le && (le = new Map, this.changes.set(je, le));
              for (const Qe of ee) le.set(Qe, Me.DELETE);
              ee.clear()
            }
          }
          return this
        }
        this.unmarkVisible(le), this.iterable && !je && Tl(this.items, this.items.indexOf(ee));
        const Re = le.ref,
          Ye = Re.constructor[Symbol.metadata],
          re = Re[ne];
        this._touchAncestorsOf(le);
        let oe = this.changes.get(re);
        if (void 0 === oe && (oe = new Map, this.changes.set(re, oe)), Qe === wl) {
          const ee = le.parent;
          if (ee && !xQ.isValidInstance(ee) && le.isFiltered) {
            const Qe = ae.isArray ? le : le.parentIndex,
              je = ee[ne];
            let Re = this.changes.get(je);
            void 0 === Re ? (Re = new Map, this.changes.set(je, Re)) : Re.get(Qe) === Me.ADD && this._dropPendingEntries(le), Re.set(Qe, Me.DELETE), this._recursiveDeleteVisibleChangeTree(le)
          } else Ye?.[Be]?.forEach((ee => this._removeViewField(le, oe, ee)))
        } else {
          const ee = Ye?.[ze];
          if (void 0 !== ee)
            for (let je = Qe; je > 0; je &= je - 1) ee[je & -je]?.forEach((ee => this._removeViewField(le, oe, ee)))
        }
        return void 0 === Qe ? this.removeAllTagsOnTree(le) : this.removeTag(le, Qe), this
      }
      has(ee) {
        return this.isVisible(ee[fe])
      }
      hasTag(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wl;
        return this.hasTagOnTree(ee[fe], Qe)
      }
      subscribe(ee, Qe) {
        const je = ee?.[fe];
        if (!je) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Jl(ee)}`), this;
        if (void 0 === this._root && void 0 !== je.root && this._bindRoot(je.root), void 0 !== Qe)
          if (je.isStreamCollection) {
            const je = gQ(ee);
            null === Qe ? je.priorityByView?.delete(this.id) : (je.priorityByView ??= new Map).set(this.id, Qe)
          } else {
            const Qe = ee?.constructor?.name ?? "collection",
              le = je.parent;
            if (void 0 === le) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Qe} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ee = le?.constructor?.[Symbol.metadata]?.[je.parentIndex]?.name,
                Me = ee ? `${le.constructor.name}#${ee}` : Qe;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Me} is a ${Qe}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(je)) return this;
        const le = void 0 !== je.parent && !this.isVisible(je);
        if (le ? (this.addParentOf(je, wl), this._add(ee, wl, !1, !1)) : this.markVisible(je), this._setSubscribed(je), je.isStreamCollection) {
          const Qe = ee;
          je.forEachChild(((ee, je) => {
            TQ(Qe, this.id, je)
          }))
        } else le || je.forEachChild((ee => {
          this.markVisible(ee)
        }));
        return this
      }
      unsubscribe(ee) {
        const Qe = ee?.[fe];
        if (!Qe) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Jl(ee)}`), this;
        if (!this.isSubscribed(Qe)) return this;
        this._clearSubscribed(Qe);
        const je = Qe.ref[ne];
        if (Qe.isStreamCollection) {
          const Qe = ee._stream;
          if (void 0 !== Qe) {
            Qe.pendingByView.get(this.id)?.clear();
            const ee = Qe.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              let Qe = this.changes.get(je);
              void 0 === Qe && (Qe = new Map, this.changes.set(je, Qe));
              for (const je of ee) Qe.set(je, Me.DELETE);
              ee.clear()
            }
          }
        } else {
          const ee = Qe.isArray;
          let le = this.changes.get(je);
          Qe.forEachChild(((Qe, ae) => {
            void 0 === le && (le = new Map, this.changes.set(je, le)), le.set(ee ? Qe : ae, Me.DELETE), this.unmarkVisible(Qe)
          }))
        }
        return this.unmarkVisible(Qe), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ee = 0, Qe = this.items.length; ee < Qe; ee++) this.remove(this.items[ee], wl, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ee) {
        let Qe = this.isVisible(ee);
        if (!Qe && ee.isVisibilitySharedWithParent)
          if (this.isVisible(ee.parent[fe])) this.markVisible(ee), Qe = !0;
          else
            for (let je = ee.extraParents; void 0 !== je; je = je.next) {
              const le = je.ref[fe];
              if (le.isFiltered && this.isVisible(le)) {
                this.markVisible(ee), Qe = !0;
                break
              }
            }
        return Qe
      }
      _recursiveDeleteVisibleChangeTree(ee) {
        ee.forEachChild((ee => {
          this.unmarkVisible(ee), this._recursiveDeleteVisibleChangeTree(ee)
        }))
      }
      _dropPendingEntries(ee) {
        this.changes.delete(ee.ref[ne]), ee.forEachChild((ee => this._dropPendingEntries(ee)))
      }
      _removeViewField(ee, Qe, je) {
        const le = Qe.get(je) === Me.ADD;
        Qe.set(je, Me.DELETE);
        const ae = ee.ref[ee.encDescriptor.names[je]],
          Re = ae?.[fe];
        Re && (this.unmarkVisible(Re), this._recursiveDeleteVisibleChangeTree(Re), le && this._dropPendingEntries(Re))
      }
    }

    function Cl(ee) {
      ee.structSwitchEmitted || (ee.shouldEmitSwitch && (ee.buffer[ee.it.offset++] = 255, QQ.number(ee.buffer, ee.ref[ne], ee.it)), ee.structSwitchEmitted = !0)
    }

    function yl(ee, Qe) {
      sl(ee, Qe, Me.ADD)
    }

    function Il(ee, Qe) {
      if (Qe._fullSyncGen === ee.gen) return;
      Qe._fullSyncGen = ee.gen;
      if (!ee.hasView || ee.view.isChangeTreeVisible(Qe)) {
        const je = Qe.encDescriptor;
        ee.changeTree = Qe, ee.ref = Qe.ref, ee.encoder = je.encoder, ee.filter = je.filter, ee.metadata = je.metadata, ee.treeIsFiltered = Qe.isFiltered, ee.isSchema = je.isSchema, ee.filterBitmask = je.filterBitmask, ee.tags = je.tags, ee.structSwitchEmitted = !1, ee.shouldEmitSwitch = ee.hasView || ee.it.offset > ee.initialOffset || Qe !== ee.rootChangeTree, Qe.isArray && Qe.collDirty.size > 0 && (Qe.flags |= 512), Mj(Qe, ee, yl)
      }
      Pj(Qe, ee, Hl)
    }

    function Hl(ee, Qe, je) {
      Il(ee, Qe)
    }

    function sl(ee, Qe, je) {
      if (Qe < 0) {
        if (ee.treeIsFiltered !== ee.emitFiltered) return;
        return Cl(ee), void(ee.buffer[ee.it.offset++] = 255 & Math.abs(Qe))
      }
      if ((ee.isSchema ? ee.treeIsFiltered || (Qe < 32 ? 0 !== (ee.filterBitmask & 1 << Qe) : void 0 !== ee.tags[Qe]) : ee.treeIsFiltered) !== ee.emitFiltered) return;
      const le = ee.isEncodeAll ? Me.ADD : je;
      void 0 !== le && (void 0 === ee.filter || ee.filter(ee.ref, Qe, ee.view)) && (Cl(ee), ee.encoder(ee.self, ee.buffer, ee.changeTree, Qe, le, ee.it, ee.isEncodeAll, ee.hasView, ee.metadata))
    }

    function bl(ee, Qe) {
      const je = new Uint8Array(ee.length + Qe.length);
      return je.set(ee, 0), je.set(Qe, ee.length), je
    }
    class dl {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(dl.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ee, Qe) {
        this.context = HQ.cache(ee.constructor), this.root = Qe ?? new Ll(this.context), this.setState(ee)
      }
      setState(ee) {
        this.state = ee, this.state[fe].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Qe, je, le, !1)
      }
      encodeUnreliable() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Qe, je, le, !0)
      }
      _encodeChannel(ee, Qe, je, le, Me) {
        this.root.pendingFilterRefresh.length > 0 && Rj(this.root);
        const ae = void 0 !== Qe,
          Re = this.state[fe],
          ne = this._encodeCtx;
        ne.self = this, ne.buffer = je, ne.it = ee, ne.view = Qe, ne.isEncodeAll = !1, ne.hasView = ae, ne.emitFiltered = ae;
        let Ye = Me ? this.root.unreliableChanges : this.root.changes;
        for (; Ye = Ye.next;) {
          const je = Ye.changeTree;
          if (ae && !Qe.isChangeTreeVisible(je)) continue;
          const re = Me ? je.unreliableRecorder : je;
          if (!re || !re.has()) continue;
          const oe = je.encDescriptor;
          ne.changeTree = je, ne.ref = je.ref, ne.encoder = oe.encoder, ne.filter = oe.filter, ne.metadata = oe.metadata, ne.treeIsFiltered = je.isFiltered, ne.isSchema = oe.isSchema, ne.filterBitmask = oe.filterBitmask, ne.tags = oe.tags, ne.structSwitchEmitted = !1, ne.isRootTree = je === Re, ne.shouldEmitSwitch = ae || ee.offset > le || !ne.isRootTree, re.forEachWithCtx(ne, sl)
        }
        return Me || ae || !this._isStreamBroadcastMode || this._emitStreamBroadcast(je, ee), ee.offset > je.byteLength ? (je = this._resizeBuffer(je, ee.offset), ee.offset = le, this._encodeChannel(ee, Qe, je, le, Me)) : je.subarray(0, ee.offset)
      }
      encodeFullSync(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.offset;
        this.root.pendingFilterRefresh.length > 0 && Rj(this.root);
        const ae = void 0 !== le,
          Re = this.state[fe],
          ne = this._encodeCtx;
        return ne.self = this, ne.buffer = Qe, ne.it = ee, ne.view = le, ne.isEncodeAll = !0, ne.hasView = ae, ne.emitFiltered = je, ne.gen = ++this._fullSyncGen, ne.initialOffset = Me, ne.rootChangeTree = Re, Il(ne, Re), ee.offset > Qe.byteLength ? (Qe = this._resizeBuffer(Qe, ee.offset), ee.offset = Me, this.encodeFullSync(ee, Qe, je, le, Me)) : Qe.subarray(0, ee.offset)
      }
      _resizeBuffer(ee, Qe) {
        const je = Math.ceil(Qe / dl.BUFFER_SIZE) * dl.BUFFER_SIZE,
          le = new Uint8Array(je);
        return le.set(ee), ee === this.sharedBuffer && (this.sharedBuffer = le), le
      }
      encodeAll() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ee, Qe, !1)
      }
      encodeAllView(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Me = je.offset;
        return le = this.encodeFullSync(je, le, !0, ee, Me), bl(le.subarray(0, Qe), le.subarray(Me, je.offset))
      }
      ensureCapacity(ee, Qe) {
        if (Qe + dl.BUFFER_SIZE <= ee.byteLength) return ee;
        const je = Math.ceil((Qe + dl.BUFFER_SIZE) / dl.BUFFER_SIZE) * dl.BUFFER_SIZE,
          le = new Uint8Array(je);
        return le.set(ee.subarray(0, Qe)), ee === this.sharedBuffer && (this.sharedBuffer = le), le
      }
      encodeView(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Re = je.offset;
        this._emitStreamPriority(ee);
        for (const Ye of ee.changes.keys()) {
          const Qe = ee.changes.get(Ye),
            ae = this.root.changeTrees[Ye];
          if (void 0 === ae) {
            ee.changes.delete(Ye);
            continue
          }
          if (0 === Qe.size) continue;
          const Re = ae.encDescriptor,
            re = Re.encoder,
            oe = Re.metadata,
            Ke = ae.ref,
            Ae = ae.refTarget;
          le = this.ensureCapacity(le, je.offset), le[je.offset++] = 255, QQ.number(le, Ke[ne], je);
          for (const [Ye, we] of Qe) {
            let Qe;
            if (-1 === Ye) {
              const ee = Ae.tmpItems,
                Qe = Ae.deletedIndexes;
              for (let Re = 0; Re < ee.length; Re++) void 0 !== ee[Re] && !0 !== Qe[Re] && re(this, le, ae, Re, Me.ADD, je, !1, !0, oe);
              continue
            }
            if ("number" === typeof Ye) Qe = Ye;
            else {
              const je = Ye.indexInParent(Ke);
              if (void 0 === je) continue;
              if (Qe = je, we === Me.ADD && ae.getChange(Qe) === Me.DELETE) {
                ee.changes.delete(Ye.ref[ne]);
                continue
              }
            }
            re(this, le, ae, Qe, void 0 !== Ae[ie](Qe) && we || Me.DELETE, je, !1, !0, oe)
          }
        }
        return ee.changes.clear(), le = this.encode(je, ee, le), ae ? bl(le.subarray(0, Qe), le.subarray(Re, je.offset)) : le.subarray(Re, je.offset)
      }
      encodeUnreliableView(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Me = je.offset;
        return le = this.encodeUnreliable(je, ee, le, Me), bl(le.subarray(0, Qe), le.subarray(Me, je.offset))
      }
      _emitStreamBroadcast(ee, Qe) {
        const je = this.root.streamTrees;
        for (const le of je) {
          const je = le,
            ae = je[fe],
            Re = je[ne];
          if (void 0 === Re) continue;
          const Ye = je._stream,
            re = Ye.broadcastDeletes,
            oe = Ye.broadcastPending,
            Ke = Ye.sentBroadcast,
            Ae = re.size > 0,
            we = oe.size > 0,
            Ne = ae.encDescriptor,
            Pe = Ne.encoder,
            me = Ne.metadata;
          if (Ae || we) {
            if (ee[Qe.offset++] = 255, QQ.number(ee, Re, Qe), Ae) {
              for (const je of re) Pe(this, ee, ae, je, Me.DELETE, Qe, !1, !1, me);
              re.clear()
            }
            const le = Ye.maxPerTick,
              we = [];
            let Ne = 0;
            const pe = [];
            for (const Re of oe) {
              if (Ne >= le) break;
              const ne = je[ie](Re);
              void 0 !== ne ? (Pe(this, ee, ae, Re, Me.ADD, Qe, !1, !1, me), Ke.add(Re), we.push(ne), pe.push(Re), Ne++) : pe.push(Re)
            }
            for (const ee of pe) oe.delete(ee);
            for (const je of we) {
              const le = je[fe];
              if (void 0 === le) continue;
              const ae = je[ne];
              if (void 0 === ae) continue;
              ee[Qe.offset++] = 255, QQ.number(ee, ae, Qe);
              const Re = le.encDescriptor,
                Ye = Re.encoder,
                re = Re.metadata;
              le.forEachLive((je => {
                xQ.hasUnreliableAtIndex(re, je) || Ye(this, ee, le, je, Me.ADD, Qe, !1, !1, re)
              }))
            }
          }
          for (const le of Ke) {
            const Me = je[ie](le);
            if (void 0 === Me) continue;
            const ae = Me[fe];
            if (void 0 === ae || !ae.has()) continue;
            const Re = Me[ne];
            if (void 0 === Re) continue;
            ee[Qe.offset++] = 255, QQ.number(ee, Re, Qe);
            const Ye = ae.encDescriptor,
              re = Ye.encoder,
              oe = Ye.metadata;
            ae.forEach(((je, le) => {
              je < 0 || xQ.hasUnreliableAtIndex(oe, je) || re(this, ee, ae, je, le, Qe, !1, !1, oe)
            }))
          }
        }
      }
      _emitStreamPriority(ee) {
        const Qe = this.root.streamTrees;
        if (0 === Qe.size) return;
        const je = ee.id;
        for (const le of Qe) {
          const Qe = le,
            ae = Qe._stream,
            Re = ae.pendingByView.get(je);
          if (void 0 === Re || 0 === Re.size) continue;
          const Ye = ae.priorityByView?.get(je),
            re = void 0 !== Ye,
            oe = ae.priority,
            Ke = ae.maxPerTick,
            Ae = [],
            we = [];
          if (re || void 0 !== oe) {
            const je = [],
              le = [];
            let Me = 0;
            for (const ae of Re) {
              const Re = Qe[ie](ae);
              if (void 0 === Re) {
                we.push(ae);
                continue
              }
              const ne = re ? Ye(Re) : oe(ee, Re);
              if (Me < Ke) {
                let ee = Me++;
                for (; ee > 0 && le[ee - 1] < ne;) le[ee] = le[ee - 1], je[ee] = je[ee - 1], ee--;
                le[ee] = ne, je[ee] = ae
              } else if (ne > le[Ke - 1]) {
                let ee = Ke - 1;
                for (; ee > 0 && le[ee - 1] < ne;) le[ee] = le[ee - 1], je[ee] = je[ee - 1], ee--;
                le[ee] = ne, je[ee] = ae
              }
            }
            for (let ee = 0; ee < Me; ee++) Ae.push(je[ee])
          } else
            for (const ee of Re) {
              if (Ae.length >= Ke) break;
              Ae.push(ee)
            }
          for (const ee of we) Re.delete(ee);
          const Ne = Ae.length;
          let Pe = ae.sentByView.get(je);
          void 0 === Pe && (Pe = new Set, ae.sentByView.set(je, Pe));
          for (let je = 0; je < Ne; je++) {
            const le = Ae[je],
              ae = Qe[ie](le);
            if (void 0 === ae) {
              Re.delete(le);
              continue
            }
            ee._addImmediate(ae);
            const Ye = ae[fe];
            if (void 0 !== Ye) {
              const Qe = ae[ne];
              let je = ee.changes.get(Qe);
              void 0 === je && (je = new Map, ee.changes.set(Qe, je));
              const le = Ye.metadata;
              Ye.forEachLive((ee => {
                xQ.hasUnreliableAtIndex(le, ee) || je.set(ee, Me.ADD)
              }))
            }
            Re.delete(le), Pe.add(le)
          }
        }
      }
      discardChanges() {
        const ee = this.root.changes;
        let Qe = ee.next;
        const je = this.root;
        for (; Qe;) {
          const ee = Qe.next;
          Qe.changeTree.endEncode(), je.releaseNode(Qe), Qe = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      discardUnreliableChanges() {
        const ee = this.root.unreliableChanges;
        let Qe = ee.next;
        const je = this.root;
        for (; Qe;) {
          const ee = Qe.next;
          Qe.changeTree.endEncodeUnreliable(), je.releaseNode(Qe), Qe = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      tryEncodeTypeId(ee, Qe, je, le) {
        const Me = this.context.getTypeId(Qe),
          ae = this.context.getTypeId(je);
        void 0 !== ae ? Me !== ae && (ee[le.offset++] = 213, QQ.number(ee, ae, le)) : console.warn(`@colyseus/schema WARNING: Class "${je.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ee = this.root;
        if (0 === ee.streamTrees.size) return !1;
        const Qe = 0 === ee.activeViews.size;
        for (const je of ee.streamTrees)
          if (Qe ? LQ(je) : zQ(je, ee)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class kl extends Error {
      constructor(ee) {
        super(ee), this.name = "DecodingWarning"
      }
    }
    const Ol = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Xl {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ee, Qe), void 0 === Qe[ne] ? (Ol.value = ee, Object.defineProperty(Qe, ne, Ol)) : Qe[ne] !== ee && (Qe[ne] = ee), je && (this.refCount[ee] = (this.refCount[ee] || 0) + 1), this.deletedRefs.has(ee) && this.deletedRefs.delete(ee)
      }
      removeRef(ee) {
        const Qe = this.refCount[ee];
        if (void 0 !== Qe)
          if (0 !== Qe)(this.refCount[ee] = Qe - 1) <= 0 && this.deletedRefs.add(ee);
          else try {
            const Qe = this.refs.get(ee);
            throw new kl(`trying to remove refId '${ee}' with 0 refCount (${Qe.constructor.name}: ${JSON.stringify(Qe)})`)
          } catch (aM) {
            console.warn(aM)
          } else try {
            throw new kl("trying to remove refId that doesn't exist: " + ee)
          } catch (aM) {
            console.warn(aM)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ee => {
          if (this.refCount[ee] > 0) return;
          const Qe = this.refs.get(ee),
            je = Qe.constructor[Symbol.metadata];
          if (null != je)
            for (const le in je) {
              const ee = Qe[je[le].name];
              if ("object" === typeof ee && ee) {
                const Qe = ee[ne];
                void 0 === Qe || this.deletedRefs.has(Qe) || this.removeRef(Qe)
              }
            } else "function" === typeof Qe[Ne] && Array.from(Qe.values()).forEach((ee => {
              const Qe = ee[ne];
              void 0 === Qe || this.deletedRefs.has(Qe) || this.removeRef(Qe)
            }));
          this.refs.delete(ee), delete this.refCount[ee], delete this.callbacks[ee]
        })), this.deletedRefs.clear()
      }
      addCallback(ee, Qe, je) {
        if (void 0 === ee) {
          const ee = "number" === typeof Qe ? Me[Qe] : Qe;
          throw new Error(`Can't addCallback on '${ee}' (refId is undefined)`)
        }
        return this.callbacks[ee] || (this.callbacks[ee] = {}), this.callbacks[ee][Qe] || (this.callbacks[ee][Qe] = []), this.callbacks[ee][Qe].push(je), () => this.removeCallback(ee, Qe, je)
      }
      removeCallback(ee, Qe, je) {
        const le = this.callbacks?.[ee]?.[Qe]?.indexOf(je);
        void 0 !== le && -1 !== le && Tl(this.callbacks[ee][Qe], le)
      }
    }
    class xl {
      context;
      state;
      root;
      currentRefId = 0;
      Qk;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ee, Qe) {
        this.setState(ee), this.context = Qe || new HQ(ee.constructor)
      }
      setState(ee) {
        this.state = ee, this.root = new Xl, this.root.addRef(0, ee)
      }
      decode(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Me = void 0 !== this.Qk ? [] : null,
          ae = this.root,
          Re = ee.byteLength;
        let ne = je.constructor[oe];
        for (this.currentRefId = 0; Qe.offset < Re;) {
          if (ee[Qe.offset] == le) {
            Qe.offset++, je[ce]?.();
            const le = pQ.number(ee, Qe),
              Me = ae.refs.get(le);
            Me ? (je = Me, ne = je.constructor[oe], this.currentRefId = le) : (console.error(`"refId" not found: ${le}`, {
              previousRef: je,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ee, Qe, Re));
            continue
          } - 1 !== ne(this, ee, Qe, je, Me) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ee, Qe, Re))
        }
        return je[ce]?.(), null !== this.resyncVisited && function(ee, Qe) {
          ee.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Hj(ee, ee.state, new Set, Qe)
        }(this, Me), null !== Me && this.Qk?.(Me), ae.garbageCollectDeletedRefs(), Me
      }
      decodeResync(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ee, Qe)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ee, Qe, je) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Me = {
          offset: Qe.offset
        };
        for (; Qe.offset < je && (ee[Qe.offset] !== le || (Me.offset = Qe.offset + 1, !this.root.refs.has(pQ.number(ee, Me))));) Qe.offset++
      }
      getInstanceType(ee, Qe, je) {
        let le;
        if (213 === ee[Qe.offset]) {
          Qe.offset++;
          const je = pQ.number(ee, Qe);
          le = this.context.get(je)
        }
        return le || je
      }
      createInstanceOfType(ee) {
        return ee.initializeForDecoder()
      }
      removeChildRefs(ee, Qe) {
        const je = "string" !== typeof ee[Ne],
          le = ee[ne];
        ee.forEach(((ae, Re) => {
          Qe?.push({
            ref: ee,
            refId: le,
            op: Me.DELETE,
            field: Re,
            value: void 0,
            previousValue: ae
          }), je && this.root.removeRef(ae[ne])
        }))
      }
    }
    const El = gl({
        min: Al.float64(),
        max: Al.float64(),
        bits: Al.uint8(),
        mode: Al.uint8()
      }, "QuantizedDescriptor"),
      Vl = gl({
        name: Al.string(),
        type: Al.string(),
        referencedType: Al.number(),
        childPrimitive: Al.string(),
        quantized: Al.ref(El).optional()
      }, "ReflectionField"),
      ul = gl({
        id: Al.number(),
        extendsId: Al.number(),
        fields: Al.array(Vl)
      }, "ReflectionType"),
      Zl = gl({
        types: Al.array(ul),
        rootType: Al.number()
      }, "Reflection");

    function Dl(ee) {
      const Qe = ee.root,
        je = Qe.callbacks,
        le = new WeakMap;
      let ae;

      function Re(ee, je) {
        let re = je.instance?.constructor[Symbol.metadata] || ee,
          oe = je.instance && "function" === typeof je.instance.forEach || ee && !Bl.is(ee);
        if (re && !oe) {
          const ee = function(ee, Me, Re, Ye) {
            return Ye && void 0 !== je.instance[Me] && !le.has(ae) && Re(je.instance[Me], void 0), Qe.addCallback(ee[ne], Me, Re)
          };
          return new Proxy({
            listen: function(Qe, Me) {
              let Re = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (je.instance) return ee(je.instance, Qe, Me, Re);
              {
                let ne = () => {};
                return je.onInstanceAvailable(((je, Ye) => {
                  ne = ee(je, Qe, Me, Re && Ye && !le.has(ae))
                })), () => ne()
              }
            },
            onChange: function(ee) {
              return Qe.addCallback(je.instance[ne], Me.REPLACE, ee)
            },
            bindTo: function(ee, le) {
              return le || (le = Object.keys(re).map((ee => re[ee].name))), Qe.addCallback(je.instance[ne], Me.REPLACE, (() => {
                le.forEach((Qe => ee[Qe] = je.instance[Qe]))
              }))
            }
          }, {
            get(ee, Qe) {
              const le = re[re[Qe]];
              if (le) {
                const ee = je.instance?.[Qe],
                  Me = le => {
                    const Me = Ye(je.instance).listen(Qe, ((ee, Qe) => {
                      le(ee, !1), Me?.()
                    }), !1);
                    void 0 !== ee?.[ne] && le(ee, !0)
                  };
                return Re(le.type, {
                  instance: void 0 !== ee?.[ne] && ee,
                  parentInstance: je.instance,
                  onInstanceAvailable: Me
                })
              }
              return ee[Qe]
            },
            has: (ee, Qe) => void 0 !== re[Qe],
            set(ee, Qe, je) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Qe) {
              throw new Error("not allowed")
            }
          })
        } {
          const ee = function(ee, je, Re) {
              return Re && ee.forEach(((ee, Qe) => je(ee, Qe))), Qe.addCallback(ee[ne], Me.ADD, ((ee, Qe) => {
                le.set(je, !0), ae = je, je(ee, Qe), le.delete(je), ae = void 0
              }))
            },
            Re = function(ee, je) {
              return Qe.addCallback(ee[ne], Me.DELETE, je)
            },
            Ye = function(ee, je) {
              return Qe.addCallback(ee[ne], Me.REPLACE, je)
            };
          return new Proxy({
            cL: function(Qe) {
              let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (je.instance) return ee(je.instance, Qe, Me && !le.has(ae));
              if (je.onInstanceAvailable) {
                let Re = () => {};
                return je.onInstanceAvailable(((je, ne) => {
                  Re = ee(je, Qe, Me && ne && !le.has(ae))
                })), () => Re()
              }
            },
            YH: function(ee) {
              if (je.instance) return Re(je.instance, ee);
              if (je.onInstanceAvailable) {
                let Qe = () => {};
                return je.onInstanceAvailable((je => {
                  Qe = Re(je, ee)
                })), () => Qe()
              }
            },
            onChange: function(ee) {
              if (je.instance) return Ye(je.instance, ee);
              if (je.onInstanceAvailable) {
                let Qe = () => {};
                return je.onInstanceAvailable((je => {
                  Qe = Ye(je, ee)
                })), () => Qe()
              }
            }
          }, {
            get(ee, Qe) {
              if (!ee[Qe]) throw new Error(`Can't access '${Qe}' through callback proxy. access the instance directly.`);
              return ee[Qe]
            },
            has: (ee, Qe) => void 0 !== ee[Qe],
            set(ee, Qe, je) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Qe) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Ye(ee) {
        return Re(void 0, {
          instance: ee
        })
      }
      return ee.Qk = function(ee) {
        const Qe = new Set;
        for (let le = 0, ae = ee.length; le < ae; le++) {
          const ae = ee[le],
            Re = ae.refId,
            Ye = ae.ref,
            re = je[Re];
          if (re) {
            if ((ae.op & Me.DELETE) === Me.DELETE && Bl.isSchema(ae.previousValue)) {
              const ee = je[ae.previousValue[ne]]?.[Me.DELETE];
              for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe]()
            }
            if (Bl.isSchema(Ye)) {
              if (!Qe.has(Re)) {
                const ee = re?.[Me.REPLACE];
                for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe]()
              }
              if (re.hasOwnProperty(ae.field)) {
                const ee = re[ae.field];
                for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe](ae.value, ae.previousValue)
              }
            } else {
              if ((ae.op & Me.DELETE) === Me.DELETE) {
                if (void 0 !== ae.previousValue) {
                  const ee = re[Me.DELETE];
                  for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe](ae.previousValue, ae.dynamicIndex ?? ae.field)
                }
                if ((ae.op & Me.ADD) === Me.ADD) {
                  const ee = re[Me.ADD];
                  for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe](ae.value, ae.dynamicIndex ?? ae.field)
                }
              } else if ((ae.op & Me.ADD) === Me.ADD && ae.previousValue !== ae.value) {
                const ee = re[Me.ADD];
                for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe](ae.value, ae.dynamicIndex ?? ae.field)
              }
              if (ae.value !== ae.previousValue && (void 0 !== ae.value || void 0 !== ae.previousValue)) {
                const ee = re[Me.REPLACE];
                for (let Qe = ee?.length - 1; Qe >= 0; Qe--) ee[Qe](ae.value, ae.dynamicIndex ?? ae.field)
              }
            }
            Qe.add(Re)
          }
        }
      }, Ye
    }

    function eM(ee, Qe) {
      ee.Qk = Qe
    }
    Zl.encode = function(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const je = ee.context,
        le = new Zl,
        Me = new dl(le),
        ae = je.schemas.get(ee.state.constructor);
      ae > 0 && (le.rootType = ae);
      const Re = new Set,
        ne = {},
        Ye = ee => {
          if (void 0 === ee.extendsId || Re.has(ee.extendsId)) {
            Re.add(ee.id), le.types.push(ee);
            const Qe = ne[ee.id];
            void 0 !== Qe && (delete ne[ee.id], Qe.forEach((ee => Ye(ee))))
          } else void 0 === ne[ee.extendsId] && (ne[ee.extendsId] = []), ne[ee.extendsId].push(ee)
        };
      je.schemas.forEach(((ee, Qe) => {
        const le = new ul;
        le.id = Number(ee);
        const Me = Object.getPrototypeOf(Qe);
        Me !== Bl && (le.extendsId = je.schemas.get(Me));
        const ae = Qe[Symbol.metadata];
        if (ae !== Me[Symbol.metadata]) {
          const ee = ae[ge] ?? -1;
          for (let Qe = 0; Qe <= ee; Qe++) {
            const ee = ae[Qe];
            if (void 0 === ee) continue;
            const Me = ee.name;
            if (!Object.prototype.hasOwnProperty.call(ae, Me)) continue;
            const Re = new Vl;
            let ne;
            if (Re.name = Me, "string" === typeof ee.type) ne = ee.type;
            else if (WQ(ee.type)) {
              const Qe = ee.type.quantized;
              ne = "quantized";
              const je = new El;
              je.min = Qe.min, je.max = Qe.max, je.bits = Qe.bits, je.mode = Qe.wrap ? 1 : 0, Re.quantized = je
            } else {
              let Qe;
              Bl.is(ee.type) ? (ne = "ref", Qe = ee.type) : (ne = Object.keys(ee.type)[0], "string" === typeof ee.type[ne] ? Re.childPrimitive = ee.type[ne] : Qe = ee.type[ne]), Re.referencedType = Qe ? je.getTypeId(Qe) : -1
            }
            Re.type = ne, le.fields.push(Re)
          }
        }
        Ye(le)
      }));
      for (const re in ne) ne[re].forEach((ee => le.types.push(ee)));
      return Me.encodeAll(Qe).slice(0, Qe.offset)
    }, Zl.decode = function(ee, Qe) {
      const je = new Zl;
      new xl(je).decode(ee, Qe);
      const le = new HQ;
      je.types.forEach((ee => {
        const Qe = le.get(ee.extendsId) ?? Bl,
          je = class extends Qe {};
        HQ.register(je), le.add(je, ee.id)
      }), {});
      je.types.forEach((ee => {
        const Qe = le.get(ee.id),
          Me = xQ.initialize(Qe),
          ae = [];
        let Re = ee;
        do {
          ae.push(Re), Re = je.types.find((ee => ee.id === Re.extendsId))
        } while (Re);
        let ne = 0;
        ae.reverse().forEach((ee => {
          ((ee, Qe, je) => {
            Qe.fields.forEach(((Qe, Me) => {
              const ae = je + Me;
              if (void 0 !== Qe.quantized) {
                const je = Qe.quantized;
                xQ.addField(ee, ae, Qe.name, {
                  quantized: JQ({
                    min: je.min,
                    max: je.max,
                    bits: je.bits,
                    mode: 1 === je.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Qe.referencedType) {
                const je = Qe.type,
                  Me = le.get(Qe.referencedType) ?? Qe.childPrimitive;
                "ref" === je ? xQ.addField(ee, ae, Qe.name, Me) : xQ.addField(ee, ae, Qe.name, {
                  [je]: Me
                })
              } else xQ.addField(ee, ae, Qe.name, Qe.type)
            }))
          })(Me, ee, ne), ne += ee.fields.length
        }))
      }));
      const Me = new(le.get(je.rootType || 0));
      return new xl(Me, le)
    }, Zl.makeEncodable = function(ee) {
      const Qe = ee[Symbol.metadata];
      if (!Qe) return ee;
      const je = Qe[ge];
      if (void 0 === je) return ee;
      for (let le = 0; le <= je; le++) {
        const je = Qe[le];
        je && xQ.defineField(ee, Qe, le, je.name, je.type)
      }
      return Object.prototype.hasOwnProperty.call(ee, Ge) && delete ee[Ge], ee
    };
    class QM {
      vK;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ee) {
        this.vK = ee, this.vK.Qk = this.Qk.bind(this)
      }
      get callbacks() {
        return this.vK.root.callbacks
      }
      get state() {
        return this.vK.state
      }
      addCallback(ee, Qe, je) {
        return this.vK.root.addCallback(ee, Qe, je)
      }
      addCallbackOrWaitCollectionAvailable(ee, Qe, je, le) {
        let ae = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Re = () => {};
        const Ye = () => Re(),
          re = ee[Qe];
        if (re && void 0 !== re[ne]) return ae = ae && !1 === this.isTriggering, je === Me.ADD && ae && re.forEach(((ee, Qe) => {
          le(ee, Qe)
        })), this.addCallback(re[ne], je, le);
        {
          let Me;
          return Me = this.addCallback(ee[ne], Qe, ((ee, Qe) => {
            null !== ee && void 0 !== ee && (Me(), Re = this.addCallback(ee[ne], je, le))
          })), Re = Me, Ye
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ee, Qe, je) {
        let le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        le = le && !1 === this.isTriggering;
        const Me = ee[Qe];
        return le && null !== Me && void 0 !== Me && je(Me, void 0), this.addCallback(ee[ne], Qe, je)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ee = arguments.length <= 0 ? void 0 : arguments[0],
            Qe = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ee[ne], Me.REPLACE, Qe)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Me.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Me.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      cL() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Me.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Me.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      YH() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Me.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Me.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ee, Qe, je) {
        let le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ae = ee.constructor[Symbol.metadata];
        je || (je = Object.keys(ae).filter((ee => !isNaN(Number(ee)))).map((ee => ae[ee].name)));
        const Re = () => {
          for (const le of je) {
            const je = ee[le];
            void 0 !== je && (Qe[le] = je)
          }
        };
        return le && Re(), this.addCallback(ee[ne], Me.REPLACE, Re)
      }
      Qk(ee) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Qe = 0, je = ee.length; Qe < je; Qe++) {
          const je = ee[Qe],
            le = je.refId,
            ae = je.ref,
            Re = this.callbacks[le];
          if (Re) {
            if ((je.op & Me.DELETE) === Me.DELETE && Bl.isSchema(je.previousValue)) {
              const ee = je.previousValue[ne],
                Qe = this.callbacks[ee]?.[Me.DELETE];
              if (Qe)
                for (let je = Qe.length - 1; je >= 0; je--) try {
                  Qe[je]()
                } catch (aM) {
                  console.error(aM)
                }
            }
            if (Bl.isSchema(ae)) {
              if (!this.uniqueRefIds.has(le)) {
                const ee = Re[Me.REPLACE];
                if (ee)
                  for (let Qe = ee.length - 1; Qe >= 0; Qe--) try {
                    ee[Qe]()
                  } catch (aM) {
                    console.error(aM)
                  }
              }
              const ee = Re[je.field];
              if (ee)
                for (let Qe = ee.length - 1; Qe >= 0; Qe--) try {
                  ee[Qe](je.value, je.previousValue)
                } catch (aM) {
                  console.error(aM)
                }
            } else {
              const ee = je.dynamicIndex ?? je.field;
              if ((je.op & Me.DELETE) === Me.DELETE) {
                if (void 0 !== je.previousValue) {
                  const Qe = Re[Me.DELETE];
                  if (Qe)
                    for (let le = Qe.length - 1; le >= 0; le--) try {
                      Qe[le](je.previousValue, ee)
                    } catch (aM) {
                      console.error(aM)
                    }
                }
                if ((je.op & Me.ADD) === Me.ADD) {
                  const Qe = Re[Me.ADD];
                  if (Qe)
                    for (let le = Qe.length - 1; le >= 0; le--) try {
                      Qe[le](je.value, ee)
                    } catch (aM) {
                      console.error(aM)
                    }
                }
              } else if ((je.op & Me.ADD) === Me.ADD && je.previousValue !== je.value) {
                const Qe = Re[Me.ADD];
                if (Qe)
                  for (let le = Qe.length - 1; le >= 0; le--) try {
                    Qe[le](je.value, ee)
                  } catch (aM) {
                    console.error(aM)
                  }
              }
              if (je.value !== je.previousValue) {
                const Qe = Re[Me.REPLACE];
                if (Qe)
                  for (let le = Qe.length - 1; le >= 0; le--) try {
                    Qe[le](ee, je.value)
                  } catch (aM) {
                    console.error(aM)
                  }
              }
            }
            this.uniqueRefIds.add(le)
          }
        }
        this.isTriggering = !1
      }
    }
    const jM = {
      get(ee) {
        if (ee instanceof xl) return new QM(ee);
        if ("vK" in ee.Rp) return new QM(ee.Rp.vK);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ee) {
        if (ee instanceof xl) return Dl(ee);
        if ("vK" in ee.Rp) return Dl(ee.Rp.vK);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ee, Qe) => eM(ee, Qe)
    };
    class lM {
      _free = [];
      _factory;
      _maxSize;
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ee, this._maxSize = Qe.maxSize ?? 1 / 0;
        const je = Qe.preallocate ?? 0;
        for (let le = 0; le < je; le++) this._free.push(ee())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ee) {
        Bl.reset(ee), this._free.length < this._maxSize && this._free.push(ee)
      }
      get size() {
        return this._free.length
      }
    }

    function MM(ee) {
      return new lM((() => new ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    SQ("map", {
      constructor: Ml
    }), SQ("array", {
      constructor: jl
    }), SQ("set", {
      constructor: Rl
    }), SQ("collection", {
      constructor: al
    })
  },
  11530: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      __addDisposableResource: () => We,
      __assign: () => ae,
      __asyncDelegator: () => Fe,
      __asyncGenerator: () => Ge,
      __asyncValues: () => ge,
      __await: () => he,
      __awaiter: () => we,
      __classPrivateFieldGet: () => Ue,
      __classPrivateFieldIn: () => Je,
      __classPrivateFieldSet: () => qe,
      __createBinding: () => Ne,
      __decorate: () => ne,
      __disposeResources: () => ye,
      __esDecorate: () => re,
      __exportStar: () => Pe,
      __extends: () => Me,
      __generator: () => fe,
      __importDefault: () => Te,
      __importStar: () => Le,
      __makeTemplateObject: () => te,
      __metadata: () => Ae,
      __param: () => Ye,
      __propKey: () => Ke,
      __read: () => pe,
      __rest: () => Re,
      __rewriteRelativeImportExtension: () => Ie,
      __runInitializers: () => oe,
      __setFunctionName: () => ie,
      __spread: () => ce,
      __spreadArray: () => Se,
      __spreadArrays: () => ve,
      __values: () => me,
      default: () => He
    });
    var le = function(ee, Qe) {
      return le = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ee, Qe) {
        ee.__proto__ = Qe
      } || function(ee, Qe) {
        for (var je in Qe) Object.prototype.hasOwnProperty.call(Qe, je) && (ee[je] = Qe[je])
      }, le(ee, Qe)
    };

    function Me(ee, Qe) {
      if ("function" !== typeof Qe && null !== Qe) throw new TypeError("Class extends value " + String(Qe) + " is not a constructor or null");

      function je() {
        this.constructor = ee
      }
      le(ee, Qe), ee.prototype = null === Qe ? Object.create(Qe) : (je.prototype = Qe.prototype, new je)
    }
    var ae = function() {
      return ae = Object.assign || function(ee) {
        for (var Qe, je = 1, le = arguments.length; je < le; je++)
          for (var Me in Qe = arguments[je]) Object.prototype.hasOwnProperty.call(Qe, Me) && (ee[Me] = Qe[Me]);
        return ee
      }, ae.apply(this, arguments)
    };

    function Re(ee, Qe) {
      var je = {};
      for (var le in ee) Object.prototype.hasOwnProperty.call(ee, le) && Qe.indexOf(le) < 0 && (je[le] = ee[le]);
      if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
        var Me = 0;
        for (le = Object.getOwnPropertySymbols(ee); Me < le.length; Me++) Qe.indexOf(le[Me]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, le[Me]) && (je[le[Me]] = ee[le[Me]])
      }
      return je
    }

    function ne(ee, Qe, je, le) {
      var Me, ae = arguments.length,
        Re = ae < 3 ? Qe : null === le ? le = Object.getOwnPropertyDescriptor(Qe, je) : le;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Re = Reflect.decorate(ee, Qe, je, le);
      else
        for (var ne = ee.length - 1; ne >= 0; ne--)(Me = ee[ne]) && (Re = (ae < 3 ? Me(Re) : ae > 3 ? Me(Qe, je, Re) : Me(Qe, je)) || Re);
      return ae > 3 && Re && Object.defineProperty(Qe, je, Re), Re
    }

    function Ye(ee, Qe) {
      return function(je, le) {
        Qe(je, le, ee)
      }
    }

    function re(ee, Qe, je, le, Me, ae) {
      function Re(ee) {
        if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
        return ee
      }
      for (var ne, Ye = le.kind, re = "getter" === Ye ? "get" : "setter" === Ye ? "set" : "value", oe = !Qe && ee ? le.static ? ee : ee.prototype : null, Ke = Qe || (oe ? Object.getOwnPropertyDescriptor(oe, le.name) : {}), ie = !1, Ae = je.length - 1; Ae >= 0; Ae--) {
        var we = {};
        for (var fe in le) we[fe] = "access" === fe ? {} : le[fe];
        for (var fe in le.access) we.access[fe] = le.access[fe];
        we.addInitializer = function(ee) {
          if (ie) throw new TypeError("Cannot add initializers after decoration has completed");
          ae.push(Re(ee || null))
        };
        var Ne = (0, je[Ae])("accessor" === Ye ? {
          get: Ke.get,
          set: Ke.set
        } : Ke[re], we);
        if ("accessor" === Ye) {
          if (void 0 === Ne) continue;
          if (null === Ne || "object" !== typeof Ne) throw new TypeError("Object expected");
          (ne = Re(Ne.get)) && (Ke.get = ne), (ne = Re(Ne.set)) && (Ke.set = ne), (ne = Re(Ne.init)) && Me.unshift(ne)
        } else(ne = Re(Ne)) && ("field" === Ye ? Me.unshift(ne) : Ke[re] = ne)
      }
      oe && Object.defineProperty(oe, le.name, Ke), ie = !0
    }

    function oe(ee, Qe, je) {
      for (var le = arguments.length > 2, Me = 0; Me < Qe.length; Me++) je = le ? Qe[Me].call(ee, je) : Qe[Me].call(ee);
      return le ? je : void 0
    }

    function Ke(ee) {
      return "symbol" === typeof ee ? ee : "".concat(ee)
    }

    function ie(ee, Qe, je) {
      return "symbol" === typeof Qe && (Qe = Qe.description ? "[".concat(Qe.description, "]") : ""), Object.defineProperty(ee, "name", {
        configurable: !0,
        value: je ? "".concat(je, " ", Qe) : Qe
      })
    }

    function Ae(ee, Qe) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ee, Qe)
    }

    function we(ee, Qe, je, le) {
      return new(je || (je = Promise))((function(Me, ae) {
        function Re(ee) {
          try {
            Ye(le.next(ee))
          } catch (Qe) {
            ae(Qe)
          }
        }

        function ne(ee) {
          try {
            Ye(le.throw(ee))
          } catch (Qe) {
            ae(Qe)
          }
        }

        function Ye(ee) {
          var Qe;
          ee.done ? Me(ee.value) : (Qe = ee.value, Qe instanceof je ? Qe : new je((function(ee) {
            ee(Qe)
          }))).then(Re, ne)
        }
        Ye((le = le.apply(ee, Qe || [])).next())
      }))
    }

    function fe(ee, Qe) {
      var je, le, Me, ae = {
          label: 0,
          sent: function() {
            if (1 & Me[0]) throw Me[1];
            return Me[1]
          },
          trys: [],
          ops: []
        },
        Re = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Re.next = ne(0), Re.throw = ne(1), Re.return = ne(2), "function" === typeof Symbol && (Re[Symbol.iterator] = function() {
        return this
      }), Re;

      function ne(ne) {
        return function(Ye) {
          return function(ne) {
            if (je) throw new TypeError("Generator is already executing.");
            for (; Re && (Re = 0, ne[0] && (ae = 0)), ae;) try {
              if (je = 1, le && (Me = 2 & ne[0] ? le.return : ne[0] ? le.throw || ((Me = le.return) && Me.call(le), 0) : le.next) && !(Me = Me.call(le, ne[1])).done) return Me;
              switch (le = 0, Me && (ne = [2 & ne[0], Me.value]), ne[0]) {
                case 0:
                case 1:
                  Me = ne;
                  break;
                case 4:
                  return ae.label++, {
                    value: ne[1],
                    done: !1
                  };
                case 5:
                  ae.label++, le = ne[1], ne = [0];
                  continue;
                case 7:
                  ne = ae.ops.pop(), ae.trys.pop();
                  continue;
                default:
                  if (!(Me = (Me = ae.trys).length > 0 && Me[Me.length - 1]) && (6 === ne[0] || 2 === ne[0])) {
                    ae = 0;
                    continue
                  }
                  if (3 === ne[0] && (!Me || ne[1] > Me[0] && ne[1] < Me[3])) {
                    ae.label = ne[1];
                    break
                  }
                  if (6 === ne[0] && ae.label < Me[1]) {
                    ae.label = Me[1], Me = ne;
                    break
                  }
                  if (Me && ae.label < Me[2]) {
                    ae.label = Me[2], ae.ops.push(ne);
                    break
                  }
                  Me[2] && ae.ops.pop(), ae.trys.pop();
                  continue
              }
              ne = Qe.call(ee, ae)
            } catch (Ye) {
              ne = [6, Ye], le = 0
            } finally {
              je = Me = 0
            }
            if (5 & ne[0]) throw ne[1];
            return {
              value: ne[0] ? ne[1] : void 0,
              done: !0
            }
          }([ne, Ye])
        }
      }
    }
    var Ne = Object.create ? function(ee, Qe, je, le) {
      void 0 === le && (le = je);
      var Me = Object.getOwnPropertyDescriptor(Qe, je);
      Me && !("get" in Me ? !Qe.__esModule : Me.writable || Me.configurable) || (Me = {
        enumerable: !0,
        get: function() {
          return Qe[je]
        }
      }), Object.defineProperty(ee, le, Me)
    } : function(ee, Qe, je, le) {
      void 0 === le && (le = je), ee[le] = Qe[je]
    };

    function Pe(ee, Qe) {
      for (var je in ee) "default" === je || Object.prototype.hasOwnProperty.call(Qe, je) || Ne(Qe, ee, je)
    }

    function me(ee) {
      var Qe = "function" === typeof Symbol && Symbol.iterator,
        je = Qe && ee[Qe],
        le = 0;
      if (je) return je.call(ee);
      if (ee && "number" === typeof ee.length) return {
        next: function() {
          return ee && le >= ee.length && (ee = void 0), {
            value: ee && ee[le++],
            done: !ee
          }
        }
      };
      throw new TypeError(Qe ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function pe(ee, Qe) {
      var je = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!je) return ee;
      var le, Me, ae = je.call(ee),
        Re = [];
      try {
        for (;
          (void 0 === Qe || Qe-- > 0) && !(le = ae.next()).done;) Re.push(le.value)
      } catch (ne) {
        Me = {
          error: ne
        }
      } finally {
        try {
          le && !le.done && (je = ae.return) && je.call(ae)
        } finally {
          if (Me) throw Me.error
        }
      }
      return Re
    }

    function ce() {
      for (var ee = [], Qe = 0; Qe < arguments.length; Qe++) ee = ee.concat(pe(arguments[Qe]));
      return ee
    }

    function ve() {
      for (var ee = 0, Qe = 0, je = arguments.length; Qe < je; Qe++) ee += arguments[Qe].length;
      var le = Array(ee),
        Me = 0;
      for (Qe = 0; Qe < je; Qe++)
        for (var ae = arguments[Qe], Re = 0, ne = ae.length; Re < ne; Re++, Me++) le[Me] = ae[Re];
      return le
    }

    function Se(ee, Qe, je) {
      if (je || 2 === arguments.length)
        for (var le, Me = 0, ae = Qe.length; Me < ae; Me++) !le && Me in Qe || (le || (le = Array.prototype.slice.call(Qe, 0, Me)), le[Me] = Qe[Me]);
      return ee.concat(le || Array.prototype.slice.call(Qe))
    }

    function he(ee) {
      return this instanceof he ? (this.v = ee, this) : new he(ee)
    }

    function Ge(ee, Qe, je) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var le, Me = je.apply(ee, Qe || []),
        ae = [];
      return le = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Re("next"), Re("throw"), Re("return", (function(ee) {
        return function(Qe) {
          return Promise.resolve(Qe).then(ee, re)
        }
      })), le[Symbol.asyncIterator] = function() {
        return this
      }, le;

      function Re(ee, Qe) {
        Me[ee] && (le[ee] = function(Qe) {
          return new Promise((function(je, le) {
            ae.push([ee, Qe, je, le]) > 1 || ne(ee, Qe)
          }))
        }, Qe && (le[ee] = Qe(le[ee])))
      }

      function ne(ee, Qe) {
        try {
          (je = Me[ee](Qe)).value instanceof he ? Promise.resolve(je.value.v).then(Ye, re) : oe(ae[0][2], je)
        } catch (le) {
          oe(ae[0][3], le)
        }
        var je
      }

      function Ye(ee) {
        ne("next", ee)
      }

      function re(ee) {
        ne("throw", ee)
      }

      function oe(ee, Qe) {
        ee(Qe), ae.shift(), ae.length && ne(ae[0][0], ae[0][1])
      }
    }

    function Fe(ee) {
      var Qe, je;
      return Qe = {}, le("next"), le("throw", (function(ee) {
        throw ee
      })), le("return"), Qe[Symbol.iterator] = function() {
        return this
      }, Qe;

      function le(le, Me) {
        Qe[le] = ee[le] ? function(Qe) {
          return (je = !je) ? {
            value: he(ee[le](Qe)),
            done: !1
          } : Me ? Me(Qe) : Qe
        } : Me
      }
    }

    function ge(ee) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Qe, je = ee[Symbol.asyncIterator];
      return je ? je.call(ee) : (ee = me(ee), Qe = {}, le("next"), le("throw"), le("return"), Qe[Symbol.asyncIterator] = function() {
        return this
      }, Qe);

      function le(je) {
        Qe[je] = ee[je] && function(Qe) {
          return new Promise((function(le, Me) {
            (function(ee, Qe, je, le) {
              Promise.resolve(le).then((function(Qe) {
                ee({
                  value: Qe,
                  done: je
                })
              }), Qe)
            })(le, Me, (Qe = ee[je](Qe)).done, Qe.value)
          }))
        }
      }
    }

    function te(ee, Qe) {
      return Object.defineProperty ? Object.defineProperty(ee, "raw", {
        value: Qe
      }) : ee.raw = Qe, ee
    }
    var Be = Object.create ? function(ee, Qe) {
        Object.defineProperty(ee, "default", {
          enumerable: !0,
          value: Qe
        })
      } : function(ee, Qe) {
        ee.default = Qe
      },
      ze = function(ee) {
        return ze = Object.getOwnPropertyNames || function(ee) {
          var Qe = [];
          for (var je in ee) Object.prototype.hasOwnProperty.call(ee, je) && (Qe[Qe.length] = je);
          return Qe
        }, ze(ee)
      };

    function Le(ee) {
      if (ee && ee.__esModule) return ee;
      var Qe = {};
      if (null != ee)
        for (var je = ze(ee), le = 0; le < je.length; le++) "default" !== je[le] && Ne(Qe, ee, je[le]);
      return Be(Qe, ee), Qe
    }

    function Te(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function Ue(ee, Qe, je, le) {
      if ("a" === je && !le) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Qe ? ee !== Qe || !le : !Qe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === je ? le : "a" === je ? le.call(ee) : le ? le.value : Qe.get(ee)
    }

    function qe(ee, Qe, je, le, Me) {
      if ("m" === le) throw new TypeError("Private method is not writable");
      if ("a" === le && !Me) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Qe ? ee !== Qe || !Me : !Qe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === le ? Me.call(ee, je) : Me ? Me.value = je : Qe.set(ee, je), je
    }

    function Je(ee, Qe) {
      if (null === Qe || "object" !== typeof Qe && "function" !== typeof Qe) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ee ? Qe === ee : ee.has(Qe)
    }

    function We(ee, Qe, je) {
      if (null !== Qe && void 0 !== Qe) {
        if ("object" !== typeof Qe && "function" !== typeof Qe) throw new TypeError("Object expected.");
        var le, Me;
        if (je) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          le = Qe[Symbol.asyncDispose]
        }
        if (void 0 === le) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          le = Qe[Symbol.dispose], je && (Me = le)
        }
        if ("function" !== typeof le) throw new TypeError("Object not disposable.");
        Me && (le = function() {
          try {
            Me.call(this)
          } catch (ee) {
            return Promise.reject(ee)
          }
        }), ee.stack.push({
          value: Qe,
          dispose: le,
          async: je
        })
      } else je && ee.stack.push({
        async: !0
      });
      return Qe
    }
    var Ce = "function" === typeof SuppressedError ? SuppressedError : function(ee, Qe, je) {
      var le = new Error(je);
      return le.name = "SuppressedError", le.error = ee, le.suppressed = Qe, le
    };

    function ye(ee) {
      function Qe(Qe) {
        ee.error = ee.hasError ? new Ce(Qe, ee.error, "An error was suppressed during disposal.") : Qe, ee.hasError = !0
      }
      var je, le = 0;
      return function Me() {
        for (; je = ee.stack.pop();) try {
          if (!je.async && 1 === le) return le = 0, ee.stack.push(je), Promise.resolve().then(Me);
          if (je.dispose) {
            var ae = je.dispose.call(je.value);
            if (je.async) return le |= 2, Promise.resolve(ae).then(Me, (function(ee) {
              return Qe(ee), Me()
            }))
          } else le |= 1
        } catch (Re) {
          Qe(Re)
        }
        if (1 === le) return ee.hasError ? Promise.reject(ee.error) : Promise.resolve();
        if (ee.hasError) throw ee.error
      }()
    }

    function Ie(ee, Qe) {
      return "string" === typeof ee && /^\.\.?\//.test(ee) ? ee.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ee, je, le, Me, ae) {
        return je ? Qe ? ".jsx" : ".js" : !le || Me && ae ? le + Me + "." + ae.toLowerCase() + "js" : ee
      })) : ee
    }
    const He = {
      __extends: Me,
      __assign: ae,
      __rest: Re,
      __decorate: ne,
      __param: Ye,
      __esDecorate: re,
      __runInitializers: oe,
      __propKey: Ke,
      __setFunctionName: ie,
      __metadata: Ae,
      __awaiter: we,
      __generator: fe,
      __createBinding: Ne,
      __exportStar: Pe,
      __values: me,
      __read: pe,
      __spread: ce,
      __spreadArrays: ve,
      __spreadArray: Se,
      __await: he,
      __asyncGenerator: Ge,
      __asyncDelegator: Fe,
      __asyncValues: ge,
      __makeTemplateObject: te,
      __importStar: Le,
      __importDefault: Te,
      __classPrivateFieldGet: Ue,
      __classPrivateFieldSet: qe,
      __classPrivateFieldIn: Je,
      __addDisposableResource: We,
      __disposeResources: ye,
      __rewriteRelativeImportExtension: Ie
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);