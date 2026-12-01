export const id = 218;
export const ids = [218];
export const modules = {
  10685: (ee, Me) => {
    Me.discordURLBuilder = function(ee) {
      var Me;
      const Pe = (null === (Me = null === window || void 0 === window ? void 0 : window.location) || void 0 === Me ? void 0 : Me.hostname) || "localhost",
        Be = ee.hostname.split("."),
        fe = !ee.hostname.includes("trycloudflare.com") && !ee.hostname.includes("discordsays.com") && Be.length > 2 ? `/${Be[0]}` : "";
      return ee.pathname.startsWith("/.proxy") ? `${ee.protocol}//${Pe}${fe}${ee.pathname}${ee.search}` : `${ee.protocol}//${Pe}/.proxy/colyseus${fe}${ee.pathname}${ee.search}`
    }
  },
  10673: (ee, Me, Pe) => {
    var Be, fe, Ee, Ne, Qe = Pe(10600),
      Fe = Pe(10676),
      ge = Pe(10644);
    Be = new WeakMap, fe = new WeakMap, Ee = new WeakMap, Ne = new WeakMap, Me.Auth = class {
      constructor(ee) {
        this.http = ee, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Be.set(this, !1), fe.set(this, void 0), Ee.set(this, void 0), Ne.set(this, ge.createNanoEvents()), Fe.getItem(this.settings.key, (ee => this.token = ee))
      }
      set token(ee) {
        this.http.authToken = ee
      }
      get token() {
        return this.http.authToken
      }
      onChange(ee) {
        const Me = Qe.__classPrivateFieldGet(this, Ne, "f").on("change", ee);
        return Qe.__classPrivateFieldGet(this, Be, "f") || Qe.__classPrivateFieldSet(this, fe, new Promise(((ee, Me) => {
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
        })), "f"), Qe.__classPrivateFieldSet(this, Be, !0, "f"), Me
      }
      getUserData() {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ee, Me, Pe) {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          const Be = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ee,
              password: Me,
              options: Pe
            }
          })).data;
          return this.emitChange(Be), Be
        }))
      }
      signInWithEmailAndPassword(ee, Me) {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          const Pe = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ee,
              password: Me
            }
          })).data;
          return this.emitChange(Pe), Pe
        }))
      }
      signInAnonymously(ee) {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          const Me = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ee
            }
          })).data;
          return this.emitChange(Me), Me
        }))
      }
      sendPasswordResetEmail(ee) {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ee
            }
          })).data
        }))
      }
      signInWithProvider(ee) {
        return Qe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Pe, Be) => {
            const fe = Me.width || 480,
              Ne = Me.height || 768,
              Fe = this.token ? `?token=${this.token}` : "",
              ge = `Login with ${ee[0].toUpperCase()+ee.substring(1)}`,
              Ue = this.http.client.getHttpEndpoint(`${Me.prefix||`${this.settings.path}/provider`}/${ee}${Fe}`),
              Ke = screen.width / 2 - fe / 2,
              ke = screen.height / 2 - Ne / 2;
            Qe.__classPrivateFieldSet(this, Ee, window.open(Ue, ge, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + fe + ", height=" + Ne + ", top=" + ke + ", left=" + Ke), "f");
            const ie = ee => {
                void 0 === ee.data.user && void 0 === ee.data.token || (clearInterval(de), Qe.__classPrivateFieldGet(this, Ee, "f").close(), Qe.__classPrivateFieldSet(this, Ee, void 0, "f"), window.removeEventListener("message", ie), void 0 !== ee.data.error ? Be(ee.data.error) : (Pe(ee.data), this.emitChange(ee.data)))
              },
              de = setInterval((() => {
                Qe.__classPrivateFieldGet(this, Ee, "f") && !Qe.__classPrivateFieldGet(this, Ee, "f").closed || (Qe.__classPrivateFieldSet(this, Ee, void 0, "f"), Be("Le"), window.removeEventListener("message", ie))
              }), 200);
            window.addEventListener("message", ie)
          }))
        }))
      }
      signOut() {
        return Qe.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ee) {
        void 0 !== ee.token && (this.token = ee.token, null === ee.token ? Fe.removeItem(this.settings.key) : Fe.setItem(this.settings.key, ee.token)), Qe.__classPrivateFieldGet(this, Ne, "f").emit("change", ee)
      }
    }
  },
  10596: (ee, Me, Pe) => {
    var Be, fe = Pe(10600),
      Ee = Pe(10609),
      Ne = Pe(10613),
      Qe = Pe(10662),
      Fe = Pe(10673),
      ge = Pe(10685);
    class Ue extends Error {
      constructor(ee, Me) {
        super(ee), this.code = Me, this.name = "MatchMakeError", Object.setPrototypeOf(this, Ue.prototype)
      }
    }
    const Ke = "undefined" !== typeof window && "undefined" !== typeof(null === (Be = null === window || void 0 === window ? void 0 : window.location) || void 0 === Be ? void 0 : Be.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ke,
          Me = arguments.length > 1 ? arguments[1] : void 0;
        var Pe, Be;
        if ("string" === typeof ee) {
          const Me = ee.startsWith("/") ? new URL(ee, Ke) : new URL(ee),
            Pe = "https:" === Me.protocol || "wss:" === Me.protocol,
            Be = Number(Me.port || (Pe ? 443 : 80));
          this.settings = {
            hostname: Me.hostname,
            pathname: Me.pathname,
            port: Be,
            secure: Pe,
            searchParams: Me.searchParams.toString() || void 0
          }
        } else void 0 === ee.port && (ee.port = ee.secure ? 443 : 80), void 0 === ee.pathname && (ee.pathname = ""), this.settings = ee;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Qe.HTTP(this, (null === Me || void 0 === Me ? void 0 : Me.headers) || {}), this.auth = new Fe.Auth(this.http), this.urlBuilder = null === Me || void 0 === Me ? void 0 : Me.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Be = null === (Pe = null === window || void 0 === window ? void 0 : window.location) || void 0 === Pe ? void 0 : Pe.hostname) || void 0 === Be ? void 0 : Be.includes("discordsays.com")) && (this.urlBuilder = ge.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ee) {
        return fe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ee, Me, Pe)
        }))
      }
      create(ee) {
        return fe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ee, Me, Pe)
        }))
      }
      join(ee) {
        return fe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ee, Me, Pe)
        }))
      }
      joinById(ee) {
        return fe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ee, Me, Pe)
        }))
      }
      reconnect(ee, Me) {
        return fe.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ee && "string" === typeof Me) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Pe, Be] = ee.split(":");
          if (!Pe || !Be) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Pe, {
            reconnectionToken: Be
          }, Me)
        }))
      }
      consumeSeatReservation(ee, Me, Pe) {
        return fe.__awaiter(this, void 0, void 0, (function*() {
          const Be = this.createRoom(ee.room.name, Me);
          Be.roomId = ee.room.roomId, Be.sessionId = ee.sessionId;
          const Ne = {
            sessionId: Be.sessionId
          };
          ee.reconnectionToken && (Ne.reconnectionToken = ee.reconnectionToken);
          const Qe = Pe || Be;
          return Be.connect(this.buildEndpoint(ee.room, Ne, ee.protocol), ee.devMode && (() => fe.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Be.roomId}'...`);
            let Pe = 0;
            const Ee = () => fe.__awaiter(this, void 0, void 0, (function*() {
              Pe++;
              try {
                yield this.consumeSeatReservation(ee, Me, Qe), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Be.roomId}'`)
              } catch (fe) {
                Pe < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Pe} out of 8)`), setTimeout(Ee, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Ee, 2e3)
          }))), Qe, ee, this.http.headers), new Promise(((ee, Me) => {
            const Pe = (ee, Pe) => Me(new Ee.ServerError(ee, Pe));
            Qe.onError.once(Pe), Qe.onJoin.once((() => {
              Qe.onError.remove(Pe), setTimeout((() => {
                try {
                  const ee = [34, 106, 12, 125, 51, 244, 144, 127, 70, 82, 188, 234, 121, 230, 162, 104, 240, 28, 193, 176];
                  ee && Qe.HA(128, new Uint8Array(ee))
                } catch {}
              }), 3e3), ee(Qe)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ee, Me) {
        return fe.__awaiter(this, arguments, void 0, (function*(ee, Me) {
          let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Be = arguments.length > 3 ? arguments[3] : void 0,
            fe = arguments.length > 4 ? arguments[4] : void 0;
          const Ee = (yield this.http.post(`matchmake/${ee}/${Me}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Pe)
          })).data;
          if (Ee.error) throw new Ue(Ee.error, Ee.code);
          return "reconnect" === ee && (Ee.reconnectionToken = Pe.reconnectionToken), yield this.consumeSeatReservation(Ee, Be, fe)
        }))
      }
      createRoom(ee, Me) {
        return new Ne.Qk(ee, Me)
      }
      buildEndpoint(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Be = this.settings.searchParams || "";
        this.http.authToken && (Me._authToken = this.http.authToken);
        for (const Ne in Me) Me.hasOwnProperty(Ne) && (Be += (Be ? "&" : "") + `${Ne}=${Me[Ne]}`);
        "h3" === Pe && (Pe = "http");
        let fe = this.settings.secure ? `${Pe}s://` : `${Pe}://`;
        ee.publicAddress ? fe += `${ee.publicAddress}` : fe += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Ee = `${fe}/${ee.processId}/${ee.roomId}?${Be}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Ee)) : Ee
      }
      getHttpEndpoint() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Me = ee.startsWith("/") ? ee : `/${ee}`;
        let Pe = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Me}`;
        return this.settings.searchParams && (Pe += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Pe)) : Pe
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ke.VERSION = "0.16.22", Me.Client = ke, Me.MatchMakeError = Ue
  },
  10622: (ee, Me, Pe) => {
    var Be = Pe(10624),
      fe = Pe(10630);
    Me.Connection = class {
      constructor(ee) {
        if (this.events = {}, "h3" === ee) this.transport = new Be.H3TransportTransport(this.events);
        else this.transport = new fe.WebSocketTransport(this.events)
      }
      connect(ee, Me) {
        this.transport.connect.call(this.transport, ee, Me)
      }
      send(ee) {
        this.transport.send(ee)
      }
      sendUnreliable(ee) {
        this.transport.sendUnreliable(ee)
      }
      close(ee, Me) {
        this.transport.close(ee, Me)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10662: (ee, Me, Pe) => {
    var Be = Pe(10609);

    function fe(ee) {
      var Me = Object.create(null);
      return ee && Object.keys(ee).forEach((function(Pe) {
        if ("default" !== Pe) {
          var Be = Object.getOwnPropertyDescriptor(ee, Pe);
          Object.defineProperty(Me, Pe, Be.get ? Be : {
            enumerable: !0,
            get: function() {
              return ee[Pe]
            }
          })
        }
      })), Me.default = ee, Object.freeze(Me)
    }
    var Ee = fe(Pe(10665));
    Me.HTTP = class {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ee, this.headers = Me
      }
      get(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ee, Me)
      }
      post(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ee, Me)
      }
      del(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ee, Me)
      }
      put(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ee, Me)
      }
      request(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Ee[ee](this.client.getHttpEndpoint(Me), this.getOptions(Pe)).catch((ee => {
          var Me;
          if (ee.aborted) throw new Be.AbortError("Request aborted");
          const Pe = ee.statusCode,
            fe = (null === (Me = ee.data) || void 0 === Me ? void 0 : Me.error) || ee.statusMessage || ee.message;
          if (!Pe && !fe) throw ee;
          throw new Be.ServerError(Pe, fe)
        }))
      }
      getOptions(ee) {
        return ee.headers = Object.assign({}, this.headers, ee.headers), this.authToken && (ee.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ee.withCredentials = !0), ee
      }
    }
  },
  10638: (ee, Me) => {
    var Pe, Be;
    Me.Protocol = void 0, (Pe = Me.Protocol || (Me.Protocol = {}))[Pe.HANDSHAKE = 9] = "HANDSHAKE", Pe[Pe.JOIN_ROOM = 10] = "JOIN_ROOM", Pe[Pe.ERROR = 11] = "ERROR", Pe[Pe.LEAVE_ROOM = 12] = "LEAVE_ROOM", Pe[Pe.ROOM_DATA = 13] = "ROOM_DATA", Pe[Pe.ROOM_STATE = 14] = "ROOM_STATE", Pe[Pe.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Pe[Pe.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Pe[Pe.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Me.ErrorCode = void 0, (Be = Me.ErrorCode || (Me.ErrorCode = {}))[Be.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Be[Be.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Be[Be.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Be[Be.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Be[Be.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Be[Be.AUTH_FAILED = 4215] = "AUTH_FAILED", Be[Be.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10613: (ee, Me, Pe) => {
    var Be = Pe(10622),
      fe = Pe(10638),
      Ee = Pe(10640),
      Ne = Pe(10644),
      Qe = Pe(10650),
      Fe = Pe(10628),
      ge = Pe(10654),
      Ue = Pe(10609),
      Ke = Pe(10659);
    class ke {
      constructor(ee, Me) {
        this.onStateChange = Qe.createSignal(), this.onError = Qe.createSignal(), this.mD = Qe.createSignal(), this.onJoin = Qe.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Ne.createNanoEvents(), this.roomId = null, this.name = ee, this.packr = new Ke.Packr, this.packr.encode(void 0), Me && (this.xZ = new(Ee.getSerializer("schema")), this.rootSchema = Me, this.xZ.state = new Me), this.onError(((ee, Me) => {
          var Pe;
          return null === (Pe = console.warn) || void 0 === Pe ? void 0 : Pe.call(console, `colyseus.js - onError => (${ee}) ${Me}`)
        })), this.mD((() => this.YO()))
      }
      connect(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          fe = arguments.length > 3 ? arguments[3] : void 0,
          Ee = arguments.length > 4 ? arguments[4] : void 0;
        const Ne = new Be.Connection(fe.protocol);
        if (Pe.connection = Ne, Ne.events.onmessage = ke.prototype.onMessageCallback.bind(Pe), Ne.events.onclose = function(ee) {
            var Be;
            if (!Pe.hasJoined) return null === (Be = console.warn) || void 0 === Be || Be.call(console, `Room connection was closed unexpectedly (${ee.code}): ${ee.reason}`), void Pe.onError.invoke(ee.code, ee.reason);
            ee.code === Ue.CloseCode.DEVMODE_RESTART && Me ? Me() : (Pe.mD.invoke(ee.code, ee.reason), Pe.destroy())
          }, Ne.events.onerror = function(ee) {
            var Me;
            null === (Me = console.warn) || void 0 === Me || Me.call(console, `Room, onError (${ee.code}): ${ee.reason}`), Pe.onError.invoke(ee.code, ee.reason)
          }, "h3" === fe.protocol) {
          const Me = new URL(ee);
          Ne.connect(Me.origin, fe)
        } else Ne.connect(ee, Ee)
      }
      leave() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Me => {
          this.mD((ee => Me(ee))), this.connection ? ee ? (this.packr.buffer[0] = fe.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.mD.invoke(Ue.CloseCode.CONSENTED)
        }))
      }
      WO(ee, Me) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ee), Me)
      }
      send(ee, Me) {
        const Pe = {
          offset: 1
        };
        this.packr.buffer[0] = fe.Protocol.ROOM_DATA, "string" === typeof ee ? Fe.encode.string(this.packr.buffer, ee, Pe) : Fe.encode.number(this.packr.buffer, ee, Pe), this.packr.position = 0;
        const Be = void 0 !== Me ? this.packr.pack(Me, 2048 + Pe.offset) : this.packr.buffer.subarray(0, Pe.offset);
        this.connection.send(Be)
      }
      sendUnreliable(ee, Me) {
        const Pe = {
          offset: 1
        };
        this.packr.buffer[0] = fe.Protocol.ROOM_DATA, "string" === typeof ee ? Fe.encode.string(this.packr.buffer, ee, Pe) : Fe.encode.number(this.packr.buffer, ee, Pe), this.packr.position = 0;
        const Be = void 0 !== Me ? this.packr.pack(Me, 2048 + Pe.offset) : this.packr.buffer.subarray(0, Pe.offset);
        this.connection.sendUnreliable(Be)
      }
      HA(ee, Me) {
        const Pe = {
          offset: 1
        };
        if (this.packr.buffer[0] = fe.Protocol.ROOM_DATA_BYTES, "string" === typeof ee ? Fe.encode.string(this.packr.buffer, ee, Pe) : Fe.encode.number(this.packr.buffer, ee, Pe), Me.byteLength + Pe.offset > this.packr.buffer.byteLength) {
          const ee = new Uint8Array(Pe.offset + Me.byteLength);
          ee.set(this.packr.buffer), this.packr.useBuffer(ee)
        }
        this.packr.buffer.set(Me, Pe.offset), this.connection.send(this.packr.buffer.subarray(0, Pe.offset + Me.byteLength))
      }
      get state() {
        return this.xZ.getState()
      }
      YO() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.mD.clear(), this.onMessageHandlers.events = {}, this.xZ instanceof ge.ZC && (this.xZ.fK.root.callbacks = {})
      }
      onMessageCallback(ee) {
        const Me = new Uint8Array(ee.data),
          Pe = {
            offset: 1
          },
          Be = Me[0];
        if (Be === fe.Protocol.JOIN_ROOM) {
          const ee = Fe.decode.utf8Read(Me, Pe, Me[Pe.offset++]);
          if (this.serializerId = Fe.decode.utf8Read(Me, Pe, Me[Pe.offset++]), !this.xZ) {
            const ee = Ee.getSerializer(this.serializerId);
            this.xZ = new ee
          }
          Me.byteLength > Pe.offset && this.xZ.handshake && this.xZ.handshake(Me, Pe), this.reconnectionToken = `${this.roomId}:${ee}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = fe.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Be === fe.Protocol.ERROR) {
          const ee = Fe.decode.number(Me, Pe),
            Be = Fe.decode.string(Me, Pe);
          this.onError.invoke(ee, Be)
        } else if (Be === fe.Protocol.LEAVE_ROOM) this.leave();
        else if (Be === fe.Protocol.ROOM_STATE) this.xZ.setState(Me, Pe), this.onStateChange.invoke(this.xZ.getState());
        else if (Be === fe.Protocol.ROOM_STATE_PATCH) this.xZ.patch(Me, Pe), this.onStateChange.invoke(this.xZ.getState());
        else if (Be === fe.Protocol.ROOM_DATA) {
          const ee = Fe.decode.stringCheck(Me, Pe) ? Fe.decode.string(Me, Pe) : Fe.decode.number(Me, Pe),
            Be = Me.byteLength > Pe.offset ? Ke.unpack(Me, {
              start: Pe.offset
            }) : void 0;
          this.dispatchMessage(ee, Be)
        } else if (Be === fe.Protocol.ROOM_DATA_BYTES) {
          const ee = Fe.decode.stringCheck(Me, Pe) ? Fe.decode.string(Me, Pe) : Fe.decode.number(Me, Pe);
          this.dispatchMessage(ee, Me.subarray(Pe.offset))
        }
      }
      dispatchMessage(ee, Me) {
        var Pe;
        const Be = this.getMessageHandlerKey(ee);
        this.onMessageHandlers.events[Be] ? this.onMessageHandlers.emit(Be, Me) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ee, Me) : null === (Pe = console.warn) || void 0 === Pe || Pe.call(console, `colyseus.js: onMessage() not registered for type '${ee}'.`)
      }
      destroy() {
        this.xZ && this.xZ.teardown()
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
    Me.Qk = ke
  },
  10676: (ee, Me, Pe) => {
    var Be = Pe(10600);
    let fe;

    function Ee() {
      if (!fe) try {
        fe = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ee) {}
      return fe || "undefined" === typeof globalThis.indexedDB || (fe = new Ne), fe || (fe = {
        cache: {},
        setItem: function(ee, Me) {
          this.cache[ee] = Me
        },
        getItem: function(ee) {
          this.cache[ee]
        },
        removeItem: function(ee) {
          delete this.cache[ee]
        }
      }), fe
    }
    class Ne {
      constructor() {
        this.dbPromise = new Promise((ee => {
          const Me = indexedDB.open("_colyseus_storage", 1);
          Me.onupgradeneeded = () => Me.result.createObjectStore("store"), Me.onsuccess = () => ee(Me.result)
        }))
      }
      tx(ee, Me) {
        return Be.__awaiter(this, void 0, void 0, (function*() {
          const Pe = (yield this.dbPromise).transaction("store", ee).objectStore("store");
          return Me(Pe)
        }))
      }
      setItem(ee, Me) {
        return this.tx("readwrite", (Pe => Pe.put(Me, ee))).then()
      }
      getItem(ee) {
        return Be.__awaiter(this, void 0, void 0, (function*() {
          const Me = yield this.tx("readonly", (Me => Me.get(ee)));
          return new Promise((ee => {
            Me.onsuccess = () => ee(Me.result)
          }))
        }))
      }
      removeItem(ee) {
        return this.tx("readwrite", (Me => Me.delete(ee))).then()
      }
    }
    Me.getItem = function(ee, Me) {
      const Pe = Ee().getItem(ee);
      "undefined" !== typeof Promise && Pe instanceof Promise ? Pe.then((ee => Me(ee))) : Me(Pe)
    }, Me.removeItem = function(ee) {
      Ee().removeItem(ee)
    }, Me.setItem = function(ee, Me) {
      Ee().setItem(ee, Me)
    }
  },
  10644: (ee, Me) => {
    Me.createNanoEvents = () => ({
      emit(ee) {
        let Me = this.events[ee] || [];
        for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
        for (let Ee = 0, Ne = Me.length; Ee < Ne; Ee++) Me[Ee](...Be)
      },
      events: {},
      on(ee, Me) {
        var Pe;
        return (null === (Pe = this.events[ee]) || void 0 === Pe ? void 0 : Pe.push(Me)) || (this.events[ee] = [Me]), () => {
          var Pe;
          this.events[ee] = null === (Pe = this.events[ee]) || void 0 === Pe ? void 0 : Pe.filter((ee => Me !== ee))
        }
      }
    })
  },
  10650: (ee, Me) => {
    class Pe {
      constructor() {
        this.handlers = []
      }
      register(ee) {
        return this.handlers.push(ee), this
      }
      invoke() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        this.handlers.forEach((ee => ee.apply(this, Me)))
      }
      invokeAsync() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return Promise.all(this.handlers.map((ee => ee.apply(this, Me))))
      }
      remove(ee) {
        const Me = this.handlers.indexOf(ee);
        this.handlers[Me] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Me.EventEmitter = Pe, Me.createSignal = function() {
      const ee = new Pe;

      function Me(Me) {
        return ee.register(Me, null === this)
      }
      return Me.once = Me => {
        const Pe = function() {
          for (var Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
          Me.apply(this, fe), ee.remove(Pe)
        };
        ee.register(Pe)
      }, Me.remove = Me => ee.remove(Me), Me.invoke = function() {
        return ee.invoke(...arguments)
      }, Me.invokeAsync = function() {
        return ee.invokeAsync(...arguments)
      }, Me.clear = () => ee.clear(), Me
    }
  },
  10609: (ee, Me) => {
    var Pe;
    Me.CloseCode = void 0, (Pe = Me.CloseCode || (Me.CloseCode = {}))[Pe.CONSENTED = 4e3] = "CONSENTED", Pe[Pe.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Be extends Error {
      constructor(ee, Me) {
        super(Me), this.name = "ServerError", this.code = ee
      }
    }
    class fe extends Error {
      constructor(ee) {
        super(ee), this.name = "AbortError"
      }
    }
    Me.AbortError = fe, Me.ServerError = Be
  },
  10586: (ee, Me, Pe) => {
    Pe(10592);
    var Be = Pe(10596),
      fe = Pe(10638),
      Ee = Pe(10613),
      Ne = Pe(10673),
      Qe = Pe(10609),
      Fe = Pe(10654),
      ge = Pe(10694),
      Ue = Pe(10640);
    Ue.registerSerializer("schema", Fe.ZC), Ue.registerSerializer("none", ge.NoneSerializer), Me.Client = Be.Client, Me.MatchMakeError = Be.MatchMakeError, Object.defineProperty(Me, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return fe.ErrorCode
      }
    }), Object.defineProperty(Me, "Protocol", {
      enumerable: !0,
      get: function() {
        return fe.Protocol
      }
    }), Me.Qk = Ee.Qk, Me.Auth = Ne.Auth, Me.ServerError = Qe.ServerError, Me.ZC = Fe.ZC, Me.getStateCallbacks = Fe.getStateCallbacks, Me.registerSerializer = Ue.registerSerializer
  },
  10592: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ee => null !== ee && "object" === typeof ee && ee.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10694: (ee, Me) => {
    Me.NoneSerializer = class {
      setState(ee) {}
      getState() {
        return null
      }
      patch(ee) {}
      teardown() {}
      handshake(ee) {}
    }
  },
  10654: (ee, Me, Pe) => {
    var Be = Pe(10628);
    Me.ZC = class {
      setState(ee, Me) {
        this.fK.decode(ee, Me)
      }
      getState() {
        return this.state
      }
      patch(ee, Me) {
        return this.fK.decode(ee, Me)
      }
      teardown() {
        this.fK.root.clearRefs()
      }
      handshake(ee, Me) {
        this.state ? (Be.Reflection.decode(ee, Me), this.fK = new Be.Decoder(this.state)) : (this.fK = Be.Reflection.decode(ee, Me), this.state = this.fK.state)
      }
    }, Me.getStateCallbacks = function(ee) {
      try {
        return Be.getDecoderStateCallbacks(ee.xZ.fK)
      } catch (Me) {
        return
      }
    }
  },
  10640: (ee, Me) => {
    const Pe = {};
    Me.getSerializer = function(ee) {
      const Me = Pe[ee];
      if (!Me) throw new Error("missing serializer: " + ee);
      return Me
    }, Me.registerSerializer = function(ee, Me) {
      Pe[ee] = Me
    }
  },
  10624: (ee, Me, Pe) => {
    var Be = Pe(10600),
      fe = Pe(10628);
    Me.H3TransportTransport = class {
      constructor(ee) {
        this.events = ee, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = Me.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Me.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ee, Pe), this.wt.ready.then((ee => {
          console.log("WebTransport ready!", ee), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ee => {
            this.reader = ee.value.readable.getReader(), this.writer = ee.value.writable.getWriter(), this.sendSeatReservation(Me.room.roomId, Me.sessionId, Me.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const Me = fe.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          Pe = new Uint8Array(Me + ee.length);
        Pe.set(this.lengthPrefixBuffer.subarray(0, Me), 0), Pe.set(ee, Me), this.writer.write(Pe)
      }
      sendUnreliable(ee) {
        const Me = fe.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          Pe = new Uint8Array(Me + ee.length);
        Pe.set(this.lengthPrefixBuffer.subarray(0, Me), 0), Pe.set(ee, Me), this.unreliableWriter.write(Pe)
      }
      close(ee, Me) {
        try {
          this.wt.close({
            closeCode: ee,
            reason: Me
          })
        } catch (Pe) {
          console.error(Pe)
        }
      }
      readIncomingData() {
        return Be.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.reader.read();
              const Me = ee.value,
                Pe = {
                  offset: 0
                };
              do {
                const ee = fe.decode.number(Me, Pe);
                this.events.onmessage({
                  data: Me.subarray(Pe.offset, Pe.offset + ee)
                }), Pe.offset += ee
              } while (Pe.offset < Me.length)
            } catch (Me) {
              -1 === Me.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Me);
              break
            }
            if (ee.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Be.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.unreliableReader.read();
              const Me = ee.value,
                Pe = {
                  offset: 0
                };
              do {
                const ee = fe.decode.number(Me, Pe);
                this.events.onmessage({
                  data: Me.subarray(Pe.offset, Pe.offset + ee)
                }), Pe.offset += ee
              } while (Pe.offset < Me.length)
            } catch (Me) {
              -1 === Me.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Me);
              break
            }
            if (ee.done) break
          }
        }))
      }
      sendSeatReservation(ee, Me, Pe) {
        const Be = {
            offset: 0
          },
          Ee = [];
        fe.encode.string(Ee, ee, Be), fe.encode.string(Ee, Me, Be), Pe && fe.encode.string(Ee, Pe, Be), this.writer.write(new Uint8Array(Ee).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10630: (ee, Me, Pe) => {
    var Be = Pe(10634);
    const fe = globalThis.WebSocket || Be;
    Me.WebSocketTransport = class {
      constructor(ee) {
        this.events = ee
      }
      send(ee) {
        this.ws.send(ee)
      }
      sendUnreliable(ee) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ee, Me) {
        try {
          this.ws = new fe(ee, {
            headers: Me,
            protocols: this.protocols
          })
        } catch (Pe) {
          this.ws = new fe(ee, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ee, Me) {
        this.ws.close(ee, Me)
      }
      get isOpen() {
        return this.ws.readyState === fe.OPEN
      }
    }
  },
  10634: ee => {
    ee.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10665: (ee, Me, Pe) => {
    function Be(ee, Me) {
      Me.headers = ee.headers || {}, Me.statusMessage = ee.statusText, Me.statusCode = ee.status, Me.data = ee.response
    }

    function fe(ee, Me, Pe) {
      return new Promise((function(fe, Ee) {
        Pe = Pe || {};
        var Ne, Qe, Fe, ge = new XMLHttpRequest,
          Ue = Pe.body,
          Ke = Pe.headers || {};
        for (Ne in Pe.timeout && (ge.timeout = Pe.timeout), ge.ontimeout = ge.onerror = function(ee) {
            ee.timeout = "timeout" == ee.type, Ee(ee)
          }, ge.onabort = function(ee) {
            ee.aborted = !0, Ee(ee)
          }, ge.open(ee, Me.href || Me), ge.onload = function() {
            for (Fe = ge.getAllResponseHeaders().trim().split(/[\r\n]+/), Be(ge, ge); Qe = Fe.shift();) Qe = Qe.split(": "), ge.headers[Qe.shift().toLowerCase()] = Qe.join(": ");
            if ((Qe = ge.headers["content-type"]) && ~Qe.indexOf("application/json")) try {
              ge.data = JSON.parse(ge.data, Pe.reviver)
            } catch (ee) {
              return Be(ge, ee), Ee(ee)
            }(ge.status >= 400 ? Ee : fe)(ge)
          }, typeof FormData < "u" && Ue instanceof FormData || Ue && "object" == typeof Ue && (Ke["content-type"] = "application/json", Ue = JSON.stringify(Ue)), ge.withCredentials = !!Pe.withCredentials, Ke) ge.setRequestHeader(Ne, Ke[Ne]);
        ge.send(Ue), Pe.signal && Pe.signal.addEventListener("abort", (function() {
          ge.abort()
        }))
      }))
    }
    Pe.r(Me), Pe.d(Me, {
      del: () => Fe,
      get: () => Ee,
      patch: () => Qe,
      post: () => Ne,
      put: () => ge,
      send: () => fe
    });
    var Ee = fe.bind(fe, "GET"),
      Ne = fe.bind(fe, "POST"),
      Qe = fe.bind(fe, "PATCH"),
      Fe = fe.bind(fe, "DELETE"),
      ge = fe.bind(fe, "PUT")
  },
  10659: (ee, Me, Pe) => {
    var Be, fe, Ee;
    Pe.r(Me), Pe.d(Me, {
      ALWAYS: () => zM,
      C1: () => re,
      DECIMAL_FIT: () => cM,
      DECIMAL_ROUND: () => pM,
      Decoder: () => FM,
      Encoder: () => HM,
      FLOAT32_OPTIONS: () => iM,
      NEVER: () => qM,
      Packr: () => lM,
      RESERVE_START_SPACE: () => hM,
      RESET_BUFFER_MODE: () => sM,
      REUSE_BUFFER_MODE: () => jM,
      Unpackr: () => Ae,
      addExtension: () => CM,
      clearSource: () => NM,
      decode: () => kM,
      decodeIter: () => tM,
      encode: () => xM,
      encodeIter: () => eP,
      isNativeAccelerationEnabled: () => We,
      mapsAsObjects: () => PP,
      pack: () => TM,
      roundFloat32: () => ZM,
      unpack: () => UM,
      unpackMultiple: () => KM,
      useRecords: () => MP
    });
    try {
      Be = new TextDecoder
    } catch (BP) {}
    var Ne = 0;
    const Qe = [];
    var Fe, ge, Ue, Ke, ke, ie = Qe,
      de = 0,
      me = {},
      Oe = 0,
      Re = 0,
      ue = [],
      Ze = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Se {}
    const re = new Se;
    re.name = "MessagePack 0xC1";
    var Ie, De, be, ve = !1,
      ne = 2;
    try {
      new Function("")
    } catch (BP) {
      ne = 1 / 0
    }
    class Ae {
      constructor(ee) {
        ee && (!1 === ee.useRecords && void 0 === ee.mapsAsObjects && (ee.mapsAsObjects = !0), ee.sequential && !1 !== ee.trusted && (ee.trusted = !0, ee.structures || 0 == ee.useRecords || (ee.structures = [], ee.maxSharedStructures || (ee.maxSharedStructures = 0))), ee.structures ? ee.structures.sharedLength = ee.structures.length : ee.getStructures && ((ee.structures = []).uninitialized = !0, ee.structures.sharedLength = 0), ee.int64AsNumber && (ee.int64AsType = "number")), Object.assign(this, ee)
      }
      unpack(ee, Me) {
        if (fe) return EM((() => (NM(), this ? this.unpack(ee, Me) : Ae.prototype.unpack.call(Ze, ee, Me))));
        ee.buffer || ee.constructor !== ArrayBuffer || (ee = "undefined" !== typeof Buffer ? Buffer.from(ee) : new Uint8Array(ee)), "object" === typeof Me ? (Ee = Me.end || ee.length, Ne = Me.start || 0) : (Ne = 0, Ee = Me > -1 ? Me : ee.length), de = 0, Re = 0, ge = null, ie = Qe, Ue = null, fe = ee;
        try {
          ke = ee.dataView || (ee.dataView = new DataView(ee.buffer, ee.byteOffset, ee.byteLength))
        } catch (BP) {
          if (fe = null, ee instanceof Uint8Array) throw BP;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ee && "object" == typeof ee ? ee.constructor.name : typeof ee))
        }
        if (this instanceof Ae) {
          if (me = this, this.structures) return Fe = this.structures, ae(Me);
          (!Fe || Fe.length > 0) && (Fe = [])
        } else me = Ze, (!Fe || Fe.length > 0) && (Fe = []);
        return ae(Me)
      }
      unpackMultiple(ee, Me) {
        let Pe, Be = 0;
        try {
          ve = !0;
          let fe = ee.length,
            Ee = this ? this.unpack(ee, fe) : gM.unpack(ee, fe);
          if (!Me) {
            for (Pe = [Ee]; Ne < fe;) Be = Ne, Pe.push(ae());
            return Pe
          }
          if (!1 === Me(Ee, Be, Ne)) return;
          for (; Ne < fe;)
            if (Be = Ne, !1 === Me(ae(), Be, Ne)) return
        } catch (BP) {
          throw BP.lastPosition = Be, BP.values = Pe, BP
        } finally {
          ve = !1, NM()
        }
      }
      _mergeStructures(ee, Me) {
        De && (ee = De.call(this, ee)), ee = ee || [], Object.isFrozen(ee) && (ee = ee.map((ee => ee.slice(0))));
        for (let Pe = 0, Be = ee.length; Pe < Be; Pe++) {
          let Me = ee[Pe];
          Me && (Me.isShared = !0, Pe >= 32 && (Me.highByte = Pe - 32 >> 5))
        }
        ee.sharedLength = ee.length;
        for (let Pe in Me || [])
          if (Pe >= 0) {
            let Be = ee[Pe],
              fe = Me[Pe];
            fe && (Be && ((ee.restoreStructures || (ee.restoreStructures = []))[Pe] = Be), ee[Pe] = fe)
          } return this.structures = ee
      }
      decode(ee, Me) {
        return this.unpack(ee, Me)
      }
    }

    function ae(ee) {
      try {
        if (!me.trusted && !ve) {
          let ee = Fe.sharedLength || 0;
          ee < Fe.length && (Fe.length = ee)
        }
        let Me;
        if (me.randomAccessStructure && fe[Ne] < 64 && fe[Ne] >= 32 && Ie ? (Me = Ie(fe, Ne, Ee, me), fe = null, ee && ee.lazy || !Me || (Me = Me.toJSON()), Ne = Ee) : Me = we(), Ue && (Ne = Ue.postBundlePosition, Ue = null), ve && (Fe.restoreStructures = null), Ne == Ee) Fe && Fe.restoreStructures && oe(), Fe = null, fe = null, Ke && (Ke = null);
        else {
          if (Ne > Ee) throw new Error("Unexpected end of MessagePack data");
          if (!ve) {
            let ee;
            try {
              ee = JSON.stringify(Me, ((ee, Me) => "bigint" === typeof Me ? `${Me}n` : Me)).slice(0, 100)
            } catch (BP) {
              ee = "(JSON view not available " + BP + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ee)
          }
        }
        return Me
      } catch (BP) {
        throw Fe && Fe.restoreStructures && oe(), NM(), (BP instanceof RangeError || BP.message.startsWith("Unexpected end of buffer") || Ne > Ee) && (BP.incomplete = !0), BP
      }
    }

    function oe() {
      for (let ee in Fe.restoreStructures) Fe[ee] = Fe.restoreStructures[ee];
      Fe.restoreStructures = null
    }

    function we() {
      let ee = fe[Ne++];
      if (ee < 160) {
        if (ee < 128) {
          if (ee < 64) return ee;
          {
            let Me = Fe[63 & ee] || me.getStructures && Ge()[63 & ee];
            return Me ? (Me.read || (Me.read = Xe(Me, 63 & ee)), Me.read()) : ee
          }
        }
        if (ee < 144) {
          if (ee -= 128, me.mapsAsObjects) {
            let Me = {};
            for (let Pe = 0; Pe < ee; Pe++) {
              let ee = he();
              "__proto__" === ee && (ee = "__proto_"), Me[ee] = we()
            }
            return Me
          } {
            let Me = new Map;
            for (let Pe = 0; Pe < ee; Pe++) Me.set(we(), we());
            return Me
          }
        } {
          ee -= 144;
          let Me = new Array(ee);
          for (let Pe = 0; Pe < ee; Pe++) Me[Pe] = we();
          return me.freezeData ? Object.freeze(Me) : Me
        }
      }
      if (ee < 192) {
        let Me = ee - 160;
        if (Re >= Ne) return ge.slice(Ne - Oe, (Ne += Me) - Oe);
        if (0 == Re && Ee < 140) {
          let ee = Me < 16 ? ze(Me) : qe(Me);
          if (null != ee) return ee
        }
        return Ve(Me)
      } {
        let Me;
        switch (ee) {
          case 192:
            return null;
          case 193:
            return Ue ? (Me = we(), Me > 0 ? Ue[1].slice(Ue.position1, Ue.position1 += Me) : Ue[0].slice(Ue.position0, Ue.position0 -= Me)) : re;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Me = fe[Ne++], void 0 === Me) throw new Error("Unexpected end of buffer");
            return ce(Me);
          case 197:
            return Me = ke.getUint16(Ne), Ne += 2, ce(Me);
          case 198:
            return Me = ke.getUint32(Ne), Ne += 4, ce(Me);
          case 199:
            return je(fe[Ne++]);
          case 200:
            return Me = ke.getUint16(Ne), Ne += 2, je(Me);
          case 201:
            return Me = ke.getUint32(Ne), Ne += 4, je(Me);
          case 202:
            if (Me = ke.getFloat32(Ne), me.useFloat32 > 2) {
              let ee = QM[(127 & fe[Ne]) << 1 | fe[Ne + 1] >> 7];
              return Ne += 4, (ee * Me + (Me > 0 ? .5 : -.5) | 0) / ee
            }
            return Ne += 4, Me;
          case 203:
            return Me = ke.getFloat64(Ne), Ne += 8, Me;
          case 204:
            return fe[Ne++];
          case 205:
            return Me = ke.getUint16(Ne), Ne += 2, Me;
          case 206:
            return Me = ke.getUint32(Ne), Ne += 4, Me;
          case 207:
            return "number" === me.int64AsType ? (Me = 4294967296 * ke.getUint32(Ne), Me += ke.getUint32(Ne + 4)) : "string" === me.int64AsType ? Me = ke.getBigUint64(Ne).toString() : "auto" === me.int64AsType ? (Me = ke.getBigUint64(Ne), Me <= BigInt(2) << BigInt(52) && (Me = Number(Me))) : Me = ke.getBigUint64(Ne), Ne += 8, Me;
          case 208:
            return ke.getInt8(Ne++);
          case 209:
            return Me = ke.getInt16(Ne), Ne += 2, Me;
          case 210:
            return Me = ke.getInt32(Ne), Ne += 4, Me;
          case 211:
            return "number" === me.int64AsType ? (Me = 4294967296 * ke.getInt32(Ne), Me += ke.getUint32(Ne + 4)) : "string" === me.int64AsType ? Me = ke.getBigInt64(Ne).toString() : "auto" === me.int64AsType ? (Me = ke.getBigInt64(Ne), Me >= BigInt(-2) << BigInt(52) && Me <= BigInt(2) << BigInt(52) && (Me = Number(Me))) : Me = ke.getBigInt64(Ne), Ne += 8, Me;
          case 212:
            if (Me = fe[Ne++], 114 == Me) return eM(63 & fe[Ne++]);
            {
              let ee = ue[Me];
              if (ee) return ee.read ? (Ne++, ee.read(we())) : ee.noBuffer ? (Ne++, ee()) : ee(fe.subarray(Ne, ++Ne));
              throw new Error("Unknown extension " + Me)
            }
          case 213:
            return Me = fe[Ne], 114 == Me ? (Ne++, eM(63 & fe[Ne++], fe[Ne++])) : je(2);
          case 214:
            return je(4);
          case 215:
            return je(8);
          case 216:
            return je(16);
          case 217:
            return Me = fe[Ne++], Re >= Ne ? ge.slice(Ne - Oe, (Ne += Me) - Oe) : ye(Me);
          case 218:
            return Me = ke.getUint16(Ne), Re >= (Ne += 2) ? ge.slice(Ne - Oe, (Ne += Me) - Oe) : Le(Me);
          case 219:
            return Me = ke.getUint32(Ne), Re >= (Ne += 4) ? ge.slice(Ne - Oe, (Ne += Me) - Oe) : Ce(Me);
          case 220:
            return Me = ke.getUint16(Ne), Ne += 2, Te(Me);
          case 221:
            return Me = ke.getUint32(Ne), Ne += 4, Te(Me);
          case 222:
            return Me = ke.getUint16(Ne), Ne += 2, xe(Me);
          case 223:
            return Me = ke.getUint32(Ne), Ne += 4, xe(Me);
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
    const Je = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Xe(ee, Me) {
      function Pe() {
        if (Pe.count++ > ne) {
          let Pe = ee.read = new Function("r", "return function(){return " + (me.freezeData ? "Object.freeze" : "") + "({" + ee.map((ee => "__proto__" === ee ? "__proto_:r()" : Je.test(ee) ? ee + ":r()" : "[" + JSON.stringify(ee) + "]:r()")).join(",") + "})}")(we);
          return 0 === ee.highByte && (ee.read = le(Me, ee.read)), Pe()
        }
        let Be = {};
        for (let Me = 0, Pe = ee.length; Me < Pe; Me++) {
          let Pe = ee[Me];
          "__proto__" === Pe && (Pe = "__proto_"), Be[Pe] = we()
        }
        return me.freezeData ? Object.freeze(Be) : Be
      }
      return Pe.count = 0, 0 === ee.highByte ? le(Me, Pe) : Pe
    }
    const le = (ee, Me) => function() {
      let Pe = fe[Ne++];
      if (0 === Pe) return Me();
      let Be = ee < 32 ? -(ee + (Pe << 5)) : ee + (Pe << 5),
        Ee = Fe[Be] || Ge()[Be];
      if (!Ee) throw new Error("Record id is not defined for " + Be);
      return Ee.read || (Ee.read = Xe(Ee, ee)), Ee.read()
    };

    function Ge() {
      let ee = EM((() => (fe = null, me.getStructures())));
      return Fe = me._mergeStructures(ee, Fe)
    }
    var Ve = Ye,
      ye = Ye,
      Le = Ye,
      Ce = Ye;
    let We = !1;

    function Ye(ee) {
      let Me;
      if (ee < 16 && (Me = ze(ee))) return Me;
      if (ee > 64 && Be) return Be.decode(fe.subarray(Ne, Ne += ee));
      const Pe = Ne + ee,
        Ee = [];
      for (Me = ""; Ne < Pe;) {
        const ee = fe[Ne++];
        if (0 === (128 & ee)) Ee.push(ee);
        else if (192 === (224 & ee)) {
          const Me = 63 & fe[Ne++];
          Ee.push((31 & ee) << 6 | Me)
        } else if (224 === (240 & ee)) {
          const Me = 63 & fe[Ne++],
            Pe = 63 & fe[Ne++];
          Ee.push((31 & ee) << 12 | Me << 6 | Pe)
        } else if (240 === (248 & ee)) {
          let Me = (7 & ee) << 18 | (63 & fe[Ne++]) << 12 | (63 & fe[Ne++]) << 6 | 63 & fe[Ne++];
          Me > 65535 && (Me -= 65536, Ee.push(Me >>> 10 & 1023 | 55296), Me = 56320 | 1023 & Me), Ee.push(Me)
        } else Ee.push(ee);
        Ee.length >= 4096 && (Me += He.apply(String, Ee), Ee.length = 0)
      }
      return Ee.length > 0 && (Me += He.apply(String, Ee)), Me
    }

    function Te(ee) {
      let Me = new Array(ee);
      for (let Pe = 0; Pe < ee; Pe++) Me[Pe] = we();
      return me.freezeData ? Object.freeze(Me) : Me
    }

    function xe(ee) {
      if (me.mapsAsObjects) {
        let Me = {};
        for (let Pe = 0; Pe < ee; Pe++) {
          let ee = he();
          "__proto__" === ee && (ee = "__proto_"), Me[ee] = we()
        }
        return Me
      } {
        let Me = new Map;
        for (let Pe = 0; Pe < ee; Pe++) Me.set(we(), we());
        return Me
      }
    }
    var He = String.fromCharCode;

    function qe(ee) {
      let Me = Ne,
        Pe = new Array(ee);
      for (let Be = 0; Be < ee; Be++) {
        const ee = fe[Ne++];
        if ((128 & ee) > 0) return void(Ne = Me);
        Pe[Be] = ee
      }
      return He.apply(String, Pe)
    }

    function ze(ee) {
      if (ee < 4) {
        if (ee < 2) {
          if (0 === ee) return "";
          {
            let ee = fe[Ne++];
            return (128 & ee) > 1 ? void(Ne -= 1) : He(ee)
          }
        } {
          let Me = fe[Ne++],
            Pe = fe[Ne++];
          if ((128 & Me) > 0 || (128 & Pe) > 0) return void(Ne -= 2);
          if (ee < 3) return He(Me, Pe);
          let Be = fe[Ne++];
          return (128 & Be) > 0 ? void(Ne -= 3) : He(Me, Pe, Be)
        }
      } {
        let Me = fe[Ne++],
          Pe = fe[Ne++],
          Be = fe[Ne++],
          Ee = fe[Ne++];
        if ((128 & Me) > 0 || (128 & Pe) > 0 || (128 & Be) > 0 || (128 & Ee) > 0) return void(Ne -= 4);
        if (ee < 6) {
          if (4 === ee) return He(Me, Pe, Be, Ee);
          {
            let ee = fe[Ne++];
            return (128 & ee) > 0 ? void(Ne -= 5) : He(Me, Pe, Be, Ee, ee)
          }
        }
        if (ee < 8) {
          let Qe = fe[Ne++],
            Fe = fe[Ne++];
          if ((128 & Qe) > 0 || (128 & Fe) > 0) return void(Ne -= 6);
          if (ee < 7) return He(Me, Pe, Be, Ee, Qe, Fe);
          let ge = fe[Ne++];
          return (128 & ge) > 0 ? void(Ne -= 7) : He(Me, Pe, Be, Ee, Qe, Fe, ge)
        } {
          let Qe = fe[Ne++],
            Fe = fe[Ne++],
            ge = fe[Ne++],
            Ue = fe[Ne++];
          if ((128 & Qe) > 0 || (128 & Fe) > 0 || (128 & ge) > 0 || (128 & Ue) > 0) return void(Ne -= 8);
          if (ee < 10) {
            if (8 === ee) return He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue);
            {
              let ee = fe[Ne++];
              return (128 & ee) > 0 ? void(Ne -= 9) : He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, ee)
            }
          }
          if (ee < 12) {
            let Ke = fe[Ne++],
              ke = fe[Ne++];
            if ((128 & Ke) > 0 || (128 & ke) > 0) return void(Ne -= 10);
            if (ee < 11) return He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke);
            let ie = fe[Ne++];
            return (128 & ie) > 0 ? void(Ne -= 11) : He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke, ie)
          } {
            let Ke = fe[Ne++],
              ke = fe[Ne++],
              ie = fe[Ne++],
              de = fe[Ne++];
            if ((128 & Ke) > 0 || (128 & ke) > 0 || (128 & ie) > 0 || (128 & de) > 0) return void(Ne -= 12);
            if (ee < 14) {
              if (12 === ee) return He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de);
              {
                let ee = fe[Ne++];
                return (128 & ee) > 0 ? void(Ne -= 13) : He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de, ee)
              }
            } {
              let me = fe[Ne++],
                Oe = fe[Ne++];
              if ((128 & me) > 0 || (128 & Oe) > 0) return void(Ne -= 14);
              if (ee < 15) return He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe);
              let Re = fe[Ne++];
              return (128 & Re) > 0 ? void(Ne -= 15) : He(Me, Pe, Be, Ee, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re)
            }
          }
        }
      }
    }

    function pe() {
      let ee, Me = fe[Ne++];
      if (Me < 192) ee = Me - 160;
      else switch (Me) {
        case 217:
          ee = fe[Ne++];
          break;
        case 218:
          ee = ke.getUint16(Ne), Ne += 2;
          break;
        case 219:
          ee = ke.getUint32(Ne), Ne += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Ye(ee)
    }

    function ce(ee) {
      return me.copyBuffers ? Uint8Array.prototype.slice.call(fe, Ne, Ne += ee) : fe.subarray(Ne, Ne += ee)
    }

    function je(ee) {
      let Me = fe[Ne++];
      if (ue[Me]) {
        let Pe;
        return ue[Me](fe.subarray(Ne, Pe = Ne += ee), (ee => {
          Ne = ee;
          try {
            return we()
          } finally {
            Ne = Pe
          }
        }))
      }
      throw new Error("Unknown extension type " + Me)
    }
    var se = new Array(4096);

    function he() {
      let ee = fe[Ne++];
      if (!(ee >= 160 && ee < 192)) return Ne--, te(we());
      if (ee -= 160, Re >= Ne) return ge.slice(Ne - Oe, (Ne += ee) - Oe);
      if (!(0 == Re && Ee < 180)) return Ve(ee);
      let Me, Pe = 4095 & (ee << 5 ^ (ee > 1 ? ke.getUint16(Ne) : ee > 0 ? fe[Ne] : 0)),
        Be = se[Pe],
        Qe = Ne,
        Fe = Ne + ee - 3,
        Ue = 0;
      if (Be && Be.bytes == ee) {
        for (; Qe < Fe;) {
          if (Me = ke.getUint32(Qe), Me != Be[Ue++]) {
            Qe = 1879048192;
            break
          }
          Qe += 4
        }
        for (Fe += 3; Qe < Fe;)
          if (Me = fe[Qe++], Me != Be[Ue++]) {
            Qe = 1879048192;
            break
          } if (Qe === Fe) return Ne = Qe, Be.string;
        Fe -= 3, Qe = Ne
      }
      for (Be = [], se[Pe] = Be, Be.bytes = ee; Qe < Fe;) Me = ke.getUint32(Qe), Be.push(Me), Qe += 4;
      for (Fe += 3; Qe < Fe;) Me = fe[Qe++], Be.push(Me);
      let Ke = ee < 16 ? ze(ee) : qe(ee);
      return Be.string = null != Ke ? Ke : Ve(ee)
    }

    function te(ee) {
      if ("string" === typeof ee) return ee;
      if ("number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee) return ee.toString();
      if (null == ee) return ee + "";
      if (me.allowArraysInMapKeys && Array.isArray(ee) && ee.flat().every((ee => ["string", "number", "boolean", "bigint"].includes(typeof ee)))) return ee.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ee)
    }
    const eM = (ee, Me) => {
      let Pe = we().map(te),
        Be = ee;
      void 0 !== Me && (ee = ee < 32 ? -((Me << 5) + ee) : (Me << 5) + ee, Pe.highByte = Me);
      let fe = Fe[ee];
      return fe && (fe.isShared || ve) && ((Fe.restoreStructures || (Fe.restoreStructures = []))[ee] = fe), Fe[ee] = Pe, Pe.read = Xe(Pe, Be), Pe.read()
    };
    ue[0] = () => {}, ue[0].noBuffer = !0, ue[66] = ee => {
      let Me = ee.length,
        Pe = BigInt(128 & ee[0] ? ee[0] - 256 : ee[0]);
      for (let Be = 1; Be < Me; Be++) Pe <<= BigInt(8), Pe += BigInt(ee[Be]);
      return Pe
    };
    let MM = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ue[101] = () => {
      let ee = we();
      return (MM[ee[0]] || Error)(ee[1], {
        cause: ee[2]
      })
    }, ue[105] = ee => {
      if (!1 === me.structuredClone) throw new Error("Structured clone extension is disabled");
      let Me = ke.getUint32(Ne - 4);
      Ke || (Ke = new Map);
      let Pe, Be = fe[Ne];
      Pe = Be >= 144 && Be < 160 || 220 == Be || 221 == Be ? [] : {};
      let Ee = {
        target: Pe
      };
      Ke.set(Me, Ee);
      let Qe = we();
      return Ee.used ? Object.assign(Pe, Qe) : (Ee.target = Qe, Qe)
    }, ue[112] = ee => {
      if (!1 === me.structuredClone) throw new Error("Structured clone extension is disabled");
      let Me = ke.getUint32(Ne - 4),
        Pe = Ke.get(Me);
      return Pe.used = !0, Pe.target
    }, ue[115] = () => new Set(we());
    const PM = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ee => ee + "Array"));
    let BM = "object" === typeof globalThis ? globalThis : window;
    ue[116] = ee => {
      let Me = ee[0],
        Pe = PM[Me];
      if (!Pe) {
        if (16 === Me) {
          let Me = new ArrayBuffer(ee.length - 1);
          return new Uint8Array(Me).set(ee.subarray(1)), Me
        }
        throw new Error("Could not find typed array for code " + Me)
      }
      return new BM[Pe](Uint8Array.prototype.slice.call(ee, 1).buffer)
    }, ue[120] = () => {
      let ee = we();
      return new RegExp(ee[0], ee[1])
    };
    const fM = [];

    function EM(ee) {
      be && be();
      let Me = Ee,
        Pe = Ne,
        Be = de,
        Qe = Oe,
        ue = Re,
        Ze = ge,
        Se = ie,
        re = Ke,
        Ie = Ue,
        De = new Uint8Array(fe.slice(0, Ee)),
        ne = Fe,
        Ae = Fe.slice(0, Fe.length),
        ae = me,
        oe = ve,
        we = ee();
      return Ee = Me, Ne = Pe, de = Be, Oe = Qe, Re = ue, ge = Ze, ie = Se, Ke = re, Ue = Ie, fe = De, ve = oe, (Fe = ne).splice(0, Fe.length, ...Ae), me = ae, ke = new DataView(fe.buffer, fe.byteOffset, fe.byteLength), we
    }

    function NM() {
      fe = null, Ke = null, Fe = null
    }
    ue[98] = ee => {
      let Me = (ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3],
        Pe = Ne;
      return Ne += Me - ee.length, Ue = fM, (Ue = [pe(), pe()]).position0 = 0, Ue.position1 = 0, Ue.postBundlePosition = Ne, Ne = Pe, we()
    }, ue[255] = ee => 4 == ee.length ? new Date(1e3 * (16777216 * ee[0] + (ee[1] << 16) + (ee[2] << 8) + ee[3])) : 8 == ee.length ? new Date(((ee[0] << 22) + (ee[1] << 14) + (ee[2] << 6) + (ee[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ee[3]) + 16777216 * ee[4] + (ee[5] << 16) + (ee[6] << 8) + ee[7])) : 12 == ee.length ? new Date(((ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3]) / 1e6 + 1e3 * ((128 & ee[4] ? -281474976710656 : 0) + 1099511627776 * ee[6] + 4294967296 * ee[7] + 16777216 * ee[8] + (ee[9] << 16) + (ee[10] << 8) + ee[11])) : new Date("invalid");
    const QM = new Array(147);
    for (let fP = 0; fP < 256; fP++) QM[fP] = +("1e" + Math.floor(45.15 - .30103 * fP));
    const FM = Ae;
    var gM = new Ae({
      useRecords: !1
    });
    const UM = gM.unpack,
      KM = gM.unpackMultiple,
      kM = gM.unpack,
      iM = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let dM, mM, OM, RM = new Float32Array(1),
      uM = new Uint8Array(RM.buffer, 0, 4);

    function ZM(ee) {
      RM[0] = ee;
      let Me = QM[(127 & uM[3]) << 1 | uM[2] >> 7];
      return (Me * ee + (ee > 0 ? .5 : -.5) | 0) / Me
    }
    try {
      dM = new TextEncoder
    } catch (BP) {}
    const SM = "undefined" !== typeof Buffer,
      rM = SM ? function(ee) {
        return Buffer.allocUnsafeSlow(ee)
      } : Uint8Array,
      IM = SM ? Buffer : Uint8Array,
      DM = SM ? 4294967296 : 2144337920;
    let bM, vM, nM, AM, aM, oM = 0,
      wM = null;
    const JM = /[\u0080-\uFFFF]/,
      XM = Symbol("record-id");
    class lM extends Ae {
      constructor(ee) {
        let Me, Pe, Be, fe;
        super(ee), this.offset = 0;
        let Ee = IM.prototype.utf8Write ? function(ee, Me) {
            return bM.utf8Write(ee, Me, bM.byteLength - Me)
          } : !(!dM || !dM.encodeInto) && function(ee, Me) {
            return dM.encodeInto(ee, bM.subarray(Me)).written
          },
          Ne = this;
        ee || (ee = {});
        let Qe = ee && ee.sequential,
          Fe = ee.structures || ee.saveStructures,
          ge = ee.maxSharedStructures;
        if (null == ge && (ge = Fe ? 32 : 0), ge > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ee.structuredClone && void 0 == ee.moreTypes && (this.moreTypes = !0);
        let Ue = ee.maxOwnStructures;
        null == Ue && (Ue = Fe ? 32 : 64), this.structures || 0 == ee.useRecords || (this.structures = []);
        let Ke = ge > 32 || Ue + ge > 64,
          ke = ge + 64,
          ie = ge + Ue + 64;
        if (ie > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let de = [],
          me = 0,
          Oe = 0;
        this.pack = this.encode = function(ee, Ee) {
          if (bM || (bM = new rM(8192), nM = bM.dataView || (bM.dataView = new DataView(bM.buffer, 0, 8192)), oM = 0), AM = bM.length - 10, AM - oM < 2048 ? (bM = new rM(bM.length), nM = bM.dataView || (bM.dataView = new DataView(bM.buffer, 0, bM.length)), AM = bM.length - 10, oM = 0) : oM = oM + 7 & 2147483640, Me = oM, Ee & hM && (oM += 255 & Ee), fe = Ne.structuredClone ? new Map : null, Ne.bundleStrings && "string" !== typeof ee ? (wM = [], wM.size = 1 / 0) : wM = null, Be = Ne.structures, Be) {
            Be.uninitialized && (Be = Ne._mergeStructures(Ne.getStructures()));
            let ee = Be.sharedLength || 0;
            if (ee > ge) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Be.sharedLength);
            if (!Be.transitions) {
              Be.transitions = Object.create(null);
              for (let Me = 0; Me < ee; Me++) {
                let ee = Be[Me];
                if (!ee) continue;
                let Pe, fe = Be.transitions;
                for (let Me = 0, Be = ee.length; Me < Be; Me++) {
                  let Be = ee[Me];
                  Pe = fe[Be], Pe || (Pe = fe[Be] = Object.create(null)), fe = Pe
                }
                fe[XM] = Me + 64
              }
              this.lastNamedStructuresLength = ee
            }
            Qe || (Be.nextId = ee + 64)
          }
          let Fe;
          Pe && (Pe = !1);
          try {
            Ne.randomAccessStructure && ee && ee.constructor && ee.constructor === Object ? Ae(ee) : Ze(ee);
            let Pe = wM;
            if (wM && LM(Me, Ze, 0), fe && fe.idsToInsert) {
              let ee = fe.idsToInsert.sort(((ee, Me) => ee.offset > Me.offset ? 1 : -1)),
                Be = ee.length,
                Ee = -1;
              for (; Pe && Be > 0;) {
                let fe = ee[--Be].offset + Me;
                fe < Pe.stringsPosition + Me && -1 === Ee && (Ee = 0), fe > Pe.position + Me ? Ee >= 0 && (Ee += 6) : (Ee >= 0 && (nM.setUint32(Pe.position + Me, nM.getUint32(Pe.position + Me) + Ee), Ee = -1), Pe = Pe.previous, Be++)
              }
              Ee >= 0 && Pe && nM.setUint32(Pe.position + Me, nM.getUint32(Pe.position + Me) + Ee), oM += 6 * ee.length, oM > AM && be(oM), Ne.offset = oM;
              let Qe = function(ee, Me) {
                let Pe, Be = 6 * Me.length,
                  fe = ee.length - Be;
                for (; Pe = Me.pop();) {
                  let Me = Pe.offset,
                    Ee = Pe.id;
                  ee.copyWithin(Me + Be, Me, fe), Be -= 6;
                  let Ne = Me + Be;
                  ee[Ne++] = 214, ee[Ne++] = 105, ee[Ne++] = Ee >> 24, ee[Ne++] = Ee >> 16 & 255, ee[Ne++] = Ee >> 8 & 255, ee[Ne++] = 255 & Ee, fe = Me
                }
                return ee
              }(bM.subarray(Me, oM), ee);
              return fe = null, Qe
            }
            return Ne.offset = oM, Ee & jM ? (bM.start = Me, bM.end = oM, bM) : bM.subarray(Me, oM)
          } catch (BP) {
            throw Fe = BP, BP
          } finally {
            if (Be && (Re(), Pe && Ne.saveStructures)) {
              let Pe = Be.sharedLength || 0,
                fe = bM.subarray(Me, oM),
                Qe = WM(Be, Ne);
              if (!Fe) return !1 === Ne.saveStructures(Qe, Qe.isCompatible) ? Ne.pack(ee, Ee) : (Ne.lastNamedStructuresLength = Pe, bM.length > 1073741824 && (bM = null), fe)
            }
            bM.length > 1073741824 && (bM = null), Ee & sM && (oM = Me)
          }
        };
        const Re = () => {
            Oe < 10 && Oe++;
            let ee = Be.sharedLength || 0;
            if (Be.length > ee && !Qe && (Be.length = ee), me > 1e4) Be.transitions = null, Oe = 0, me = 0, de.length > 0 && (de = []);
            else if (de.length > 0 && !Qe) {
              for (let ee = 0, Me = de.length; ee < Me; ee++) de[ee][XM] = 0;
              de = []
            }
          },
          ue = ee => {
            var Me = ee.length;
            Me < 16 ? bM[oM++] = 144 | Me : Me < 65536 ? (bM[oM++] = 220, bM[oM++] = Me >> 8, bM[oM++] = 255 & Me) : (bM[oM++] = 221, nM.setUint32(oM, Me), oM += 4);
            for (let Pe = 0; Pe < Me; Pe++) Ze(ee[Pe])
          },
          Ze = ee => {
            oM > AM && (bM = be(oM));
            var Pe, Be = typeof ee;
            if ("string" === Be) {
              let Be, fe = ee.length;
              if (wM && fe >= 4 && fe < 4096) {
                if ((wM.size += fe) > 21760) {
                  let ee, Pe, Be = (wM[0] ? 3 * wM[0].length + wM[1].length : 0) + 10;
                  oM + Be > AM && (bM = be(oM + Be)), wM.position ? (Pe = wM, bM[oM] = 200, oM += 3, bM[oM++] = 98, ee = oM - Me, oM += 4, LM(Me, Ze, 0), nM.setUint16(ee + Me - 3, oM - Me - ee)) : (bM[oM++] = 214, bM[oM++] = 98, ee = oM - Me, oM += 4), wM = ["", ""], wM.previous = Pe, wM.size = 0, wM.position = ee
                }
                let Pe = JM.test(ee);
                return wM[Pe ? 0 : 1] += ee, bM[oM++] = 193, void Ze(Pe ? -fe : fe)
              }
              Be = fe < 32 ? 1 : fe < 256 ? 2 : fe < 65536 ? 3 : 5;
              let Ne = 3 * fe;
              if (oM + Ne > AM && (bM = be(oM + Ne)), fe < 64 || !Ee) {
                let Me, Ee, Ne, Qe = oM + Be;
                for (Me = 0; Me < fe; Me++) Ee = ee.charCodeAt(Me), Ee < 128 ? bM[Qe++] = Ee : Ee < 2048 ? (bM[Qe++] = Ee >> 6 | 192, bM[Qe++] = 63 & Ee | 128) : 55296 === (64512 & Ee) && 56320 === (64512 & (Ne = ee.charCodeAt(Me + 1))) ? (Ee = 65536 + ((1023 & Ee) << 10) + (1023 & Ne), Me++, bM[Qe++] = Ee >> 18 | 240, bM[Qe++] = Ee >> 12 & 63 | 128, bM[Qe++] = Ee >> 6 & 63 | 128, bM[Qe++] = 63 & Ee | 128) : (bM[Qe++] = Ee >> 12 | 224, bM[Qe++] = Ee >> 6 & 63 | 128, bM[Qe++] = 63 & Ee | 128);
                Pe = Qe - oM - Be
              } else Pe = Ee(ee, oM + Be);
              Pe < 32 ? bM[oM++] = 160 | Pe : Pe < 256 ? (Be < 2 && bM.copyWithin(oM + 2, oM + 1, oM + 1 + Pe), bM[oM++] = 217, bM[oM++] = Pe) : Pe < 65536 ? (Be < 3 && bM.copyWithin(oM + 3, oM + 2, oM + 2 + Pe), bM[oM++] = 218, bM[oM++] = Pe >> 8, bM[oM++] = 255 & Pe) : (Be < 5 && bM.copyWithin(oM + 5, oM + 3, oM + 3 + Pe), bM[oM++] = 219, nM.setUint32(oM, Pe), oM += 4), oM += Pe
            } else if ("number" === Be)
              if (ee >>> 0 === ee) ee < 32 || ee < 128 && !1 === this.useRecords || ee < 64 && !this.randomAccessStructure ? bM[oM++] = ee : ee < 256 ? (bM[oM++] = 204, bM[oM++] = ee) : ee < 65536 ? (bM[oM++] = 205, bM[oM++] = ee >> 8, bM[oM++] = 255 & ee) : (bM[oM++] = 206, nM.setUint32(oM, ee), oM += 4);
              else if ((ee | 0) === ee) ee >= -32 ? bM[oM++] = 256 + ee : ee >= -128 ? (bM[oM++] = 208, bM[oM++] = ee + 256) : ee >= -32768 ? (bM[oM++] = 209, nM.setInt16(oM, ee), oM += 2) : (bM[oM++] = 210, nM.setInt32(oM, ee), oM += 4);
            else {
              let Me;
              if ((Me = this.useFloat32) > 0 && ee < 4294967296 && ee >= -2147483648) {
                let Pe;
                if (bM[oM++] = 202, nM.setFloat32(oM, ee), Me < 4 || ((Pe = ee * QM[(127 & bM[oM]) << 1 | bM[oM + 1] >> 7]) | 0) === Pe) return void(oM += 4);
                oM--
              }
              bM[oM++] = 203, nM.setFloat64(oM, ee), oM += 8
            } else if ("object" === Be || "function" === Be)
              if (ee) {
                if (fe) {
                  let Pe = fe.get(ee);
                  if (Pe) {
                    if (!Pe.id) {
                      let ee = fe.idsToInsert || (fe.idsToInsert = []);
                      Pe.id = ee.push(Pe)
                    }
                    return bM[oM++] = 214, bM[oM++] = 112, nM.setUint32(oM, Pe.id), void(oM += 4)
                  }
                  fe.set(ee, {
                    offset: oM - Me
                  })
                }
                let Ee = ee.constructor;
                if (Ee === Object) De(ee);
                else if (Ee === Array) ue(ee);
                else if (Ee === Map)
                  if (this.mapAsEmptyObject) bM[oM++] = 128;
                  else {
                    (Pe = ee.size) < 16 ? bM[oM++] = 128 | Pe : Pe < 65536 ? (bM[oM++] = 222, bM[oM++] = Pe >> 8, bM[oM++] = 255 & Pe) : (bM[oM++] = 223, nM.setUint32(oM, Pe), oM += 4);
                    for (let [Me, Pe] of ee) Ze(Me), Ze(Pe)
                  }
                else {
                  for (let Me = 0, Pe = mM.length; Me < Pe; Me++) {
                    if (ee instanceof OM[Me]) {
                      let Pe = mM[Me];
                      if (Pe.write) {
                        Pe.type && (bM[oM++] = 212, bM[oM++] = Pe.type, bM[oM++] = 0);
                        let Me = Pe.write.call(this, ee);
                        return void(Me === ee ? Array.isArray(ee) ? ue(ee) : De(ee) : Ze(Me))
                      }
                      let Be, fe = bM,
                        Ee = nM,
                        Ne = oM;
                      bM = null;
                      try {
                        Be = Pe.pack.call(this, ee, (ee => (bM = fe, fe = null, oM += ee, oM > AM && be(oM), {
                          target: bM,
                          targetView: nM,
                          position: oM - ee
                        })), Ze)
                      } finally {
                        fe && (bM = fe, nM = Ee, oM = Ne, AM = bM.length - 10)
                      }
                      return void(Be && (Be.length + oM > AM && be(Be.length + oM), oM = yM(Be, bM, oM, Pe.type)))
                    }
                  }
                  if (Array.isArray(ee)) ue(ee);
                  else {
                    if (ee.toJSON) {
                      const Me = ee.toJSON();
                      if (Me !== ee) return Ze(Me)
                    }
                    if ("function" === Be) return Ze(this.writeFunction && this.writeFunction(ee));
                    De(ee)
                  }
                }
              } else bM[oM++] = 192;
            else if ("boolean" === Be) bM[oM++] = ee ? 195 : 194;
            else if ("bigint" === Be) {
              if (ee < BigInt(1) << BigInt(63) && ee >= -(BigInt(1) << BigInt(63))) bM[oM++] = 211, nM.setBigInt64(oM, ee);
              else if (ee < BigInt(1) << BigInt(64) && ee > 0) bM[oM++] = 207, nM.setBigUint64(oM, ee);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Ze(ee.toString());
                  if (this.useBigIntExtension && ee < BigInt(2) ** BigInt(1023) && ee > -(BigInt(2) ** BigInt(1023))) {
                    bM[oM++] = 199, oM++, bM[oM++] = 66;
                    let Me, Pe = [];
                    do {
                      let Be = ee & BigInt(255);
                      Me = (Be & BigInt(128)) === (ee < BigInt(0) ? BigInt(128) : BigInt(0)), Pe.push(Be), ee >>= BigInt(8)
                    } while (ee !== BigInt(0) && ee !== BigInt(-1) || !Me);
                    bM[oM - 2] = Pe.length;
                    for (let ee = Pe.length; ee > 0;) bM[oM++] = Number(Pe[--ee]);
                    return
                  }
                  throw new RangeError(ee + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                bM[oM++] = 203, nM.setFloat64(oM, Number(ee))
              }
              oM += 8
            } else {
              if ("undefined" !== Be) throw new Error("Unknown type: " + Be);
              this.encodeUndefinedAsNil ? bM[oM++] = 192 : (bM[oM++] = 212, bM[oM++] = 0, bM[oM++] = 0)
            }
          },
          Se = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ee => {
            let Me;
            if (this.skipValues) {
              Me = [];
              for (let Pe in ee) "function" === typeof ee.hasOwnProperty && !ee.hasOwnProperty(Pe) || this.skipValues.includes(ee[Pe]) || Me.push(Pe)
            } else Me = Object.keys(ee);
            let Pe, Be = Me.length;
            if (Be < 16 ? bM[oM++] = 128 | Be : Be < 65536 ? (bM[oM++] = 222, bM[oM++] = Be >> 8, bM[oM++] = 255 & Be) : (bM[oM++] = 223, nM.setUint32(oM, Be), oM += 4), this.coercibleKeyAsNumber)
              for (let fe = 0; fe < Be; fe++) {
                Pe = Me[fe];
                let Be = Number(Pe);
                Ze(isNaN(Be) ? Pe : Be), Ze(ee[Pe])
              } else
                for (let fe = 0; fe < Be; fe++) Ze(Pe = Me[fe]), Ze(ee[Pe])
          } : ee => {
            bM[oM++] = 222;
            let Pe = oM - Me;
            oM += 2;
            let Be = 0;
            for (let Me in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Me)) && (Ze(Me), Ze(ee[Me]), Be++);
            if (Be > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            bM[Pe++ + Me] = Be >> 8, bM[Pe + Me] = 255 & Be
          },
          re = !1 === this.useRecords ? Se : ee.progressiveRecords && !Ke ? ee => {
            let Pe, fe, Ee = Be.transitions || (Be.transitions = Object.create(null)),
              Ne = oM++ - Me;
            for (let Qe in ee)
              if ("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Qe)) {
                if (Pe = Ee[Qe], Pe) Ee = Pe;
                else {
                  let Fe = Object.keys(ee),
                    ge = Ee;
                  Ee = Be.transitions;
                  let Ue = 0;
                  for (let ee = 0, Me = Fe.length; ee < Me; ee++) {
                    let Me = Fe[ee];
                    Pe = Ee[Me], Pe || (Pe = Ee[Me] = Object.create(null), Ue++), Ee = Pe
                  }
                  Ne + Me + 1 == oM ? (oM--, ve(Ee, Fe, Ue)) : ne(Ee, Fe, Ne, Ue), fe = !0, Ee = ge[Qe]
                }
                Ze(ee[Qe])
              } if (!fe) {
              let Pe = Ee[XM];
              Pe ? bM[Ne + Me] = Pe : ne(Ee, Object.keys(ee), Ne, 0)
            }
          } : ee => {
            let Me, Pe = Be.transitions || (Be.transitions = Object.create(null)),
              fe = 0;
            for (let Be in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Be)) && (Me = Pe[Be], Me || (Me = Pe[Be] = Object.create(null), fe++), Pe = Me);
            let Ee = Pe[XM];
            Ee ? Ee >= 96 && Ke ? (bM[oM++] = 96 + (31 & (Ee -= 96)), bM[oM++] = Ee >> 5) : bM[oM++] = Ee : ve(Pe, Pe.__keys__ || Object.keys(ee), fe);
            for (let Be in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Be)) && Ze(ee[Be])
          },
          Ie = "function" == typeof this.useRecords && this.useRecords,
          De = Ie ? ee => {
            Ie(ee) ? re(ee) : Se(ee)
          } : re,
          be = ee => {
            let Pe;
            if (ee > 16777216) {
              if (ee - Me > DM) throw new Error("Packed buffer would be larger than maximum buffer size");
              Pe = Math.min(DM, 4096 * Math.round(Math.max((ee - Me) * (ee > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Pe = 1 + (Math.max(ee - Me << 2, bM.length - 1) >> 12) << 12;
            let Be = new rM(Pe);
            return nM = Be.dataView || (Be.dataView = new DataView(Be.buffer, 0, Pe)), ee = Math.min(ee, bM.length), bM.copy ? bM.copy(Be, 0, Me, ee) : Be.set(bM.slice(Me, ee)), oM -= Me, Me = 0, AM = Be.length - 10, bM = Be
          },
          ve = (ee, Me, fe) => {
            let Ee = Be.nextId;
            Ee || (Ee = 64), Ee < ke && this.shouldShareStructure && !this.shouldShareStructure(Me) ? (Ee = Be.nextOwnId, Ee < ie || (Ee = ke), Be.nextOwnId = Ee + 1) : (Ee >= ie && (Ee = ke), Be.nextId = Ee + 1);
            let Ne = Me.highByte = Ee >= 96 && Ke ? Ee - 96 >> 5 : -1;
            ee[XM] = Ee, ee.__keys__ = Me, Be[Ee - 64] = Me, Ee < ke ? (Me.isShared = !0, Be.sharedLength = Ee - 63, Pe = !0, Ne >= 0 ? (bM[oM++] = 96 + (31 & Ee), bM[oM++] = Ne) : bM[oM++] = Ee) : (Ne >= 0 ? (bM[oM++] = 213, bM[oM++] = 114, bM[oM++] = 96 + (31 & Ee), bM[oM++] = Ne) : (bM[oM++] = 212, bM[oM++] = 114, bM[oM++] = Ee), fe && (me += Oe * fe), de.length >= Ue && (de.shift()[XM] = 0), de.push(ee), Ze(Me))
          },
          ne = (ee, Pe, Be, fe) => {
            let Ee = bM,
              Ne = oM,
              Qe = AM,
              Fe = Me;
            bM = vM, oM = 0, Me = 0, bM || (vM = bM = new rM(8192)), AM = bM.length - 10, ve(ee, Pe, fe), vM = bM;
            let ge = oM;
            if (bM = Ee, oM = Ne, AM = Qe, Me = Fe, ge > 1) {
              let ee = oM + ge - 1;
              ee > AM && be(ee);
              let Pe = Be + Me;
              bM.copyWithin(Pe + ge, Pe + 1, oM), bM.set(vM.slice(0, ge), Pe), oM = ee
            } else bM[Be + Me] = vM[0]
          },
          Ae = ee => {
            let fe = aM(ee, bM, Me, oM, Be, be, ((ee, Me, Be) => {
              if (Be) return Pe = !0;
              oM = Me;
              let fe = bM;
              return Ze(ee), Re(), fe !== bM ? {
                position: oM,
                targetView: nM,
                target: bM
              } : oM
            }), this);
            if (0 === fe) return De(ee);
            oM = fe
          }
      }
      useBuffer(ee) {
        bM = ee, nM = bM.dataView || (bM.dataView = new DataView(bM.buffer, bM.byteOffset, bM.byteLength)), oM = 0
      }
      set position(ee) {
        oM = ee
      }
      get position() {
        return oM
      }
      set buffer(ee) {
        bM = ee
      }
      get buffer() {
        return bM
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function GM(ee, Me, Pe, Be) {
      let fe = ee.byteLength;
      if (fe + 1 < 256) {
        var {
          target: Ee,
          position: Ne
        } = Pe(4 + fe);
        Ee[Ne++] = 199, Ee[Ne++] = fe + 1
      } else if (fe + 1 < 65536) {
        var {
          target: Ee,
          position: Ne
        } = Pe(5 + fe);
        Ee[Ne++] = 200, Ee[Ne++] = fe + 1 >> 8, Ee[Ne++] = fe + 1 & 255
      } else {
        var {
          target: Ee,
          position: Ne,
          targetView: Qe
        } = Pe(7 + fe);
        Ee[Ne++] = 201, Qe.setUint32(Ne, fe + 1), Ne += 4
      }
      Ee[Ne++] = 116, Ee[Ne++] = Me, ee.buffer || (ee = new Uint8Array(ee)), Ee.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength), Ne)
    }

    function VM(ee, Me) {
      let Pe = ee.byteLength;
      var Be, fe;
      if (Pe < 256) {
        var {
          target: Be,
          position: fe
        } = Me(Pe + 2);
        Be[fe++] = 196, Be[fe++] = Pe
      } else if (Pe < 65536) {
        var {
          target: Be,
          position: fe
        } = Me(Pe + 3);
        Be[fe++] = 197, Be[fe++] = Pe >> 8, Be[fe++] = 255 & Pe
      } else {
        var {
          target: Be,
          position: fe,
          targetView: Ee
        } = Me(Pe + 5);
        Be[fe++] = 198, Ee.setUint32(fe, Pe), fe += 4
      }
      Be.set(ee, fe)
    }

    function yM(ee, Me, Pe, Be) {
      let fe = ee.length;
      switch (fe) {
        case 1:
          Me[Pe++] = 212;
          break;
        case 2:
          Me[Pe++] = 213;
          break;
        case 4:
          Me[Pe++] = 214;
          break;
        case 8:
          Me[Pe++] = 215;
          break;
        case 16:
          Me[Pe++] = 216;
          break;
        default:
          fe < 256 ? (Me[Pe++] = 199, Me[Pe++] = fe) : fe < 65536 ? (Me[Pe++] = 200, Me[Pe++] = fe >> 8, Me[Pe++] = 255 & fe) : (Me[Pe++] = 201, Me[Pe++] = fe >> 24, Me[Pe++] = fe >> 16 & 255, Me[Pe++] = fe >> 8 & 255, Me[Pe++] = 255 & fe)
      }
      return Me[Pe++] = Be, Me.set(ee, Pe), Pe += fe
    }

    function LM(ee, Me, Pe) {
      if (wM.length > 0) {
        nM.setUint32(wM.position + ee, oM + Pe - wM.position - ee), wM.stringsPosition = oM - ee;
        let Be = wM;
        wM = null, Me(Be[0]), Me(Be[1])
      }
    }

    function CM(ee) {
      if (ee.Class) {
        if (!ee.pack && !ee.write) throw new Error("Extension has no pack or write function");
        if (ee.pack && !ee.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        OM.unshift(ee.Class), mM.unshift(ee)
      }! function(ee) {
        ee.unpack ? ue[ee.type] = ee.unpack : ue[ee.type] = ee
      }(ee)
    }

    function WM(ee, Me) {
      return ee.isCompatible = ee => {
        let Pe = !ee || (Me.lastNamedStructuresLength || 0) === ee.length;
        return Pe || Me._mergeStructures(ee), Pe
      }, ee
    }
    OM = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Se], mM = [{
      pack(ee, Me, Pe) {
        let Be = ee.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ee.getMilliseconds()) && Be >= 0 && Be < 4294967296) {
          let {
            target: ee,
            targetView: Pe,
            position: fe
          } = Me(6);
          ee[fe++] = 214, ee[fe++] = 255, Pe.setUint32(fe, Be)
        } else if (Be > 0 && Be < 4294967296) {
          let {
            target: Pe,
            targetView: fe,
            position: Ee
          } = Me(10);
          Pe[Ee++] = 215, Pe[Ee++] = 255, fe.setUint32(Ee, 4e6 * ee.getMilliseconds() + (Be / 1e3 / 4294967296 | 0)), fe.setUint32(Ee + 4, Be)
        } else if (isNaN(Be)) {
          if (this.onInvalidDate) return Me(0), Pe(this.onInvalidDate());
          let {
            target: ee,
            targetView: Be,
            position: fe
          } = Me(3);
          ee[fe++] = 212, ee[fe++] = 255, ee[fe++] = 255
        } else {
          let {
            target: Pe,
            targetView: fe,
            position: Ee
          } = Me(15);
          Pe[Ee++] = 199, Pe[Ee++] = 12, Pe[Ee++] = 255, fe.setUint32(Ee, 1e6 * ee.getMilliseconds()), fe.setBigInt64(Ee + 4, BigInt(Math.floor(Be)))
        }
      }
    }, {
      pack(ee, Me, Pe) {
        if (this.setAsEmptyObject) return Me(0), Pe({});
        let Be = Array.from(ee),
          {
            target: fe,
            position: Ee
          } = Me(this.moreTypes ? 3 : 0);
        this.moreTypes && (fe[Ee++] = 212, fe[Ee++] = 115, fe[Ee++] = 0), Pe(Be)
      }
    }, {
      pack(ee, Me, Pe) {
        let {
          target: Be,
          position: fe
        } = Me(this.moreTypes ? 3 : 0);
        this.moreTypes && (Be[fe++] = 212, Be[fe++] = 101, Be[fe++] = 0), Pe([ee.name, ee.message, ee.cause])
      }
    }, {
      pack(ee, Me, Pe) {
        let {
          target: Be,
          position: fe
        } = Me(this.moreTypes ? 3 : 0);
        this.moreTypes && (Be[fe++] = 212, Be[fe++] = 120, Be[fe++] = 0), Pe([ee.source, ee.flags])
      }
    }, {
      pack(ee, Me) {
        this.moreTypes ? GM(ee, 16, Me) : VM(SM ? Buffer.from(ee) : new Uint8Array(ee), Me)
      }
    }, {
      pack(ee, Me) {
        let Pe = ee.constructor;
        Pe !== IM && this.moreTypes ? GM(ee, PM.indexOf(Pe.name), Me) : VM(ee, Me)
      }
    }, {
      pack(ee, Me) {
        let {
          target: Pe,
          position: Be
        } = Me(1);
        Pe[Be] = 193
      }
    }];
    let YM = new lM({
      useRecords: !1
    });
    const TM = YM.pack,
      xM = YM.pack,
      HM = lM,
      {
        NEVER: qM,
        ALWAYS: zM,
        DECIMAL_ROUND: pM,
        DECIMAL_FIT: cM
      } = iM,
      jM = 512,
      sM = 1024,
      hM = 2048;
    const tM = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ee || "object" !== typeof ee) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Pe = new Ae(Me);
        let Be;
        const fe = ee => {
          let Me;
          Be && (ee = Buffer.concat([Be, ee]), Be = void 0);
          try {
            Me = Pe.unpackMultiple(ee)
          } catch (fe) {
            if (!fe.incomplete) throw fe;
            Be = ee.slice(fe.lastPosition), Me = fe.values
          }
          return Me
        };
        return "function" === typeof ee[Symbol.iterator] ? function*() {
          for (const Me of ee) yield* fe(Me)
        }() : "function" === typeof ee[Symbol.asyncIterator] ? async function*() {
          for await (const Me of ee) yield* fe(Me)
        }(): void 0
      },
      eP = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ee && "object" === typeof ee) {
          if ("function" === typeof ee[Symbol.iterator]) return function*(ee, Me) {
            const Pe = new lM(Me);
            for (const Be of ee) yield Pe.pack(Be)
          }(ee, Me);
          if ("function" === typeof ee.then || "function" === typeof ee[Symbol.asyncIterator]) return async function*(ee, Me) {
            const Pe = new lM(Me);
            for await (const Be of ee) yield Pe.pack(Be)
          }(ee, Me);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      MP = !1,
      PP = !0
  },
  10628: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      $changes: () => me,
      $childType: () => Oe,
      $decoder: () => Ue,
      $deleteByIndex: () => ie,
      $encoder: () => ge,
      $filter: () => Ke,
      $getByIndex: () => ke,
      $numFields: () => ne,
      $refId: () => Qe,
      $track: () => Fe,
      $values: () => re,
      ArraySchema: () => PB,
      Callbacks: () => Pf,
      ChangeTree: () => oP,
      CollectionSchema: () => EB,
      Decoder: () => pB,
      Encoder: () => xB,
      FieldBuilder: () => FB,
      MapSchema: () => fB,
      Metadata: () => pM,
      OPERATION: () => fe,
      Reflection: () => hB,
      ReflectionField: () => jB,
      ReflectionType: () => sB,
      Root: () => wB,
      Schema: () => aB,
      SetSchema: () => NB,
      StateCallbackStrategy: () => Mf,
      StateView: () => VB,
      StreamSchema: () => QB,
      TypeContext: () => WM,
      createPool: () => ff,
      decode: () => ZM,
      decodeKeyValueOperation: () => jP,
      decodeSchemaOperation: () => cP,
      defineCustomTypes: () => DM,
      defineTypes: () => vB,
      deprecated: () => DB,
      dumpChanges: () => AB,
      encode: () => MM,
      encodeArray: () => LP,
      encodeIndexedEntry: () => VP,
      encodeKeyValueOperation: () => yP,
      encodeMapEntry: () => GP,
      encodeSchemaOperation: () => lP,
      Dd: () => mB,
      fullStateOnly: () => ZB,
      getDecoderStateCallbacks: () => tB,
      getEncodeDescriptor: () => eP,
      getRawChangesCallback: () => ef,
      isBuilder: () => gB,
      patchOnly: () => uB,
      registerType: () => IM,
      schema: () => nB,
      t: () => iB,
      type: () => SB,
      unreliable: () => RB,
      view: () => OB
    });
    const Be = 255;
    var fe;

    function Ee(ee) {
      Object.defineProperty(ee, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ee) {
      ee[ee.ADD = 128] = "ADD", ee[ee.REPLACE = 0] = "REPLACE", ee[ee.DELETE = 64] = "DELETE", ee[ee.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ee[ee.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ee[ee.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ee[ee.CLEAR = 10] = "CLEAR", ee[ee.REVERSE = 15] = "REVERSE", ee[ee.MOVE = 32] = "MOVE", ee[ee.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ee[ee.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(fe || (fe = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Ne = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ee = "colyseus.symbolRegistry",
        Me = Ne[ee] || (Ne[ee] = Object.create(null));
      Symbol.for = function(ee) {
        return Me[ee] || (Me[ee] = Symbol(ee))
      }, Symbol.keyFor = function(ee) {
        for (const Pe in Me)
          if (Me[Pe] === ee) return Pe
      }
    }
    const Qe = Symbol.for("$refId"),
      Fe = "~track",
      ge = "~encoder",
      Ue = "~decoder",
      Ke = "~filter",
      ke = "~getByIndex",
      ie = "~deleteByIndex",
      de = "~resyncPrune",
      me = Symbol.for("$changes"),
      Oe = Symbol.for("$childType"),
      Re = Symbol.for("$proxyTarget"),
      ue = "~onEncodeEnd",
      Ze = "~reset",
      Se = "~onDecodeEnd",
      re = Symbol.for("$values"),
      Ie = "~builder",
      De = "~descriptors",
      be = "~__encodeDescriptor",
      ve = "~encoders",
      ne = "~__numFields",
      Ae = "~__refTypeFieldIndexes",
      ae = "~__viewFieldIndexes",
      oe = "$__fieldIndexesByViewTag",
      we = "~__unreliableFieldIndexes",
      Je = "~__patchOnlyFieldIndexes",
      Xe = "~__fullSyncSkipIndexes",
      le = "~__fullStateOnlyFieldIndexes",
      Ge = "~__streamFieldIndexes",
      Ve = "~__streamPriorities";
    let ye;
    try {
      ye = new TextEncoder
    } catch (Ef) {}
    const Le = new ArrayBuffer(8),
      Ce = new Int32Array(Le),
      We = new Float32Array(Le),
      Ye = new Float64Array(Le),
      Te = new BigInt64Array(Le),
      xe = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ee, Me) {
        for (var Pe = 0, Be = 0, fe = 0, Ee = ee.length; fe < Ee; fe++)(Pe = ee.charCodeAt(fe)) < 128 ? Be += 1 : Pe < 2048 ? Be += 2 : Pe < 55296 || Pe >= 57344 ? Be += 3 : (fe++, Be += 4);
        return Be
      };

    function He(ee, Me, Pe) {
      for (var Be = 0, fe = 0, Ee = Me.length; fe < Ee; fe++)(Be = Me.charCodeAt(fe)) < 128 ? ee[Pe.offset++] = Be : Be < 2048 ? (ee[Pe.offset] = 192 | Be >> 6, ee[Pe.offset + 1] = 128 | 63 & Be, Pe.offset += 2) : Be < 55296 || Be >= 57344 ? (ee[Pe.offset] = 224 | Be >> 12, ee[Pe.offset + 1] = 128 | Be >> 6 & 63, ee[Pe.offset + 2] = 128 | 63 & Be, Pe.offset += 3) : (fe++, Be = 65536 + ((1023 & Be) << 10 | 1023 & Me.charCodeAt(fe)), ee[Pe.offset] = 240 | Be >> 18, ee[Pe.offset + 1] = 128 | Be >> 12 & 63, ee[Pe.offset + 2] = 128 | Be >> 6 & 63, ee[Pe.offset + 3] = 128 | 63 & Be, Pe.offset += 4)
    }

    function qe(ee, Me, Pe) {
      ee[Pe.offset++] = 255 & Me
    }

    function ze(ee, Me, Pe) {
      ee[Pe.offset++] = 255 & Me, ee[Pe.offset++] = Me >> 8 & 255
    }

    function pe(ee, Me, Pe) {
      ee[Pe.offset++] = 255 & Me, ee[Pe.offset++] = Me >> 8 & 255
    }

    function ce(ee, Me, Pe) {
      ee[Pe.offset++] = 255 & Me, ee[Pe.offset++] = Me >> 8 & 255, ee[Pe.offset++] = Me >> 16 & 255, ee[Pe.offset++] = Me >> 24 & 255
    }

    function je(ee, Me, Pe) {
      const Be = Me >> 24,
        fe = Me >> 16,
        Ee = Me >> 8,
        Ne = Me;
      ee[Pe.offset++] = 255 & Ne, ee[Pe.offset++] = 255 & Ee, ee[Pe.offset++] = 255 & fe, ee[Pe.offset++] = 255 & Be
    }

    function se(ee, Me, Pe) {
      const Be = Math.floor(Me / Math.pow(2, 32));
      je(ee, Me >>> 0, Pe), je(ee, Be, Pe)
    }

    function he(ee, Me, Pe) {
      const Be = Me / Math.pow(2, 32) | 0;
      je(ee, Me >>> 0, Pe), je(ee, Be, Pe)
    }

    function te(ee, Me, Pe) {
      We[0] = Me, ce(ee, Ce[0], Pe)
    }

    function eM(ee, Me, Pe) {
      Ye[0] = Me, ce(ee, Ce[0], Pe), ce(ee, Ce[1], Pe)
    }
    const MM = {
        int8: qe,
        uint8: function(ee, Me, Pe) {
          ee[Pe.offset++] = 255 & Me
        },
        int16: ze,
        uint16: pe,
        int32: ce,
        uint32: je,
        int64: se,
        uint64: he,
        bigint64: function(ee, Me, Pe) {
          Te[0] = BigInt.asIntN(64, Me), ce(ee, Ce[0], Pe), ce(ee, Ce[1], Pe)
        },
        biguint64: function(ee, Me, Pe) {
          Te[0] = BigInt.asIntN(64, Me), ce(ee, Ce[0], Pe), ce(ee, Ce[1], Pe)
        },
        float32: te,
        float64: eM,
        boolean: function(ee, Me, Pe) {
          ee[Pe.offset++] = Me ? 1 : 0
        },
        string: function(ee, Me, Pe) {
          Me || (Me = "");
          let Be = xe(Me, "utf8"),
            fe = 0;
          if (Be < 32) ee[Pe.offset++] = 160 | Be, fe = 1;
          else if (Be < 256) ee[Pe.offset++] = 217, ee[Pe.offset++] = Be, fe = 2;
          else if (Be < 65536) ee[Pe.offset++] = 218, pe(ee, Be, Pe), fe = 3;
          else {
            if (!(Be < 4294967296)) throw new Error("String too long");
            ee[Pe.offset++] = 219, je(ee, Be, Pe), fe = 5
          }
          return He(ee, Me, Pe), fe + Be
        },
        number: function ee(Me, Pe, Be) {
          return isNaN(Pe) ? ee(Me, 0, Be) : isFinite(Pe) ? Pe !== (0 | Pe) ? Math.abs(Pe) <= 34028235e31 && (We[0] = Pe, Math.abs(Math.abs(We[0]) - Math.abs(Pe)) < 1e-4) ? (Me[Be.offset++] = 202, te(Me, Pe, Be), 5) : (Me[Be.offset++] = 203, eM(Me, Pe, Be), 9) : Pe >= 0 ? Pe < 128 ? (Me[Be.offset++] = 255 & Pe, 1) : Pe < 256 ? (Me[Be.offset++] = 204, Me[Be.offset++] = 255 & Pe, 2) : Pe < 65536 ? (Me[Be.offset++] = 205, pe(Me, Pe, Be), 3) : Pe < 4294967296 ? (Me[Be.offset++] = 206, je(Me, Pe, Be), 5) : (Me[Be.offset++] = 207, he(Me, Pe, Be), 9) : Pe >= -32 ? (Me[Be.offset++] = 224 | Pe + 32, 1) : Pe >= -128 ? (Me[Be.offset++] = 208, qe(Me, Pe, Be), 2) : Pe >= -32768 ? (Me[Be.offset++] = 209, ze(Me, Pe, Be), 3) : Pe >= -2147483648 ? (Me[Be.offset++] = 210, ce(Me, Pe, Be), 5) : (Me[Be.offset++] = 211, se(Me, Pe, Be), 9) : ee(Me, Pe > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Be)
        },
        utf8Write: He,
        utf8Length: xe
      },
      PM = new ArrayBuffer(8),
      BM = new Int32Array(PM),
      fM = new Float32Array(PM),
      EM = new Float64Array(PM),
      NM = new BigUint64Array(PM),
      QM = new BigInt64Array(PM);

    function FM(ee, Me, Pe) {
      Pe > ee.length - Me.offset && (Pe = ee.length - Me.offset);
      for (var Be = "", fe = 0, Ee = Me.offset, Ne = Me.offset + Pe; Ee < Ne; Ee++) {
        var Qe = ee[Ee];
        if (0 !== (128 & Qe))
          if (192 !== (224 & Qe))
            if (224 !== (240 & Qe)) {
              if (240 !== (248 & Qe)) {
                console.error("decode.utf8Read(): Invalid byte " + Qe + " at offset " + Ee + ". Skip to end of string: " + (Me.offset + Pe));
                break
              }(fe = (7 & Qe) << 18 | (63 & ee[++Ee]) << 12 | (63 & ee[++Ee]) << 6 | 63 & ee[++Ee]) >= 65536 ? (fe -= 65536, Be += String.fromCharCode(55296 + (fe >>> 10), 56320 + (1023 & fe))) : Be += String.fromCharCode(fe)
            } else Be += String.fromCharCode((15 & Qe) << 12 | (63 & ee[++Ee]) << 6 | 63 & ee[++Ee]);
        else Be += String.fromCharCode((31 & Qe) << 6 | 63 & ee[++Ee]);
        else Be += String.fromCharCode(Qe)
      }
      return Me.offset += Pe, Be
    }

    function gM(ee, Me) {
      return UM(ee, Me) << 24 >> 24
    }

    function UM(ee, Me) {
      return ee[Me.offset++]
    }

    function KM(ee, Me) {
      return kM(ee, Me) << 16 >> 16
    }

    function kM(ee, Me) {
      return ee[Me.offset++] | ee[Me.offset++] << 8
    }

    function iM(ee, Me) {
      return ee[Me.offset++] | ee[Me.offset++] << 8 | ee[Me.offset++] << 16 | ee[Me.offset++] << 24
    }

    function dM(ee, Me) {
      return iM(ee, Me) >>> 0
    }

    function mM(ee, Me) {
      return BM[0] = iM(ee, Me), fM[0]
    }

    function OM(ee, Me) {
      return BM[0] = iM(ee, Me), BM[1] = iM(ee, Me), EM[0]
    }

    function RM(ee, Me) {
      const Pe = dM(ee, Me);
      return iM(ee, Me) * Math.pow(2, 32) + Pe
    }

    function uM(ee, Me) {
      const Pe = dM(ee, Me);
      return dM(ee, Me) * Math.pow(2, 32) + Pe
    }
    const ZM = {
        utf8Read: FM,
        int8: gM,
        uint8: UM,
        int16: KM,
        uint16: kM,
        int32: iM,
        uint32: dM,
        float32: mM,
        float64: OM,
        int64: RM,
        uint64: uM,
        bigint64: function(ee, Me) {
          return BM[0] = iM(ee, Me), BM[1] = iM(ee, Me), QM[0]
        },
        biguint64: function(ee, Me) {
          return BM[0] = iM(ee, Me), BM[1] = iM(ee, Me), NM[0]
        },
        boolean: function(ee, Me) {
          return UM(ee, Me) > 0
        },
        string: function(ee, Me) {
          const Pe = ee[Me.offset++];
          let Be;
          return Pe < 192 ? Be = 31 & Pe : 217 === Pe ? Be = UM(ee, Me) : 218 === Pe ? Be = kM(ee, Me) : 219 === Pe && (Be = dM(ee, Me)), FM(ee, Me, Be)
        },
        number: function(ee, Me) {
          const Pe = ee[Me.offset++];
          return Pe < 128 ? Pe : 202 === Pe ? mM(ee, Me) : 203 === Pe ? OM(ee, Me) : 204 === Pe ? UM(ee, Me) : 205 === Pe ? kM(ee, Me) : 206 === Pe ? dM(ee, Me) : 207 === Pe ? uM(ee, Me) : 208 === Pe ? gM(ee, Me) : 209 === Pe ? KM(ee, Me) : 210 === Pe ? iM(ee, Me) : 211 === Pe ? RM(ee, Me) : Pe > 223 ? -1 * (255 - Pe + 1) : void 0
        },
        stringCheck: function(ee, Me) {
          const Pe = ee[Me.offset];
          return Pe < 192 && Pe > 160 || 217 === Pe || 218 === Pe || 219 === Pe
        }
      },
      SM = {},
      rM = new Map;

    function IM(ee, Me) {
      Me.constructor && (Object.prototype.hasOwnProperty.call(Me, "constructor") && null == Me.constructor[Symbol.metadata] && Ee(Me.constructor), rM.set(Me.constructor, ee), SM[ee] = Me), Me.encode && (MM[ee] = Me.encode), Me.decode && (ZM[ee] = Me.decode)
    }

    function DM(ee) {
      for (const Me in ee) IM(Me, ee[Me]);
      return ee => SB(ee)
    }
    const bM = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function vM() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function nM(ee) {
      return ee._stream ??= vM()
    }

    function AM(ee, Me, Pe) {
      0 === Me.activeViews.size && nM(ee).broadcastPending.add(Pe)
    }

    function aM(ee, Me, Pe, Be) {
      const Ee = ee._stream;
      if (void 0 === Ee) return !0;
      let Ne = !1;
      return Ee.broadcastPending.delete(Be) ? Ne = !0 : Ee.sentBroadcast.delete(Be) && Ee.broadcastDeletes.add(Be), Me.forEachActiveView((ee => {
        const Me = Ee.pendingByView.get(ee.id);
        if (Me?.has(Be)) return Me.delete(Be), void(Ne = !0);
        const Qe = Ee.sentByView.get(ee.id);
        if (Qe?.has(Be)) {
          Qe.delete(Be);
          let Me = ee.changes.get(Pe);
          void 0 === Me && (Me = new Map, ee.changes.set(Pe, Me)), Me.set(Be, fe.DELETE)
        }
      })), Ne
    }

    function oM(ee, Me) {
      const Pe = ee._stream?.pendingByView;
      if (void 0 === Pe) return !1;
      for (const [Be, fe] of Pe)
        if (fe.size > 0 && void 0 !== Me.activeViews.get(Be)?.deref()) return !0;
      return !1
    }

    function wM(ee) {
      const Me = ee._stream;
      return void 0 !== Me && (Me.broadcastPending.size > 0 || Me.broadcastDeletes.size > 0)
    }

    function JM(ee, Me, Pe) {
      const Be = nM(ee);
      let fe = Be.pendingByView.get(Me);
      void 0 === fe && (fe = new Set, Be.pendingByView.set(Me, fe)), fe.add(Pe)
    }

    function XM(ee, Me) {
      const Pe = ee._stream;
      void 0 !== Pe && (Pe.pendingByView.delete(Me), Pe.sentByView.delete(Me), Pe.priorityByView?.delete(Me))
    }
    const lM = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function GM(ee) {
      if (null == ee || "object" !== typeof ee) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Me,
        max: Pe
      } = ee;
      if ("number" !== typeof Me || "number" !== typeof Pe || !(Pe > Me) || !Number.isFinite(Me) || !Number.isFinite(Pe)) throw new Error(`t.quantized(): require finite min < max (got min=${Me}, max=${Pe}).`);
      const Be = ee.bits ?? 16;
      if (8 !== Be && 16 !== Be && 32 !== Be) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Be}).`);
      const fe = ee.mode ?? "clamp";
      if ("clamp" !== fe && "wrap" !== fe) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(fe)}).`);
      const Ee = "wrap" === fe,
        Ne = Math.pow(2, Be);
      return {
        min: Me,
        max: Pe,
        bits: Be,
        wrap: Ee,
        wire: lM[Be],
        range: Pe - Me,
        span: Ee ? Ne : Me === -Pe ? Ne - 2 : Ne - 1
      }
    }

    function VM(ee) {
      return null !== ee && "object" === typeof ee && void 0 !== ee.quantized
    }

    function yM(ee, Me) {
      if (ee.wrap) {
        if (!Number.isFinite(Me)) return 0;
        const Pe = ee.range;
        let Be = (Me - ee.min) % Pe;
        Be < 0 && (Be += Pe);
        const fe = ee.span;
        return Math.floor(Be / Pe * fe + .5) % fe
      }
      if (Me !== Me) return 0;
      const Pe = Me < ee.min ? ee.min : Me > ee.max ? ee.max : Me;
      return Math.floor((Pe - ee.min) / ee.range * ee.span + .5)
    }

    function LM(ee, Me) {
      return ee.min + Me / ee.span * ee.range
    }

    function CM(ee) {
      const Me = MM[ee.wire];
      return (Pe, Be, fe) => Me(Pe, yM(ee, Be), fe)
    }
    class WM {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ee) {
        const Me = Object.getPrototypeOf(ee);
        if (Me !== aB) {
          let Pe = WM.inheritedTypes.get(Me);
          Pe || (Pe = new Set, WM.inheritedTypes.set(Me, Pe)), Pe.add(ee)
        }
      }
      static cache(ee) {
        let Me = WM.cachedContexts.get(ee);
        return Me || (Me = new WM(ee), WM.cachedContexts.set(ee, Me)), Me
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ee) && (this.types[Me] = ee, null == ee[Symbol.metadata] && pM.initialize(ee), this.schemas.set(ee, Me), !0)
      }
      getTypeId(ee) {
        return this.schemas.get(ee)
      }
      discoverTypes(ee) {
        if (!this.add(ee)) return;
        WM.inheritedTypes.get(ee)?.forEach((ee => {
          this.discoverTypes(ee)
        }));
        let Me = ee;
        for (;
          (Me = Object.getPrototypeOf(Me)) && Me !== aB && Me !== Function.prototype;) this.discoverTypes(Me);
        const Pe = ee[Symbol.metadata];
        (Pe[ae] || Pe[Ge]) && (this.hasFilters = !0);
        for (const Be in Pe) {
          const ee = Pe[Be].type;
          if ("string" !== typeof ee && !VM(ee))
            if ("function" === typeof ee) this.discoverTypes(ee);
            else {
              const Me = Object.values(ee)[0];
              if ("string" === typeof Me) continue;
              this.discoverTypes(Me)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function YM(ee) {
      const Me = xM(ee);
      return Me ? {
        complexTypeKlass: SM[Me],
        childType: ee[Me]
      } : {
        complexTypeKlass: !1,
        childType: ee
      }
    }

    function TM(ee, Me) {
      const Pe = HM(ee),
        Be = xM(Pe),
        fe = Be && xM(Pe[Be]);
      if (fe) throw new Error(`${Me?`${Me}: `:""}@colyseus/schema: nested collections are not supported ("${Be}" of "${fe}"). Collections can only hold primitive types or Schema classes, wrap the inner ${fe} in a Schema class.`);
      return Pe
    }

    function xM(ee) {
      return "object" === typeof ee && null !== ee ? Object.keys(ee).find((ee => void 0 !== SM[ee])) : void 0
    }

    function HM(ee) {
      if ("object" !== typeof ee || null === ee) return ee;
      if (Array.isArray(ee)) return {
        array: HM(ee[0])
      };
      const Me = function(ee) {
        const Me = Object.keys(ee),
          Pe = Me.filter((ee => /\d+/.test(ee)));
        if (Pe.length > 0 && Pe.length === Me.length / 2 && ee[ee[Pe[0]]] == Pe[0]) return "number";
        if (Me.length > 0 && Me.every((Me => ee[Me] === Me))) return "string"
      }(ee);
      if (Me) return Me;
      if (VM(ee)) return "string" === typeof ee.quantized.wire ? ee : {
        quantized: GM(ee.quantized)
      };
      if (void 0 !== ee.type) return HM(ee.type);
      const Pe = xM(ee);
      return Pe && (ee[Pe] = HM(ee[Pe])), ee
    }
    const qM = [Ae, we, Je, Xe, le, Ge, ve];

    function zM(ee, Me, Pe) {
      ee[Me] || Object.defineProperty(ee, Me, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ee[Me].push(Pe)
    }
    const pM = {
        addField(ee, Me, Pe, Be, fe) {
          if (Me >= 63) throw new Error(`Can't define field '${Pe}'.\nSchema instances may only have up to 63 fields.`);
          ee[Me] = Object.assign(ee[Me] || {}, {
            type: Be,
            index: Me,
            name: Pe
          }), Object.defineProperty(ee, De, {
            value: ee[De] || {},
            enumerable: !1,
            configurable: !0
          }), ee[De][Pe] = fe || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ee, ne, {
            value: Me,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ee, Pe, {
            value: Me,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ee[Me].type || VM(ee[Me].type) || (void 0 === ee[Ae] && Object.defineProperty(ee, Ae, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ee[Ae].push(Me));
          const Ee = ee[Me].type;
          if (Ee && "object" === typeof Ee && void 0 !== Ee.stream) {
            if (void 0 !== Ee.array) throw new Error(bM);
            ee[Me].stream = !0, ee[Ge] || Object.defineProperty(ee, Ge, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ee[Ge].includes(Me) || ee[Ge].push(Me);
            const fe = Be?.priority;
            "function" === typeof fe && pM.setStreamPriority(ee, Pe, fe)
          }
        },
        setTag(ee, Me, Pe) {
          const Be = ee[Me];
          if (ee[Be].tag = Pe, ee[ae] || (Object.defineProperty(ee, ae, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ee, oe, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ee[ae].push(Be), Pe < 0) ee[oe][Pe] || (ee[oe][Pe] = []), ee[oe][Pe].push(Be);
          else
            for (let fe = Pe; fe > 0; fe &= fe - 1) {
              const Me = fe & -fe;
              ee[oe][Me] || (ee[oe][Me] = []), ee[oe][Me].push(Be)
            }
        },
        setUnreliable(ee, Me) {
          const Pe = ee[Me];
          if ("string" !== typeof ee[Pe].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Me}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ee[Pe].unreliable = !0, ee[we] || Object.defineProperty(ee, we, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[we].push(Pe)
        },
        setPatchOnly(ee, Me) {
          const Pe = ee[Me];
          if (ee[Pe].fullStateOnly) throw new Error(`field "${Me}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[Pe].patchOnly = !0, zM(ee, Je, Pe), zM(ee, Xe, Pe)
        },
        setDeprecated(ee, Me) {
          const Pe = ee[Me];
          ee[Pe].deprecated = !0, zM(ee, Xe, Pe), Object.defineProperty(ee, Pe, {
            value: ee[Pe],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ee, Me) {
          const Pe = ee[Me];
          if (ee[Pe].patchOnly) throw new Error(`field "${Me}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[Pe].fullStateOnly = !0, zM(ee, le, Pe)
        },
        setStream(ee, Me) {
          const Pe = ee[Me];
          ee[Pe].stream = !0, ee[Ge] || Object.defineProperty(ee, Ge, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Ge].push(Pe)
        },
        setStreamPriority(ee, Me, Pe) {
          const Be = ee[Me];
          ee[Ve] || Object.defineProperty(ee, Ve, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Ve][Be] = Pe
        },
        getStreamPriority: (ee, Me) => ee?.[Ve]?.[Me],
        defineField(ee, Me, Pe, Be, fe) {
          const Ee = TM(fe, `${ee.name}.${Be}`),
            {
              complexTypeKlass: Ne,
              childType: Qe
            } = YM(Ee);
          pM.addField(Me, Pe, Be, Ee, IB(Be, Pe, Qe, Ne)), Me[De][Be] && Object.defineProperty(ee.prototype, Be, Me[De][Be]), ("string" === typeof Ee || VM(Ee)) && (Me[ve] || Object.defineProperty(Me, ve, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Me[ve][Pe] = "string" === typeof Ee ? MM[Ee] : CM(Ee.quantized))
        },
        setFields(ee, Me) {
          const Pe = ee.prototype.constructor;
          WM.register(Pe);
          const Be = Object.getPrototypeOf(Pe),
            fe = Be && Be[Symbol.metadata],
            Ee = pM.initialize(Pe);
          Pe[Fe] || (Pe[Fe] = aB[Fe]), Pe[ge] || (Pe[ge] = aB[ge]), Pe[Ue] || (Pe[Ue] = aB[Ue]), Pe.prototype.toJSON || (Pe.prototype.toJSON = aB.prototype.toJSON);
          let Ne = Ee[ne] ?? (fe && fe[ne]) ?? -1;
          Ne++, Ee[ve] || Object.defineProperty(Ee, ve, {
            value: fe?.[ve] ? [...fe[ve]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Qe in Me) {
            if (void 0 !== Ee[Qe]) throw new Error(`@colyseus/schema: Duplicate '${Qe}' definition on '${Pe.name||"(anonymous)"}'.`);
            pM.defineField(Pe, Ee, Ne, Qe, Me[Qe]), Ne++
          }
          return ee
        },
        isDeprecated: (ee, Me) => !0 === ee[Me].deprecated,
        initialize(ee) {
          const Me = Object.getPrototypeOf(ee),
            Pe = Me[Symbol.metadata];
          let Be = ee[Symbol.metadata] ?? Object.create(null);
          if (Me !== aB && Be === Pe && (Be = Object.create(null), Pe)) {
            Object.setPrototypeOf(Be, Pe), Object.defineProperty(Be, ne, {
              value: Pe[ne],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Pe[ae] && (Object.defineProperty(Be, ae, {
              value: [...Pe[ae]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Be, oe, {
              value: {
                ...Pe[oe]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ee of qM) {
              const Me = Pe[ee];
              void 0 !== Me && Object.defineProperty(Be, ee, {
                value: [...Me],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Be, De, {
              value: {
                ...Pe[De]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ee, Symbol.metadata, {
            value: Be,
            writable: !1,
            configurable: !0
          }), Be
        },
        isValidInstance: ee => ee.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ee.constructor[Symbol.metadata], ne),
        getFields(ee) {
          const Me = ee[Symbol.metadata],
            Pe = {};
          for (let Be = 0; Be <= Me[ne]; Be++) Pe[Me[Be].name] = Me[Be].type;
          return Pe
        },
        hasViewTagAtIndex: (ee, Me) => ee?.[ae]?.includes(Me),
        hasUnreliableAtIndex: (ee, Me) => ee?.[we]?.includes(Me),
        hasPatchOnlyAtIndex: (ee, Me) => ee?.[Je]?.includes(Me),
        hasFullStateOnlyAtIndex: (ee, Me) => ee?.[le]?.includes(Me),
        hasStreamAtIndex: (ee, Me) => ee?.[Ge]?.includes(Me)
      },
      cM = (ee, Me, Pe) => ee(Me, Pe);
    class jM {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ee) {
        this.ops = new Uint8Array(Math.max(ee + 1, 1))
      }
      record(ee, Me) {
        const Pe = this.ops[ee];
        0 === Pe ? this.ops[ee] = Me : (Pe === fe.DELETE || Pe === fe.ADD && Me === fe.DELETE_AND_ADD) && (this.ops[ee] = fe.DELETE_AND_ADD), ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordDelete(ee, Me) {
        this.ops[ee] = Me, ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordRaw(ee, Me) {
        this.record(ee, Me)
      }
      operationAt(ee) {
        const Me = this.ops[ee];
        return 0 === Me ? void 0 : Me
      }
      setOperationAt(ee, Me) {
        this.ops[ee] = Me
      }
      forEach(ee) {
        this.forEachWithCtx(ee, cM)
      }
      forEachWithCtx(ee, Me) {
        let Pe = this.dirtyLow,
          Be = this.dirtyHigh;
        const fe = this.ops;
        for (; 0 !== Pe;) {
          const Be = Pe & -Pe,
            Ee = 31 - Math.clz32(Be);
          Pe ^= Be, Me(ee, Ee, fe[Ee])
        }
        for (; 0 !== Be;) {
          const Pe = Be & -Be,
            Ee = 31 - Math.clz32(Pe) + 32;
          Be ^= Pe, Me(ee, Ee, fe[Ee])
        }
      }
      size() {
        return hM(this.dirtyLow) + hM(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class sM {
      hd = new Map;
      pureOps = [];
      record(ee, Me) {
        const Pe = this.hd.get(ee);
        void 0 === Pe ? this.hd.set(ee, Me) : (Pe === fe.DELETE || Pe === fe.ADD && Me === fe.DELETE_AND_ADD) && this.hd.set(ee, fe.DELETE_AND_ADD)
      }
      recordDelete(ee, Me) {
        this.hd.set(ee, Me)
      }
      recordRaw(ee, Me) {
        this.hd.set(ee, Me)
      }
      recordPure(ee) {
        this.pureOps.push([this.hd.size, ee])
      }
      operationAt(ee) {
        return this.hd.get(ee)
      }
      setOperationAt(ee, Me) {
        this.hd.has(ee) && this.hd.set(ee, Me)
      }
      forEach(ee) {
        this.forEachWithCtx(ee, cM)
      }
      forEachWithCtx(ee, Me) {
        const Pe = this.pureOps;
        if (Pe.length > 0) {
          let Be = 0,
            fe = 0;
          for (const [Ee, Ne] of this.hd) {
            for (; Be < Pe.length && Pe[Be][0] <= fe;) {
              const fe = Pe[Be++][1];
              Me(ee, -fe, fe)
            }
            Me(ee, Ee, Ne), fe++
          }
          for (; Be < Pe.length;) {
            const fe = Pe[Be++][1];
            Me(ee, -fe, fe)
          }
        } else
          for (const [Be, fe] of this.hd) Me(ee, Be, fe)
      }
      size() {
        return this.hd.size + this.pureOps.length
      }
      has() {
        return this.hd.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.hd.clear(), this.pureOps.length = 0
      }
      shift(ee) {
        const Me = new Map;
        for (const [Pe, Be] of this.hd) Me.set(Pe + ee, Be);
        this.hd = Me
      }
    }

    function hM(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }

    function tM(ee) {
      if (void 0 === ee) return 0;
      let Me = 0;
      for (let Pe = 0, Be = ee.length; Pe < Be; Pe++) {
        const Be = ee[Pe];
        Be < 32 && (Me |= 1 << Be)
      }
      return Me
    }

    function eP(ee) {
      const Me = ee.constructor;
      if (Object.prototype.hasOwnProperty.call(Me, be)) return Me[be];
      const Pe = Me[Symbol.metadata],
        Be = pM.isValidInstance(ee),
        fe = (Pe?.[ae]?.length ?? 0) > 0,
        Ee = function(ee) {
          const Me = [],
            Pe = [],
            Be = [],
            fe = [],
            Ee = ee?.[ne];
          if (void 0 === Ee) return {
            names: Me,
            types: Pe,
            tags: Be,
            encoders: fe
          };
          const Ne = ee[ve];
          for (let Qe = 0; Qe <= Ee; Qe++) {
            const Ee = ee[Qe];
            void 0 !== Ee ? (Me[Qe] = Ee.name, Pe[Qe] = Ee.type, Be[Qe] = Ee.tag, fe[Qe] = Ne?.[Qe]) : (Me[Qe] = void 0, Pe[Qe] = void 0, Be[Qe] = void 0, fe[Qe] = void 0)
          }
          return {
            names: Me,
            types: Pe,
            tags: Be,
            encoders: fe
          }
        }(Pe),
        Ne = Be && !fe ? void 0 : Me[Ke],
        Qe = {
          encoder: Me[ge],
          filter: Ne,
          metadata: Pe,
          isSchema: Be,
          filterBitmask: Be ? tM(Pe?.[ae]) : 0,
          hasAnyFullStateOnly: (Pe?.[le]?.length ?? 0) > 0,
          hasAnyUnreliable: (Pe?.[we]?.length ?? 0) > 0,
          hasAnyStream: (Pe?.[Ge]?.length ?? 0) > 0,
          hasAnyView: fe,
          fullStateOnlyBitmask: tM(Pe?.[le]),
          unreliableBitmask: tM(Pe?.[we]),
          streamBitmask: tM(Pe?.[Ge]),
          names: Ee.names,
          types: Ee.types,
          tags: Ee.tags,
          encoders: Ee.encoders
        };
      return Object.defineProperty(Me, be, {
        value: Qe,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Qe
    }

    function MP(ee, Me) {
      if (void 0 !== ee.parentRef && Me(ee.parentRef, ee._parentIndex)) return !0;
      for (let Pe = ee.extraParents; void 0 !== Pe; Pe = Pe.next)
        if (Me(Pe.ref, Pe.index)) return !0;
      return !1
    }
    const PP = (ee, Me) => {
        ee.isFieldUnreliable(Me) ? ee.ensureUnreliableRecorder().record(Me, fe.ADD) : ee.record(Me, fe.ADD)
      },
      BP = (ee, Me) => ee(Me);

    function fP(ee, Me, Pe) {
      const Be = ee.refTarget;
      if (void 0 !== Be[Oe]) {
        if (ee.isPatchOnly) return;
        if (Array.isArray(Be.items)) {
          const ee = Be.items;
          for (let Be = 0, fe = ee.length; Be < fe; Be++) void 0 !== ee[Be] && Pe(Me, Be)
        } else if (void 0 !== Be.journal)
          for (const [ee, fe] of Be.journal.keyByIndex) Be.$items.has(fe) && Pe(Me, ee);
        else if (void 0 !== Be.$items)
          for (const ee of Be.$items.keys()) Pe(Me, ee)
      } else {
        const fe = ee.metadata;
        if (!fe) return;
        const Ee = fe[ne] ?? -1,
          Ne = fe[Xe],
          Qe = ee.encDescriptor.names;
        for (let ee = 0; ee <= Ee; ee++) {
          const fe = Qe[ee];
          if (void 0 === fe) continue;
          if (Ne && Ne.includes(ee)) continue;
          const Ee = Be[fe];
          void 0 !== Ee && null !== Ee && Pe(Me, ee)
        }
      }
    }

    function EP(ee, Me, Pe, Be) {
      ! function(ee, Me, Pe) {
        if (!Me) return;
        const Be = Me[me],
          fe = !Be._isSchema;
        let Ee;
        fe ? (Me = Be.parent, Pe = Be.parentIndex, Ee = Me?.[me].metadata) : Ee = Be.metadata;
        const Ne = (Ee?.[Je]?.includes(Pe) ? bP : 0) | (Ee?.[le]?.includes(Pe) ? vP : 0),
          Qe = Be.flags & aP | Ne,
          Fe = ee.flags;
        ee.flags = Fe | Qe;
        Qe & ~Fe & vP && (ee.reset(), ee.unreliableRecorder?.reset());
        const ge = ee.root?.types;
        if (!ge?.hasFilters) return;
        const Ue = Ee?.[ae]?.includes(Pe) ?? !1,
          Ke = Ee?.[Ge]?.includes(Pe) ?? !1,
          ke = Be.isFiltered || Ue || Ke;
        if (ee.isFiltered = ke, Ke && !fe) {
          ee.isStreamCollection = !0;
          const Me = nM(ee.ref);
          if (void 0 === Me.priority) {
            const ee = pM.getStreamPriority(Ee, Pe);
            void 0 !== ee && (Me.priority = ee)
          }
          ee.root?.registerStream(ee.ref)
        }
        if (ke) {
          const Me = QP(ee);
          ee.isVisibilitySharedWithParent = Be.isFiltered && Me && !Ke && (!Ue || fe && Ee[Pe].tag !== dB)
        }
      }(ee, Me, Pe), ee.isFullStateOnly || (ee.has() && ee.root?.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && ee.root?.enqueueUnreliable(ee), ee.has() || ee.unreliableRecorder?.has() || ee.root?.enqueueChangeTree(ee))
    }

    function NP(ee) {
      const Me = ee.pendingFilterRefresh;
      for (let Pe = 0; Pe < Me.length; Pe++) {
        const ee = Me[Pe];
        0 !== (ee.flags & AP) && FP(ee)
      }
      Me.length = 0
    }

    function QP(ee) {
      return ee._isSchema || "string" !== typeof ee.refTarget[Oe]
    }

    function FP(ee) {
      ee.flags &= ~AP;
      const Me = ee.root;
      if (void 0 === Me || void 0 === ee.parentRef) return;
      const Pe = QP(ee);
      let Be = iP(ee, ee.parentRef, ee._parentIndex, Pe);
      for (let Ee = ee.extraParents; void 0 !== Ee && Be !== kP; Ee = Ee.next) Be |= iP(ee, Ee.ref, Ee.index, Pe);
      if (0 === Be) return;
      ee.isVisibilitySharedWithParent = 0 !== (Be & KP);
      const fe = 0 === (Be & UP);
      fe !== ee.isFiltered && (ee.isFiltered = fe, fe || ee.isFullStateOnly || (ee.forEachLiveWithCtx(ee, PP), ee.has() && Me.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && Me.enqueueUnreliable(ee)), ee.forEachChildWithCtx(ee, dP))
    }
    const gP = 1,
      UP = 2,
      KP = 4,
      kP = gP | UP | KP;

    function iP(ee, Me, Pe, Be) {
      const fe = Me[me];
      if (fe.root !== ee.root || ! function(ee, Me, Pe) {
          const Be = Me.refTarget;
          if (Me.isArray) {
            const Me = Be.items,
              fe = Me[Pe];
            if (void 0 !== fe && fe[me] === ee) return !0;
            for (let Pe = 0, Be = Me.length; Pe < Be; Pe++) {
              const Be = Me[Pe];
              if (void 0 !== Be && Be[me] === ee) return !0
            }
            return !1
          }
          const fe = Me.getValue(Pe);
          return void 0 !== fe && fe[me] === ee
        }(ee, fe, Pe)) return 0;
      fe.flags & AP && FP(fe);
      let Ee = gP;
      if (fe._isSchema) {
        void 0 !== fe.encDescriptor.tags[Pe] || fe.isFieldStream(Pe) || (fe.isFiltered ? Be && (Ee |= KP) : Ee |= UP)
      } else if (fe.isFiltered) {
        if (Be && !fe.isStreamCollection) {
          const ee = fe.parent?.[me];
          (ee?._isSchema ? ee.encDescriptor.tags[fe.parentIndex] : void 0) !== dB && (Ee |= KP)
        }
      } else Ee |= UP;
      return Ee
    }
    const dP = (ee, Me, Pe) => {
      FP(Me)
    };

    function mP(ee, Me, Pe, Be) {
      if (ee.addParent(Me, Be), !Pe) return;
      const fe = Pe.add(ee);
      Pe !== ee.root && (ee.root = Pe, EP(ee, Me, Be));
      const Ee = Me?.[me];
      if (void 0 !== Ee && void 0 !== Ee.subscribedViews && void 0 !== Me[Oe] && function(ee, Me, Pe, Be) {
          const fe = ee.subscribedViews;
          if (void 0 === fe) return;
          const Ee = ee.isStreamCollection,
            Ne = Ee ? ee.ref : void 0,
            Qe = Ee ? void 0 : Pe[me];
          for (let Fe = 0, ge = fe.length; Fe < ge; Fe++) {
            let ee = fe[Fe];
            for (; 0 !== ee;) {
              const Pe = ee & -ee;
              ee ^= Pe;
              const ge = 32 * Fe + (31 - Math.clz32(Pe)),
                Ue = Be.activeViews.get(ge),
                Ke = Ue?.deref();
              void 0 !== Ke ? Ee ? JM(Ne, ge, Me) : void 0 !== Qe && Ke.markVisible(Qe) : fe[Fe] &= ~Pe
            }
          }
        }(Ee, Be, ee.ref, Pe), fe) {
        let Me = ZP[SP];
        void 0 === Me && (Me = {
          parentRef: void 0,
          root: void 0
        }, ZP[SP] = Me), Me.parentRef = ee.ref, Me.root = Pe, SP++, RP(ee, Me, rP), SP--
      }
    }

    function OP(ee, Me, Pe) {
      ee(Me, Pe)
    }

    function RP(ee, Me, Pe) {
      const Be = ee.refTarget;
      if (Be[Oe]) {
        if ("string" !== typeof Be[Oe]) {
          const ee = Be.items;
          if (void 0 !== ee)
            for (let Be = 0, fe = ee.length; Be < fe; Be++) {
              const fe = ee[Be];
              fe && Pe(Me, fe[me], Be)
            } else {
              const ee = Be.$items,
                fe = Be._collectionIndexes;
              for (const Be of ee.keys()) {
                const Ee = ee.get(Be);
                Ee && Pe(Me, Ee[me], fe?.[Be] ?? Be)
              }
            }
        }
      } else {
        const fe = ee.metadata,
          Ee = fe?.[Ae];
        if (!Ee) return;
        const Ne = ee.encDescriptor.names;
        for (let ee = 0, Qe = Ee.length; ee < Qe; ee++) {
          const fe = Ee[ee],
            Qe = Be[Ne[fe]];
          Qe && Pe(Me, Qe[me], fe)
        }
      }
    }

    function uP(ee, Me, Pe) {
      Me.root !== ee ? Me.setRoot(ee) : ee.add(Me)
    }
    const ZP = [];
    let SP = 0;

    function rP(ee, Me, Pe) {
      if (Me.root === ee.root) return ee.root.add(Me), void ee.root.moveNextToParent(Me);
      Me.setParent(ee.parentRef, ee.root, Pe)
    }

    function IP(ee, Me, Pe) {
      const Be = (3 & Pe) << 3;
      return Pe < 4 ? ee >>> Be & 255 : Me >>> Be & 255
    }
    const DP = (ee, Me, Pe) => ee(Me, Pe);
    const bP = 16,
      vP = 32,
      nP = 128,
      AP = 256,
      aP = bP | vP;
    class oP {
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
        return 0 !== (this.flags & bP)
      }
      set isPatchOnly(ee) {
        this.flags = ee ? this.flags | bP : this.flags & ~bP
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & vP)
      }
      set isFullStateOnly(ee) {
        this.flags = ee ? this.flags | vP : this.flags & ~vP
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ee) {
        this.flags = ee ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & nP)
      }
      set needsRestage(ee) {
        this.flags = ee ? this.flags | nP : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new jM(this.metadata?.[ne] ?? 0) : new sM), this.unreliableRecorder
      }
      isFieldUnreliable(ee) {
        const Me = this.encDescriptor;
        return !!Me.hasAnyUnreliable && (ee < 32 ? 0 !== (Me.unreliableBitmask & 1 << ee) : pM.hasUnreliableAtIndex(this.metadata, ee))
      }
      isFieldFullStateOnly(ee) {
        if (this.isFullStateOnly) return !0;
        const Me = this.encDescriptor;
        return !!Me.hasAnyFullStateOnly && (ee < 32 ? 0 !== (Me.fullStateOnlyBitmask & 1 << ee) : pM.hasFullStateOnlyAtIndex(this.metadata, ee))
      }
      isFieldStream(ee) {
        const Me = this.encDescriptor;
        return !!Me.hasAnyStream && (ee < 32 ? 0 !== (Me.streamBitmask & 1 << ee) : pM.hasStreamAtIndex(this.metadata, ee))
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        this.ref = ee, this.refTarget = Me;
        const Pe = eP(ee);
        this.encDescriptor = Pe, this.metadata = Pe.metadata;
        const Be = Pe.isSchema;
        if (this._isSchema = Be, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Be) {
          const ee = this.metadata?.[ne] ?? 0;
          ee > 7 && (this.ops = new Uint8Array(ee + 1))
        } else this.collDirty = new Map
      }
      _opAt(ee) {
        const Me = this.ops;
        if (void 0 !== Me) return Me[ee];
        const Pe = (3 & ee) << 3;
        return ee < 4 ? this.opsLow >>> Pe & 255 : this.opsHigh >>> Pe & 255
      }
      _opPut(ee, Me) {
        const Pe = this.ops;
        if (void 0 !== Pe) return void(Pe[ee] = Me);
        const Be = (3 & ee) << 3,
          fe = ~(255 << Be);
        ee < 4 ? this.opsLow = this.opsLow & fe | Me << Be : this.opsHigh = this.opsHigh & fe | Me << Be
      }
      _markDirty(ee) {
        ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      record(ee, Me) {
        if (this._isSchema) {
          const Pe = this._opAt(ee);
          0 === Pe ? this._opPut(ee, Me) : (Pe === fe.DELETE || Pe === fe.ADD && Me === fe.DELETE_AND_ADD) && this._opPut(ee, fe.DELETE_AND_ADD), this._markDirty(ee)
        } else {
          const Pe = this.collDirty,
            Be = Pe.get(ee);
          let Ee;
          Ee = void 0 === Be ? Me : Be === fe.DELETE || Be === fe.ADD && Me === fe.DELETE_AND_ADD ? fe.DELETE_AND_ADD : Be, Pe.set(ee, Ee)
        }
      }
      recordDelete(ee, Me) {
        this._isSchema ? (this._opPut(ee, Me), this._markDirty(ee)) : this.collDirty.set(ee, Me)
      }
      recordRaw(ee, Me) {
        this._isSchema ? (this._opPut(ee, Me), this._markDirty(ee)) : this.collDirty.set(ee, Me)
      }
      recordPure(ee) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ee])
      }
      operationAt(ee) {
        if (this._isSchema) {
          const Me = this._opAt(ee);
          return 0 === Me ? void 0 : Me
        }
        return this.collDirty.get(ee)
      }
      setOperationAt(ee, Me) {
        if (this._isSchema) this._opPut(ee, Me);
        else {
          const Pe = this.collDirty;
          Pe.has(ee) && Pe.set(ee, Me)
        }
      }
      forEach(ee) {
        this.forEachWithCtx(ee, DP)
      }
      forEachWithCtx(ee, Me) {
        if (this._isSchema) {
          let Pe = this.dirtyLow,
            Be = this.dirtyHigh;
          const fe = this.ops;
          if (void 0 !== fe) {
            for (; 0 !== Pe;) {
              const Be = Pe & -Pe,
                Ee = 31 - Math.clz32(Be);
              Pe ^= Be, Me(ee, Ee, fe[Ee])
            }
            for (; 0 !== Be;) {
              const Pe = Be & -Be,
                Ee = 31 - Math.clz32(Pe) + 32;
              Be ^= Pe, Me(ee, Ee, fe[Ee])
            }
          } else {
            const Be = this.opsLow,
              fe = this.opsHigh;
            for (; 0 !== Pe;) {
              const Ee = Pe & -Pe,
                Ne = 31 - Math.clz32(Ee);
              Pe ^= Ee, Me(ee, Ne, IP(Be, fe, Ne))
            }
          }
          return
        }
        const Pe = this.collDirty,
          Be = this.collPureOps;
        if (void 0 !== Be && Be.length > 0) {
          let fe = 0,
            Ee = 0;
          for (const [Ne, Qe] of Pe) {
            for (; fe < Be.length && Be[fe][0] <= Ee;) {
              const Pe = Be[fe++][1];
              Me(ee, -Pe, Pe)
            }
            Me(ee, Ne, Qe), Ee++
          }
          for (; fe < Be.length;) {
            const Pe = Be[fe++][1];
            Me(ee, -Pe, Pe)
          }
        } else
          for (const [fe, Ee] of Pe) Me(ee, fe, Ee)
      }
      size() {
        return this._isSchema ? hM(this.dirtyLow) + hM(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ee, Me) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Pe = this.collDirty,
          Be = new Map,
          Ee = !this.paused && !this.isFullStateOnly;
        if (ee > 0)
          for (const [fe, Ne] of Pe) fe < ee && Be.set(fe, Ne);
        if (Ee)
          for (let Ne = 0; Ne < Me; Ne++) Be.set(ee + Ne, fe.ADD);
        for (const [fe, Ne] of Pe) fe >= ee && Be.set(fe + Me, Ne);
        this.collDirty = Be, Ee && this.root?.enqueueChangeTree(this)
      }
      removeAt(ee, Me) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Pe = this.collDirty,
          Be = ee + Me;
        let fe = !1;
        for (const Ne of Pe.keys())
          if (Ne >= Be) {
            fe = !0;
            break
          } if (!fe) {
          for (let Me = ee; Me < Be; Me++) Pe.delete(Me);
          return
        }
        const Ee = new Map;
        for (const [Ne, Qe] of Pe) Ne < ee ? Ee.set(Ne, Qe) : Ne >= Be && Ee.set(Ne - Me, Qe);
        this.collDirty = Ee
      }
      unshift(ee) {
        this.insertAt(0, ee)
      }
      setRoot(ee) {
        ! function(ee, Me) {
          ee.root = Me;
          const Pe = Me.add(ee);
          EP(ee, ee.parent, ee.parentIndex), Pe && RP(ee, Me, uP)
        }(this, ee)
      }
      setParent(ee, Me, Pe) {
        mP(this, ee, Me, Pe)
      }
      forEachChild(ee) {
        RP(this, ee, OP)
      }
      forEachChildWithCtx(ee, Me) {
        RP(this, ee, Me)
      }
      forEachLive(ee) {
        fP(this, ee, BP)
      }
      forEachLiveWithCtx(ee, Me) {
        fP(this, ee, Me)
      }
      operation(ee) {
        this.paused || this.isFullStateOnly || (this.recordPure(ee), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ee, Me, Pe) {
        if (!this.paused && !this.isFieldFullStateOnly(ee)) {
          if (this.isFieldUnreliable(ee) && !this.isNew) {
            const Be = this.ensureUnreliableRecorder();
            return Pe ? Be.recordRaw(ee, Me) : Be.record(ee, Me), void this.root?.enqueueUnreliable(this)
          }
          Pe ? this.recordRaw(ee, Me) : this.record(ee, Me), this.root?.enqueueChangeTree(this)
        }
      }
      change(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.ADD;
        this._routeAndRecord(ee, Me, !1)
      }
      indexedOperation(ee, Me) {
        this._routeAndRecord(ee, Me, !0)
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
        const Me = this.paused;
        this.paused = !0;
        try {
          return ee()
        } finally {
          this.paused = Me
        }
      }
      markDirty(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.ADD;
        const Pe = this.paused;
        this.paused = !1;
        try {
          this.change(ee, Me)
        } finally {
          this.paused = Pe
        }
      }
      getValue(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ke](ee, Me)
      }
      delete(ee, Me) {
        if (void 0 === ee) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ee}'`)
          } catch (Ef) {
            console.warn(Ef)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ee)) return this.getValue(ee);
        const Pe = this.isFieldUnreliable(ee) && !this.isNew;
        Pe ? this.ensureUnreliableRecorder().recordDelete(ee, Me ?? fe.DELETE) : this.recordDelete(ee, Me ?? fe.DELETE);
        const Be = this.getValue(ee);
        return Be && Be[me] && this.root?.remove(Be[me]), Pe ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Be
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ue]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ue]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ue]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ee = ee => {
          if (ee < 0) return;
          const Me = this.getValue(ee);
          Me && Me[me] && Me[me].discardAll()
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
      addParent(ee, Me) {
        ! function(ee, Me, Pe) {
          if (ee.parentRef) {
            if (ee.parentRef[me] === Me[me]) return void(ee._parentIndex = Pe);
            if (MP(ee, ((ee, Pe) => ee[me] === Me[me]))) return void(ee._parentIndex = Pe)
          }
          void 0 === ee.parentRef ? (ee.parentRef = Me, ee._parentIndex = Pe) : (ee.extraParents = {
            ref: ee.parentRef,
            index: ee._parentIndex,
            next: ee.extraParents
          }, ee.parentRef = Me, ee._parentIndex = Pe)
        }(this, ee, Me)
      }
      setParentIndex(ee, Me) {
        ! function(ee, Me, Pe) {
          if (void 0 !== ee.extraParents)
            if (ee.parentRef[me] !== Me[me]) {
              for (let Be = ee.extraParents; void 0 !== Be; Be = Be.next)
                if (Be.ref[me] === Me[me]) return void(Be.index = Pe)
            } else ee._parentIndex = Pe;
          else ee._parentIndex = Pe
        }(this, ee, Me)
      }
      removeParent() {
        return function(ee, Me) {
          if (ee.parentRef && ee.parentRef[me] === Me[me]) return ee.extraParents ? (ee.parentRef = ee.extraParents.ref, ee._parentIndex = ee.extraParents.index, ee.extraParents = ee.extraParents.next) : (ee.parentRef = void 0, ee._parentIndex = void 0), !0;
          let Pe = ee.extraParents,
            Be = null;
          for (; Pe;) {
            if (Pe.ref[me] === Me[me]) return Be ? Be.next = Pe.next : ee.extraParents = Pe.next, !0;
            Be = Pe, Pe = Pe.next
          }
          return void 0 === ee.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ee) {
        return function(ee, Me) {
          if (void 0 !== ee.parentRef && Me(ee.parentRef, ee._parentIndex)) return {
            ref: ee.parentRef,
            index: ee._parentIndex
          };
          for (let Pe = ee.extraParents; void 0 !== Pe; Pe = Pe.next)
            if (Me(Pe.ref, Pe.index)) return {
              ref: Pe.ref,
              index: Pe.index
            }
        }(this, ee)
      }
      hasParent(ee) {
        return MP(this, ee)
      }
      indexInParent(ee) {
        return function(ee, Me) {
          if (ee.parentRef && ee.parentRef[me] === Me[me]) return ee._parentIndex;
          for (let Pe = ee.extraParents; void 0 !== Pe; Pe = Pe.next)
            if (Pe.ref[me] === Me[me]) return Pe.index
        }(this, ee)
      }
      getAllParents() {
        return function(ee) {
          const Me = [];
          ee.parentRef && Me.push({
            ref: ee.parentRef,
            index: ee._parentIndex
          });
          let Pe = ee.extraParents;
          for (; Pe;) Me.push({
            ref: Pe.ref,
            index: Pe.index
          }), Pe = Pe.next;
          return Me
        }(this)
      }
    }
    class wP {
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
        const Me = this.ref;
        if (Me[Oe]) {
          if ("string" !== typeof Me[Oe])
            for (const [Pe, Be] of Me.entries()) Be && ee(Be[me], Me._collectionIndexes?.[Pe] ?? Pe);
          return
        }
        const Pe = Me.constructor,
          Be = Pe?.[Symbol.metadata];
        if (!Be) return;
        const fe = Be[Ae] ?? [];
        for (let Ee = 0; Ee < fe.length; Ee++) {
          const Pe = fe[Ee],
            Ne = Me[Be[Pe].name];
          Ne && ee(Ne[me], Pe)
        }
      }
      forEachChildWithCtx(ee, Me) {
        this.forEachChild(((Pe, Be) => Me(ee, Pe, Be)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function JP(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      var Pe;
      Object.defineProperty(ee, me, {
        value: (Pe = Me, new wP(Pe)),
        enumerable: !1,
        writable: !0
      })
    }

    function XP(ee, Me, Pe, Be, Ee, Ne, Fe) {
      void 0 !== Fe ? Fe(Me, Be, Ne) : "string" === typeof Pe ? MM[Pe]?.(Me, Be, Ne) : null != Pe[Symbol.metadata] ? (MM.number(Me, Be[Qe], Ne), (Ee & fe.ADD) === fe.ADD && ee.tryEncodeTypeId(Me, Pe, Be.constructor, Ne)) : MM.number(Me, Be[Qe], Ne)
    }
    const lP = function(ee, Me, Pe, Be, Ee, Ne, Qe, Fe) {
        if (Me[Ne.offset++] = 255 & (Be | Ee), Ee === fe.DELETE) return;
        const ge = Pe.encDescriptor,
          Ue = Pe.ref,
          Ke = Ue[re][Be] ?? Ue[ge.names[Be]];
        XP(ee, Me, ge.types[Be], Ke, Ee, Ne, ge.encoders[Be])
      },
      GP = function(ee, Me, Pe, Be, Ee, Ne) {
        if (Me[Ne.offset++] = 255 & Ee, MM.number(Me, Be, Ne), Ee === fe.DELETE) return;
        const Qe = Pe.ref;
        if ((Ee & fe.ADD) === fe.ADD) {
          const ee = Qe.$indexes.get(Be);
          MM.string(Me, ee, Ne)
        }
        XP(ee, Me, Qe[Oe], Qe[ke](Be), Ee, Ne)
      },
      VP = function(ee, Me, Pe, Be, Ee, Ne) {
        if (Me[Ne.offset++] = 255 & Ee, MM.number(Me, Be, Ne), Ee === fe.DELETE) return;
        const Qe = Pe.ref;
        XP(ee, Me, Qe[Oe], Qe[ke](Be), Ee, Ne)
      },
      yP = function(ee, Me, Pe, Be, Ee, Ne) {
        const Qe = Pe.ref;
        (Ee & fe.ADD) === fe.ADD && "function" === typeof Qe.set ? GP(ee, Me, Pe, Be, Ee, Ne) : VP(ee, Me, Pe, Be, Ee, Ne)
      },
      LP = function(ee, Me, Pe, Be, Ee, Ne, Fe, ge) {
        const Ue = Pe.refTarget,
          Ke = Ue[Oe],
          ie = "string" !== typeof Ke;
        let de;
        if (ge && Pe.isFiltered && ie) {
          const ee = Ue.tmpItems[Be];
          if (!ee) return;
          if (de = ee[Qe], Ee === fe.DELETE) Ee = fe.DELETE_BY_REFID;
          else if ((Ee & fe.ADD) === fe.ADD) Ee = fe.ADD_BY_REFID;
          else if ((Ee & fe.MOVE) === fe.MOVE) return
        } else if (Ee === fe.DELETE && ie) {
          const ee = Ue.tmpItems[Be];
          if (!ee) return;
          de = ee[Qe], Ee = fe.DELETE_BY_REFID
        } else de = Be;
        if (Me[Ne.offset++] = 255 & Ee, MM.number(Me, de, Ne), Ee === fe.DELETE || Ee === fe.DELETE_BY_REFID) return;
        XP(ee, Me, Ke, Ue[ke](Be, Fe), Ee, Ne)
      };

    function CP(ee, Me, Pe, Be, Ee, Ne, Fe) {
      const ge = ee.resyncVisited;
      let Ue = ge.get(ee.currentRefId);
      if (void 0 === Ue && ge.set(ee.currentRefId, Ue = new Set), Ue.add(Be), void 0 !== Ee && Pe === fe.ADD && Ee !== Ne) {
        const Pe = Ee[Qe];
        void 0 !== Pe && (ee.root.removeRef(Pe), Fe?.push({
          ref: Me,
          refId: ee.currentRefId,
          op: fe.DELETE,
          dynamicIndex: Be,
          value: void 0,
          previousValue: Ee
        }))
      }
    }

    function WP(ee, Me, Pe, Be) {
      const fe = Me[Qe];
      if (void 0 === fe || Pe.has(fe)) return;
      Pe.add(fe);
      const Ee = Me.constructor[Symbol.metadata],
        Ne = Ee?.[Ae];
      if (void 0 === Ne) return;
      const Fe = Ee[Je];
      for (let Qe = 0; Qe < Ne.length; Qe++) {
        const fe = Ne[Qe];
        if (void 0 !== Fe && Fe.includes(fe)) continue;
        const ge = Ee[fe],
          Ue = Me[ge.name];
        Ue && (aB.is(ge.type) ? WP(ee, Ue, Pe, Be) : YP(ee, Ue, Pe, Be))
      }
    }

    function YP(ee, Me, Pe, Be) {
      const Ee = Me[Re] ?? Me,
        Ne = Ee[Qe];
      if (void 0 === Ne || Pe.has(Ne)) return;
      Pe.add(Ne);
      const Fe = ee.resyncVisited.get(Ne);
      if (void 0 === Fe) return;
      const ge = ee.root;
      Ee[de](Fe, ((ee, Pe) => {
        Be?.push({
          ref: Me,
          refId: Ne,
          op: fe.DELETE,
          dynamicIndex: Pe,
          value: void 0,
          previousValue: ee
        });
        const Ee = ee?.[Qe];
        void 0 !== Ee && ge.removeRef(Ee)
      }), (Me => {
        aB.isSchema(Me) && WP(ee, Me, Pe, Be)
      }))
    }
    const TP = 1,
      xP = 2,
      HP = 3,
      qP = 4,
      zP = 5;

    function pP(ee, Me, Pe, Be, Ee, Ne, Fe, ge, Ue) {
      const Ke = ee.root;
      let ke;
      if ((Me & fe.DELETE) === fe.DELETE) {
        const ee = Ee?.[Qe];
        void 0 !== ee && Ke.removeRef(ee), Me !== fe.DELETE_AND_ADD && Pe[ie](Be), ke = void 0
      }
      if (Me === fe.DELETE);
      else if ("string" === typeof Ne) ke = ZM[Ne](Fe, ge);
      else if (VM(Ne)) ke = function(ee, Me, Pe) {
        return LM(ee, (0, ZM[ee.wire])(Me, Pe))
      }(Ne.quantized, Fe, ge);
      else if (aB.is(Ne)) {
        const Pe = ZM.number(Fe, ge);
        if (ke = Ke.refs.get(Pe), (Me & fe.ADD) === fe.ADD) {
          const Be = ee.getInstanceType(Fe, ge, Ne);
          ke || (ke = ee.createInstanceOfType(Be)), Ke.addRef(Pe, ke, ke !== Ee || Me === fe.DELETE_AND_ADD && ke === Ee)
        }
      } else {
        const Pe = (de = Object.keys(Ne)[0], SM[de]),
          Be = ZM.number(Fe, ge);
        null !== ee.resyncVisited && function(ee, Me) {
          const Pe = ee.resyncVisited;
          Pe.has(Me) || Pe.set(Me, new Set)
        }(ee, Be);
        const ie = Ke.refs.has(Be) ? Ee || Ke.refs.get(Be) : Pe.constructor.initializeForDecoder();
        if (ke = ie.clone(!0), ke[Oe] = Object.values(Ne)[0], Ee) {
          let ee = Ee[Qe];
          if (void 0 !== ee && Be !== ee) {
            (Me & fe.DELETE) !== fe.DELETE && Ke.removeRef(ee);
            const Pe = Ee.entries();
            let Be;
            for (;
              (Be = Pe.next()) && !Be.done;) {
              const [Me, Pe] = Be.value;
              "object" === typeof Pe && (ee = Pe[Qe]), Ue?.push({
                ref: Ee,
                refId: ee,
                op: fe.DELETE,
                field: Me,
                value: void 0,
                previousValue: Pe
              })
            }
          }
        }
        Ke.addRef(Be, ke, ie !== Ee || Me === fe.DELETE_AND_ADD && ie === Ee)
      }
      var de;
      return ke
    }
    const cP = function(ee, Me, Pe, Be, fe) {
        const Ee = Me[Pe.offset++],
          Ne = Be.constructor[Symbol.metadata],
          Qe = Ee >> 6 << 6,
          Fe = Ee % (Qe || 255),
          ge = Ne[Fe];
        if (void 0 === ge) return console.warn("@colyseus/schema: field not defined at", {
          index: Fe,
          ref: Be.constructor.name,
          metadata: Ne
        }), -1;
        const Ue = !0 === ge.deprecated,
          Ke = Ue ? void 0 : Be[ke](Fe),
          ie = pP(ee, Qe, Be, Fe, Ke, ge.type, Me, Pe, fe);
        Ue || (null !== ie && void 0 !== ie && (Be[ge.name] = ie), Ke !== ie && fe?.push({
          ref: Be,
          refId: ee.currentRefId,
          op: Qe,
          field: ge.name,
          value: ie,
          previousValue: Ke
        }))
      },
      jP = function(ee, Me, Pe, Be, Ee) {
        const Ne = Be[Re] ?? Be,
          Qe = Me[Pe.offset++];
        if (Qe === fe.CLEAR) return ee.removeChildRefs(Ne, Ee), void Ne.clear();
        const Fe = ZM.number(Me, Pe),
          ge = Ne[Oe],
          Ue = Ne.constructor.COLLECTION_KIND;
        let Ke;
        (Qe & fe.ADD) === fe.ADD ? Ue === TP ? (Ke = ZM.string(Me, Pe), Ne.setIndex(Fe, Ke)) : Ke = Fe : Ke = Ne.getIndex(Fe);
        const ie = Ne[ke](Fe),
          de = pP(ee, Qe, Be, Fe, ie, ge, Me, Pe, Ee);
        if (null !== ee.resyncVisited && CP(ee, Be, Qe, Ke, ie, de, Ee), null !== de && void 0 !== de) switch (Ue) {
          case TP:
            Ne.$items.set(Ke, de);
            break;
          case xP:
            Ne.$setAt(Fe, de, null !== ee.resyncVisited && Qe === fe.ADD ? fe.REPLACE : Qe);
            break;
          case HP:
          case qP:
          case zP:
            Ne.$items.has(Fe) || (Ne.$items.set(Fe, de), "number" === typeof Ne.$refId && Fe >= Ne.$refId && (Ne.$refId = Fe + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Ne.constructor?.name} \u2014 item at index ${Fe} was not stored.`)
        }
        ie !== de && Ee?.push({
          ref: Be,
          refId: ee.currentRefId,
          op: Qe,
          dynamicIndex: Ke,
          value: de,
          previousValue: ie
        })
      },
      sP = function(ee, Me, Pe, Be, Ee) {
        const Ne = Be[Re] ?? Be;
        let Qe, Fe = Me[Pe.offset++];
        if (Fe === fe.CLEAR) return ee.removeChildRefs(Ne, Ee), void Ne.clear();
        if (Fe === fe.REVERSE) return void Ne.items.reverse();
        if (Fe === fe.DELETE_BY_REFID) {
          const Fe = ZM.number(Me, Pe),
            ge = ee.root.refs.get(Fe);
          if (void 0 === ge) return;
          if (ee.root.removeRef(Fe), Qe = Ne.findIndex((ee => ee === ge)), -1 === Qe) return;
          return Ne[ie](Qe), void Ee?.push({
            ref: Be,
            refId: ee.currentRefId,
            op: fe.DELETE,
            dynamicIndex: Qe,
            value: void 0,
            previousValue: ge
          })
        }
        if (Fe === fe.ADD_BY_REFID) {
          const Be = ZM.number(Me, Pe),
            fe = ee.root.refs.get(Be);
          fe && (Qe = Ne.findIndex((ee => ee === fe))), -1 !== Qe && void 0 !== Qe || (Qe = Ne.length)
        } else Qe = ZM.number(Me, Pe);
        const ge = Ne[Oe];
        let Ue = Qe;
        const Ke = Ne.items[Qe],
          ke = pP(ee, Fe, Be, Qe, Ke, ge, Me, Pe, Ee);
        null !== ee.resyncVisited && CP(ee, Be, Fe, Qe, Ke, ke, Ee), null !== ke && void 0 !== ke && ke !== Ke && Ne.$setAt(Qe, ke, null !== ee.resyncVisited && Fe === fe.ADD ? fe.REPLACE : Fe), Ke !== ke && Ee?.push({
          ref: Be,
          refId: ee.currentRefId,
          op: Fe,
          dynamicIndex: Ue,
          value: ke,
          previousValue: Ke
        })
      };
    class hP extends Error {}

    function tP(ee, Me, Pe, Be) {
      if (!(ee instanceof Me)) throw new hP(`a '${Me.name}' was expected, but '${ee&&ee.constructor.name}' was provided in ${Pe.constructor.name}#${Be}`)
    }
    const eB = (ee, Me) => {
        const Pe = ee.toString(),
          Be = Me.toString();
        return Pe < Be ? -1 : Pe > Be ? 1 : 0
      },
      MB = {
        get: (ee, Me) => "symbol" === typeof Me || isNaN(Me) ? Reflect.get(ee, Me) : ee.items[Me],
        set: (ee, Me, Pe) => {
          if ("symbol" !== typeof Me && !isNaN(Me)) {
            if (void 0 === Pe || null === Pe) ee.$deleteAt(Me);
            else {
              let Be;
              if (Pe[me]) {
                tP(Pe, ee[Oe], ee, Me);
                const Ee = ee.items[Me];
                ee.isMovingItems ? (Be = ee.$wireIndex(Number(Me)), void 0 !== Ee ? Pe[me].isNew ? ee[me].indexedOperation(Be, fe.MOVE_AND_ADD) : (ee[me].getChange(Be) & fe.DELETE) === fe.DELETE ? ee[me].indexedOperation(Be, fe.DELETE_AND_MOVE) : ee[me].indexedOperation(Be, fe.MOVE) : Pe[me].isNew && ee[me].indexedOperation(Be, fe.ADD), Pe[me].setParent(ee, ee[me].root, Be)) : Be = ee.$changeAt(Number(Me), Pe), void 0 !== Ee && Ee[me].root?.remove(Ee[me])
              } else Be = ee.$changeAt(Number(Me), Pe);
              ee.items[Me] = Pe, void 0 !== Be && (ee.tmpItems[Be] = Pe)
            }
            return !0
          }
          return Reflect.set(ee, Me, Pe)
        },
        deleteProperty: (ee, Me) => ("number" === typeof Me ? ee.$deleteAt(Me) : delete ee[Me], !0),
        has: (ee, Me) => "symbol" === typeof Me || isNaN(Number(Me)) ? Reflect.has(ee, Me) : Reflect.has(ee.items, Me)
      };
    class PB {
      [me];
      [Qe];
      [Re];
      [Oe];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[ge] = LP;
      static[Ue] = sP;
      static COLLECTION_KIND = xP;
      static[Ke](ee, Me, Pe) {
        if (!Pe) return !0;
        const Be = ee[Re] ?? ee;
        return "string" === typeof Be[Oe] || Pe.isChangeTreeVisible(Be.tmpItems[Me]?.[me])
      }
      static is(ee) {
        return Array.isArray(ee) || void 0 !== ee.array
      }
      static from(ee) {
        return new PB(...Array.from(ee))
      }
      constructor() {
        this[Oe] = void 0, this[Re] = this;
        const ee = new Proxy(this, MB);
        return Object.defineProperty(this, me, {
          value: new oP(ee, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ee
      }
      static initializeForDecoder() {
        const ee = Object.create(PB.prototype);
        ee.items = [], ee.isMovingItems = !1, ee._needsCompaction = !1, ee[Oe] = void 0, ee[Re] = ee;
        const Me = new Proxy(ee, MB);
        return JP(ee, Me), Me
      }
      set length(ee) {
        0 === ee ? this.clear() : ee < this.items.length ? this.splice(ee, this.length - ee) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[me].pause()
      }
      resumeTracking() {
        this[me].resume()
      }
      untracked(ee) {
        return this[me].untracked(ee)
      }
      get isTrackingPaused() {
        return this[me].paused
      }
      push() {
        const ee = this[Re],
          Me = ee.items,
          Pe = ee.tmpItems,
          Be = ee[me],
          Ee = ee[Oe];
        let Ne = Pe.length;
        for (let Qe = 0, Fe = arguments.length; Qe < Fe; Qe++, Ne++) {
          const Fe = Qe < 0 || arguments.length <= Qe ? void 0 : arguments[Qe];
          if (void 0 === Fe || null === Fe) return;
          "object" === typeof Fe && Ee && tP(Fe, Ee, ee, Qe), Be.indexedOperation(Ne, fe.ADD), Me.push(Fe), Pe.push(Fe), Fe[me]?.setParent(this, Be.root, Ne)
        }
        return Ne
      }
      pop() {
        const ee = this[Re],
          Me = ee.tmpItems,
          Pe = ee.deletedIndexes;
        let Be = -1;
        for (let Ee = Me.length - 1; Ee >= 0; Ee--)
          if (!0 !== Pe[Ee]) {
            Be = Ee;
            break
          } if (Be < 0) return;
        const fe = ee.$isUnsentAdd(Be);
        return ee[me].delete(Be), fe ? ee.$cancelAdd(Be) : Pe[Be] = !0, ee.items.pop()
      }
      at(ee) {
        return ee < 0 && (ee += this.length), this.items[ee]
      }
      $wireIndex(ee) {
        const Me = this.deletedIndexes;
        if (0 === Me.length) return ee;
        const Pe = this.tmpItems;
        let Be = 0;
        for (let fe = 0; fe < Pe.length; fe++)
          if (!0 !== Me[fe]) {
            if (Be === ee) return fe;
            Be++
          } return Pe.length + (ee - Be)
      }
      $isUnsentAdd(ee) {
        const Me = this[me];
        return 0 === (576 & Me.flags) && !Me.paused && "string" !== typeof this[Oe] && Me.operationAt(ee) === fe.ADD
      }
      $cancelAdd(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this[me],
          Be = this.tmpItems[ee];
        this.tmpItems.splice(ee, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ee, 1), Pe.removeAt(ee, 1);
        const fe = Be?.[me];
        void 0 !== fe && void 0 === fe.root && fe.removeParent(this), Me && this.$reindexChildren(ee)
      }
      $reindexChildren(ee, Me) {
        if (!this[me].hasFilteredFields) return;
        if ("string" === typeof this[Oe]) return;
        const Pe = this.tmpItems,
          Be = Pe.length;
        if (void 0 !== Me)
          for (; ee < Be && Pe[ee] === Me[ee];) ee++;
        for (let fe = ee; fe < Be; fe++) Pe[fe]?.[me]?.setParentIndex(this, fe)
      }
      $changeAt(ee, Me) {
        if (void 0 === Me || null === Me) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ee] === Me) return;
        const Pe = void 0 !== this.items[ee] ? "object" === typeof Me ? fe.DELETE_AND_ADD : fe.REPLACE : fe.ADD,
          Be = this.$wireIndex(ee),
          Ee = this[me];
        return Ee.change(Be, Pe), Me[me]?.setParent(this, Ee.root, Be), Be
      }
      $deleteAt(ee, Me) {
        this[me].delete(this.$wireIndex(ee), Me)
      }
      $setAt(ee, Me, Pe) {
        Pe === fe.ADD && void 0 !== this.items[ee] ? this.items.splice(ee, 0, Me) : Pe === fe.DELETE_AND_MOVE ? (this.items.splice(ee, 1), this.items[ee] = Me) : (ee > this.items.length && (this._needsCompaction = !0), this.items[ee] = Me)
      }
      clear() {
        const ee = this[Re];
        if (0 === ee.items.length) return;
        const Me = ee[me];
        Me.forEachChild(((ee, Pe) => {
          Me.root?.remove(ee)
        })), Me.discard(), Me.operation(fe.CLEAR), ee.items.length = 0, ee.tmpItems.length = 0
      } [Ze]() {
        const ee = this[Re] ?? this,
          Me = ee[me];
        if (Me.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Pe = ee.items;
        for (let Be = 0; Be < Pe.length; Be++) Pe[Be]?.[Ze]?.();
        ee.items.length = 0, ee.tmpItems.length = 0, ee.deletedIndexes.length = 0, Me.recycle(), ee[Qe] = void 0
      }
      concat() {
        return new PB(...this.items.concat(...arguments))
      }
      join(ee) {
        return this.items.join(ee)
      }
      reverse() {
        const ee = this[Re],
          Me = ee[me];
        if (Me.has() || ee.deletedIndexes.length > 0) {
          const Me = ee.items.slice().reverse();
          return this.clear(), this.push(...Me), this
        }
        return Me.operation(fe.REVERSE), ee.items.reverse(), ee.tmpItems.reverse(), ee.$reindexChildren(0), this
      }
      shift() {
        const ee = this[Re],
          Me = ee.items;
        if (0 === Me.length) return;
        const Pe = ee[me],
          Be = ee.deletedIndexes;
        let Ee = 0;
        for (; !0 === Be[Ee];) Ee++;
        const Ne = ee.$isUnsentAdd(Ee);
        return Pe.delete(Ee, fe.DELETE), Ne ? ee.$cancelAdd(Ee) : Be[Ee] = !0, Me.shift()
      }
      slice(ee, Me) {
        const Pe = new PB;
        return Pe.push(...this.items.slice(ee, Me)), Pe
      }
      sort() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eB;
        const Me = this[Re];
        Me.isMovingItems = !0;
        const Pe = Me[me];
        return Me.items.sort(ee).forEach(((ee, Me) => Pe.change(Me, fe.REPLACE))), Me.tmpItems.sort(ee), Me.$reindexChildren(0), Me.isMovingItems = !1, this
      }
      splice(ee, Me) {
        const Pe = this[Re],
          Be = Pe[me],
          Ee = Pe.items,
          Ne = Pe.tmpItems,
          Qe = Pe.deletedIndexes,
          Fe = Ee.length,
          ge = Ne.length;
        for (var Ue = arguments.length, Ke = new Array(Ue > 2 ? Ue - 2 : 0), ke = 2; ke < Ue; ke++) Ke[ke - 2] = arguments[ke];
        const ie = Ke.length,
          de = [];
        for (let fe = 0; fe < ge; fe++) !0 !== Qe[fe] && de.push(fe);
        let Oe;
        if (Fe > ee) {
          void 0 === Me && (Me = Fe - ee);
          for (let Ee = ee; Ee < ee + Me; Ee++) {
            const ee = de[Ee],
              Me = Pe.$isUnsentAdd(ee);
            Be.delete(ee, fe.DELETE), Me ? (Oe ??= []).push(ee) : Qe[ee] = !0
          }
        } else Me = 0;
        if (ie > 0) {
          const Ee = de[ee] ?? Fe,
            ge = Math.min(ie, Me);
          for (let ee = 0; ee < ge; ee++) {
            const Me = Ee + ee;
            let Pe;
            const Fe = void 0 !== Oe ? Oe.indexOf(Me) : -1; - 1 !== Fe ? (Oe.splice(Fe, 1), Pe = fe.ADD) : Pe = Qe[Me] ? fe.DELETE_AND_ADD : fe.ADD, Be.indexedOperation(Me, Pe), Ne[Me] = Ke[ee], Qe[Me] = !1, Ke[ee][me]?.setParent(this, Be.root, Me)
          }
          const Ue = ie - ge;
          if (Ue > 0) {
            const ee = Ee + ge;
            Be.insertAt(ee, Ue);
            for (let Me = 0; Me < Ue; Me++) Ke[ge + Me][me]?.setParent(this, Be.root, ee + Me);
            Qe.length > 0 && Qe.splice(ee, 0, ...new Array(Ue).fill(!1)), Ne.splice(ee, 0, ...Ke.slice(ge)), Pe.$reindexChildren(ee + Ue)
          }
        }
        if (void 0 !== Oe && Oe.length > 0) {
          for (let ee = Oe.length - 1; ee >= 0; ee--) Pe.$cancelAdd(Oe[ee], !1);
          Pe.$reindexChildren(Oe[0])
        }
        return Be.root?.enqueueChangeTree(Be), Ee.splice(ee, Me, ...Ke)
      }
      unshift() {
        const ee = this[Re],
          Me = ee[me];
        Me.unshift(arguments.length);
        for (let Be = 0; Be < arguments.length; Be++)(Be < 0 || arguments.length <= Be ? void 0 : arguments[Be])?.[me]?.setParent(this, Me.root, Be);
        const Pe = ee.deletedIndexes;
        return Pe.length > 0 && Pe.unshift(...new Array(arguments.length).fill(!1)), ee.tmpItems.unshift(...arguments), ee.$reindexChildren(arguments.length), ee.items.unshift(...arguments)
      }
      indexOf(ee, Me) {
        return this.items.indexOf(ee, Me)
      }
      lastIndexOf(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ee, Me)
      }
      every(ee, Me) {
        return this.items.every(ee, Me)
      }
      some(ee, Me) {
        return this.items.some(ee, Me)
      }
      forEach(ee, Me) {
        return this.items.forEach(ee, Me)
      }
      map(ee, Me) {
        return this.items.map(ee, Me)
      }
      filter(ee, Me) {
        return this.items.filter(ee, Me)
      }
      reduce(ee, Me) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ee, Me) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ee, Me) {
        return this.items.find(ee, Me)
      }
      findIndex(ee, Me) {
        return this.items.findIndex(ee, Me)
      }
      fill(ee, Me, Pe) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ee, Me, Pe) {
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
        return PB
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
      includes(ee, Me) {
        return this.items.includes(ee, Me)
      }
      flatMap(ee, Me) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ee) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ee, Me) {
        const Pe = this.items.slice();
        return ee < 0 && (ee += this.length), Pe[ee] = Me, new PB(...Pe)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ee) {
        return this.items.slice().sort(ee)
      }
      toSpliced(ee, Me) {
        for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
        const Ee = this.items.slice();
        return Ee.splice.apply(Ee, arguments), Ee
      }
      shuffle() {
        return this.move((ee => {
          let Me = this.items.length;
          for (; 0 != Me;) {
            let ee = Math.floor(Math.random() * Me);
            Me--, [this[Me], this[ee]] = [this[ee], this[Me]]
          }
        }))
      }
      move(ee) {
        return this.isMovingItems = !0, ee(this), this.isMovingItems = !1, this
      } [ke](ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this[Re] ?? this;
        return Me || Pe.deletedIndexes[ee] ? Pe.items[ee] : Pe.tmpItems[ee] || Pe.items[ee]
      } [ie](ee) {
        const Me = this[Re] ?? this;
        Me.items[ee] = void 0, Me._needsCompaction = !0
      } [ue]() {
        const ee = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ee), this.deletedIndexes.length = 0)
      } [Se]() {
        const ee = this[Re] ?? this;
        ee._needsCompaction && (ee._needsCompaction = !1, ee.items = ee.items.filter((ee => void 0 !== ee)))
      } [de](ee, Me, Pe) {
        const Be = this[Re] ?? this,
          fe = Be.items;
        let Ee = !1;
        for (let Ne = 0; Ne < fe.length; Ne++) {
          const Qe = fe[Ne];
          ee.has(Ne) ? Pe(Qe) : (Ee = !0, Me(Qe, Ne), Be[ie](Ne))
        }
        Ee && Be[Se]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ee => "function" === typeof ee.toJSON ? ee.toJSON() : ee))
      }
      clone(ee) {
        let Me;
        return ee ? (Me = new PB, Me.push(...this.items)) : Me = new PB(...this.map((ee => ee[me] ? ee.clone() : ee))), Me
      }
    }
    IM("array", {
      constructor: PB
    });
    class BB {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ee) {
        const Me = this.indexByKey[ee];
        return void 0 === Me ? void 0 : Me
      }
      assign(ee) {
        const Me = this.nextIndex++;
        return this.indexByKey[ee] = Me, this.keyByIndex.set(Me, ee), Me
      }
      snapshot(ee, Me) {
        (this.snapshots ??= new Map).set(ee, Me)
      }
      forgetSnapshot(ee) {
        this.snapshots?.delete(ee)
      }
      snapshotAt(ee) {
        return this.snapshots?.get(ee)
      }
      setIndex(ee, Me) {
        this.keyByIndex.set(ee, Me), this.indexByKey[Me] = ee
      }
      keyOf(ee) {
        return this.keyByIndex.get(ee)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ee] of this.snapshots) {
            const Me = this.keyByIndex.get(ee);
            void 0 !== Me && (delete this.indexByKey[Me], this.keyByIndex.delete(ee))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class fB {
      [me];
      [Qe];
      childType;
      [Oe];
      $items = new Map;
      journal = new BB;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= vM()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= vM()).priority = ee
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[ge] = GP;
      static[Ue] = jP;
      static COLLECTION_KIND = TP;
      static[Ke](ee, Me, Pe) {
        if (!Pe || "string" === typeof ee[Oe]) return !0;
        const Be = ee[ke](Me) ?? ee.journal.snapshotAt(Me);
        return Pe.isChangeTreeVisible(Be[me])
      }
      static is(ee) {
        return void 0 !== ee.map
      }
      constructor(ee) {
        if (Object.defineProperty(this, me, {
            value: new oP(this),
            enumerable: !1,
            writable: !0
          }), this[Oe] = void 0, ee)
          if (ee instanceof Map || ee instanceof fB) ee.forEach(((ee, Me) => this.set(Me, ee)));
          else
            for (const Me in ee) this.set(Me, ee[Me])
      }
      static initializeForDecoder() {
        const ee = Object.create(fB.prototype);
        return ee.$items = new Map, ee.journal = new BB, ee[Oe] = void 0, JP(ee), ee
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return fB
      }
      set(ee, Me) {
        if (void 0 === Me || null === Me) throw new Error(`MapSchema#set('${ee}', ${Me}): trying to set ${Me} value on '${ee}'.`);
        "object" === typeof Me && this[Oe] && tP(Me, this[Oe], this, ee), ee = ee.toString();
        const Pe = this[me],
          Be = void 0 !== Me[me],
          Ee = this.journal;
        let Ne, Qe = Ee.indexOf(ee);
        if (void 0 !== Qe) {
          Ne = fe.REPLACE;
          const Pe = this.$items.get(ee);
          if (Pe === Me) return;
          Be && (Ne = fe.DELETE_AND_ADD, void 0 !== Pe && Pe[me].root?.remove(Pe[me])), void 0 !== Ee.snapshotAt(Qe) && Ee.forgetSnapshot(Qe)
        } else Qe = Ee.assign(ee), Ne = fe.ADD;
        return this.$items.set(ee, Me), Ne === fe.ADD && Pe.isStreamCollection ? void 0 !== Pe.root && AM(this, Pe.root, Qe) : Pe.change(Qe, Ne), Be && Me[me].setParent(this, Pe.root, Qe), this
      }
      get(ee) {
        return this.$items.get(ee)
      }
      getOrInsert(ee, Me) {
        return this.$items.has(ee) ? this.$items.get(ee) : (this.set(ee, Me), Me)
      }
      getOrInsertComputed(ee, Me) {
        if (this.$items.has(ee)) return this.$items.get(ee);
        const Pe = Me(ee);
        return this.set(ee, Pe), Pe
      }
      delete(ee) {
        if (!this.$items.has(ee)) return !1;
        const Me = this.journal.indexOf(ee),
          Pe = this.$items.get(ee),
          Be = this[me];
        if (Be.isStreamCollection) {
          const fe = Be.root;
          let Ee = !1;
          return void 0 !== fe && (Ee = aM(this, fe, this[Qe], Me)), void 0 !== Pe?.[me] && fe?.remove(Pe[me]), this.$items.delete(ee), Ee || this.journal.snapshot(Me, Pe), !0
        }
        return this.journal.snapshot(Me, Pe), Be.delete(Me), this.$items.delete(ee)
      }
      clear() {
        const ee = this[me];
        ee.discard(), ee.forEachChild(((Me, Pe) => {
          ee.root?.remove(Me)
        })), this.journal.reset(), this.$items.clear(), ee.operation(fe.CLEAR)
      } [Ze]() {
        const ee = this[me];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[Ze]?.())), this.$items.clear(), this.journal.reset(), ee.recycle(), this[Qe] = void 0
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
        this[me].pause()
      }
      resumeTracking() {
        this[me].resume()
      }
      untracked(ee) {
        return this[me].untracked(ee)
      }
      get isTrackingPaused() {
        return this[me].paused
      }
      setIndex(ee, Me) {
        this.journal.setIndex(ee, Me)
      }
      getIndex(ee) {
        return this.journal.keyOf(ee)
      } [ke](ee) {
        const Me = this.journal.keyOf(ee);
        return void 0 !== Me ? this.$items.get(Me) : void 0
      } [ie](ee) {
        const Me = this.journal.keyOf(ee);
        void 0 !== Me && (this.$items.delete(Me), this.journal.keyByIndex.delete(ee))
      } [de](ee, Me, Pe) {
        let Be = null;
        if (this.$items.forEach(((fe, Ee) => {
            ee.has(Ee) ? Pe(fe) : ((Be ??= new Set).add(Ee), Me(fe, Ee))
          })), null !== Be) {
          Be.forEach((ee => {
            this.$items.delete(ee), delete this.journal.indexByKey[ee]
          }));
          const ee = [];
          this.journal.keyByIndex.forEach(((Me, Pe) => {
            Be.has(Me) && ee.push(Pe)
          }));
          for (let Me = 0; Me < ee.length; Me++) this.journal.keyByIndex.delete(ee[Me])
        }
      } [ue]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ee) {
        XM(this, ee)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ee => {
          let [Me, Pe] = ee;
          return [Me, "function" === typeof Pe.toJSON ? Pe.toJSON() : Pe]
        })))
      }
      clone(ee) {
        let Me;
        return ee ? Me = Object.assign(new fB, this) : (Me = new fB, this.forEach(((ee, Pe) => {
          ee[me] ? Me.set(Pe, ee.clone()) : Me.set(Pe, ee)
        }))), Me
      }
    }
    IM("map", {
      constructor: fB
    });
    class EB {
      [me];
      [Qe];
      [Oe];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= vM()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= vM()).priority = ee
      }
      static[ge] = VP;
      static[Ue] = jP;
      static COLLECTION_KIND = qP;
      static[Ke](ee, Me, Pe) {
        return !Pe || "string" === typeof ee[Oe] || Pe.isChangeTreeVisible((ee[ke](Me) ?? ee.deletedItems[Me])[me])
      }
      static is(ee) {
        return void 0 !== ee.collection
      }
      constructor(ee) {
        Object.defineProperty(this, me, {
          value: new oP(this),
          enumerable: !1,
          writable: !0
        }), this[Oe] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(EB.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[Oe] = void 0, JP(ee), ee
      }
      add(ee) {
        const Me = this.$refId++,
          Pe = this[me];
        return this.$items.set(Me, ee), Pe.isStreamCollection ? void 0 !== Pe.root && AM(this, Pe.root, Me) : Pe.change(Me), void 0 !== ee[me] && ee[me].setParent(this, Pe.root, Me), Me
      }
      at(ee) {
        const Me = Array.from(this.$items.keys())[ee];
        return this.$items.get(Me)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Me = this.$items.entries();
        let Pe, Be;
        for (;
          (Be = Me.next()) && !Be.done;)
          if (ee === Be.value[1]) {
            Pe = Be.value[0];
            break
          } if (void 0 === Pe) return !1;
        const fe = this[me];
        if (fe.isStreamCollection) {
          const ee = fe.root,
            Me = this.$items.get(Pe);
          return void 0 !== ee && aM(this, ee, this[Qe], Pe), void 0 !== Me?.[me] && ee?.remove(Me[me]), this.deletedItems[Pe] = Me, this.$items.delete(Pe)
        }
        return this.deletedItems[Pe] = fe.delete(Pe), this.$items.delete(Pe)
      }
      clear() {
        const ee = this[me];
        ee.discard(), ee.forEachChild(((Me, Pe) => {
          ee.root?.remove(Me)
        })), this.$items.clear(), ee.operation(fe.CLEAR)
      } [Ze]() {
        const ee = this[me];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[Ze]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[Qe] = void 0
      }
      has(ee) {
        return Array.from(this.$items.values()).some((Me => Me === ee))
      }
      forEach(ee) {
        this.$items.forEach(((Me, Pe, Be) => ee(Me, Pe, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[me].pause()
      }
      resumeTracking() {
        this[me].resume()
      }
      untracked(ee) {
        return this[me].untracked(ee)
      }
      get isTrackingPaused() {
        return this[me].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Me) {}
      getIndex(ee) {
        return ee
      } [ke](ee) {
        return this.$items.get(ee)
      } [ie](ee) {
        this.$items.delete(ee)
      } [de](ee, Me, Pe) {
        let Be = null;
        if (this.$items.forEach(((fe, Ee) => {
            ee.has(Ee) ? Pe(fe) : ((Be ??= []).push(Ee), Me(fe, Ee))
          })), null !== Be)
          for (let fe = 0; fe < Be.length; fe++) this[ie](Be[fe])
      } [ue]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        XM(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Me, Pe) => {
          ee.push("function" === typeof Me.toJSON ? Me.toJSON() : Me)
        })), ee
      }
      clone(ee) {
        let Me;
        return ee ? Me = Object.assign(new EB, this) : (Me = new EB, this.forEach((ee => {
          ee[me] ? Me.add(ee.clone()) : Me.add(ee)
        }))), Me
      }
    }
    IM("collection", {
      constructor: EB
    });
    class NB {
      [me];
      [Qe];
      [Oe];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= vM()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= vM()).priority = ee
      }
      static[ge] = VP;
      static[Ue] = jP;
      static COLLECTION_KIND = HP;
      static[Ke](ee, Me, Pe) {
        return !Pe || "string" === typeof ee[Oe] || Pe.isVisible((ee[ke](Me) ?? ee.deletedItems[Me])[me])
      }
      static is(ee) {
        return void 0 !== ee.set
      }
      constructor(ee) {
        Object.defineProperty(this, me, {
          value: new oP(this),
          enumerable: !1,
          writable: !0
        }), this[Oe] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(NB.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[Oe] = void 0, JP(ee), ee
      }
      add(ee) {
        if (this.has(ee)) return !1;
        const Me = this.$refId++,
          Pe = this[me];
        return this.$items.set(Me, ee), Pe.isStreamCollection ? void 0 !== Pe.root && AM(this, Pe.root, Me) : Pe.change(Me, fe.ADD), void 0 !== ee[me] && ee[me].setParent(this, Pe.root, Me), Me
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Me = this.$items.entries();
        let Pe, Be;
        for (;
          (Be = Me.next()) && !Be.done;)
          if (ee === Be.value[1]) {
            Pe = Be.value[0];
            break
          } if (void 0 === Pe) return !1;
        const fe = this[me];
        if (fe.isStreamCollection) {
          const ee = fe.root,
            Me = this.$items.get(Pe);
          return void 0 !== ee && aM(this, ee, this[Qe], Pe), void 0 !== Me?.[me] && ee?.remove(Me[me]), this.deletedItems[Pe] = Me, this.$items.delete(Pe)
        }
        return this.deletedItems[Pe] = fe.delete(Pe), this.$items.delete(Pe)
      }
      clear() {
        const ee = this[me];
        ee.discard(), this.$items.clear(), ee.operation(fe.CLEAR)
      } [Ze]() {
        const ee = this[me];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[Ze]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[Qe] = void 0
      }
      has(ee) {
        const Me = this.$items.values();
        let Pe, Be = !1;
        for (;
          (Pe = Me.next()) && !Pe.done;)
          if (ee === Pe.value) {
            Be = !0;
            break
          } return Be
      }
      forEach(ee) {
        this.$items.forEach(((Me, Pe, Be) => ee(Me, Pe, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[me].pause()
      }
      resumeTracking() {
        this[me].resume()
      }
      untracked(ee) {
        return this[me].untracked(ee)
      }
      get isTrackingPaused() {
        return this[me].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Me) {}
      getIndex(ee) {
        return ee
      } [ke](ee) {
        return this.$items.get(ee)
      } [ie](ee) {
        this.$items.delete(ee)
      } [de](ee, Me, Pe) {
        let Be = null;
        if (this.$items.forEach(((fe, Ee) => {
            ee.has(Ee) ? Pe(fe) : ((Be ??= []).push(Ee), Me(fe, Ee))
          })), null !== Be)
          for (let fe = 0; fe < Be.length; fe++) this[ie](Be[fe])
      } [ue]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        XM(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Me, Pe) => {
          ee.push("function" === typeof Me.toJSON ? Me.toJSON() : Me)
        })), ee
      }
      clone(ee) {
        let Me;
        return ee ? Me = Object.assign(new NB, this) : (Me = new NB, this.forEach((ee => {
          ee[me] ? Me.add(ee.clone()) : Me.add(ee)
        }))), Me
      }
    }
    IM("set", {
      constructor: NB
    });
    class QB {
      [me];
      [Qe];
      [Oe];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= vM()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= vM()).priority = ee
      }
      static $isStream = !0;
      static[ge] = VP;
      static[Ue] = jP;
      static COLLECTION_KIND = zP;
      static[Ke](ee, Me, Pe) {
        if (!Pe) return !0;
        const Be = ee[ke](Me);
        return void 0 !== Be && Pe.isVisible(Be[me])
      }
      static is(ee) {
        return ee && void 0 !== ee.stream
      }
      constructor() {
        Object.defineProperty(this, me, {
          value: new oP(this),
          enumerable: !1,
          writable: !0
        }), this[Oe] = void 0
      }
      static initializeForDecoder() {
        const ee = Object.create(QB.prototype);
        return ee.$items = new Map, ee.$nextPosition = 0, ee._itemIndex = new Map, ee[Oe] = void 0, JP(ee), ee
      }
      add(ee) {
        if (this._itemIndex.has(ee)) return -1;
        const Me = this.$nextPosition++;
        this.$items.set(Me, ee), this._itemIndex.set(ee, Me);
        const Pe = this[me].root;
        return void 0 !== ee[me] && ee[me].setParent(this, Pe, Me), void 0 !== Pe && AM(this, Pe, Me), Me
      }
      remove(ee) {
        const Me = this._itemIndex.get(ee);
        if (void 0 === Me) return !1;
        this._itemIndex.delete(ee), this.$items.delete(Me);
        const Pe = this[me].root;
        return void 0 !== Pe && (aM(this, Pe, this[Qe], Me), void 0 !== ee[me] && Pe.remove(ee[me])), !0
      }
      has(ee) {
        return this._itemIndex.has(ee)
      }
      clear() {
        const ee = this[me].root;
        if (void 0 !== ee) {
          ! function(ee, Me, Pe) {
            const Be = ee._stream;
            if (void 0 !== Be) {
              Be.broadcastPending.clear();
              for (const ee of Be.sentBroadcast) Be.broadcastDeletes.add(ee);
              Be.sentBroadcast.clear(), Me.forEachActiveView((ee => {
                Be.pendingByView.get(ee.id)?.clear();
                const Me = Be.sentByView.get(ee.id);
                if (void 0 !== Me && Me.size > 0) {
                  let Be = ee.changes.get(Pe);
                  void 0 === Be && (Be = new Map, ee.changes.set(Pe, Be));
                  for (const ee of Me) Be.set(ee, fe.DELETE);
                  Me.clear()
                }
              }))
            }
          }(this, ee, this[Qe]);
          for (const Me of this.$items.values()) void 0 !== Me[me] && ee.remove(Me[me])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ee) {
        for (const [Me, Pe] of this.$items) ee(Pe, Me, this)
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
      setIndex(ee, Me) {}
      getIndex(ee) {
        return ee
      } [ke](ee) {
        return this.$items.get(ee)
      } [ie](ee) {
        const Me = this.$items.get(ee);
        void 0 !== Me && (this._itemIndex.delete(Me), this.$items.delete(ee))
      } [de]() {} [ue]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach((Me => {
          ee.push("function" === typeof Me?.toJSON ? Me.toJSON() : Me)
        })), ee
      }
      clone(ee) {
        if (ee) {
          return Object.assign(new QB, this)
        }
        const Me = new QB;
        return Me.maxPerTick = this.maxPerTick, this.forEach((ee => {
          Me.add("function" === typeof ee?.clone ? ee.clone() : ee)
        })), Me
      }
      _dropView(ee) {
        XM(this, ee)
      }
      _unregister() {}
    }
    IM("stream", {
      constructor: QB
    });
    class FB {
      [Ie] = !0;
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
        if (ee && "object" === typeof ee && void 0 !== ee.array) throw new Error(bM);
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

    function gB(ee) {
      return null != ee && !0 === ee[Ie]
    }

    function UB(ee) {
      return () => new FB(ee)
    }

    function KB(ee) {
      if (gB(ee)) {
        const Me = ee._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Me?`use the type name instead: t.array("${Me}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ee
    }

    function kB(ee) {
      return new FB({
        quantized: GM(ee)
      })
    }
    const iB = Object.freeze({
        string: UB("string"),
        number: UB("number"),
        boolean: UB("boolean"),
        int8: UB("int8"),
        uint8: UB("uint8"),
        int16: UB("int16"),
        uint16: UB("uint16"),
        int32: UB("int32"),
        uint32: UB("uint32"),
        int64: UB("int64"),
        uint64: UB("uint64"),
        float32: UB("float32"),
        float64: UB("float64"),
        bigint64: UB("bigint64"),
        biguint64: UB("biguint64"),
        ref: ee => new FB(ee),
        array: ee => new FB({
          array: KB(ee)
        }),
        map: ee => new FB({
          map: KB(ee)
        }),
        set: ee => new FB({
          set: KB(ee)
        }),
        collection: ee => new FB({
          collection: KB(ee)
        }),
        stream: ee => {
          const Me = new FB({
            stream: KB(ee)
          });
          return Me._stream = !0, Me
        },
        quantized: kB,
        angle: ee => kB({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ee?.bits ?? 16
        })
      }),
      dB = -1;

    function mB(ee) {
      return WM.register(ee), ee
    }

    function OB() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dB;
      return function(Me, Pe) {
        const Be = pM.initialize(Me.constructor);
        pM.setTag(Be, Pe, ee)
      }
    }

    function RB(ee, Me) {
      const Pe = pM.initialize(ee.constructor);
      pM.setUnreliable(Pe, Me)
    }

    function uB(ee, Me) {
      const Pe = pM.initialize(ee.constructor);
      pM.setPatchOnly(Pe, Me)
    }

    function ZB(ee, Me) {
      const Pe = pM.initialize(ee.constructor);
      pM.setFullStateOnly(Pe, Me)
    }

    function SB(ee, Me) {
      return function(Pe, Be) {
        const fe = Pe.constructor;
        if (!ee) throw new Error(`${fe.name}: @type() reference provided for "${Be}" is undefined. Make sure you don't have any circular dependencies.`);
        ee = TM(ee, `${fe.name}.${Be}`), WM.register(fe);
        const Ee = Object.getPrototypeOf(fe)[Symbol.metadata],
          Ne = pM.initialize(fe);
        let Qe = Ne[Be];
        if (void 0 !== Ne[Qe]) {
          if (Ne[Qe].deprecated) return;
          if (void 0 !== Ne[Qe].type) {
            const ee = new Error(`@colyseus/schema: Duplicate '${Be}' definition on '${fe.name}'.\nCheck @type() annotation`);
            throw new Error(`${ee.message} ${ee.stack.split("\n")[4].trim()}`)
          }
        } else Qe = Ne[ne] ?? (Ee && Ee[ne]) ?? -1, Qe++;
        if (Me && Me.manual) pM.addField(Ne, Qe, Be, ee, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Me,
            childType: Pe
          } = YM(ee);
          pM.addField(Ne, Qe, Be, ee, IB(Be, Qe, Pe, Me))
        }
        Ne[De][Be] && Object.defineProperty(Pe, Be, Ne[De][Be]), ("string" === typeof ee || VM(ee)) && (Ne[ve] || Object.defineProperty(Ne, ve, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Ne[ve][Qe] = "string" === typeof ee ? MM[ee] : CM(ee.quantized))
      }
    }
    const rB = {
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

    function IB(ee, Me, Pe, Be) {
      let Ee;
      return Ee = Be ? function(ee, Me, Pe, Be) {
        const Ee = Be.constructor === PB,
          Ne = Be.constructor === fB;
        return function(ee) {
          const Be = this[re],
            Qe = Be[Me];
          if (ee !== Qe) {
            if (void 0 !== ee && null !== ee) {
              if (!Ee || ee instanceof PB)
                if (!Ne || ee instanceof fB) ee[Oe] = Pe;
                else {
                  const Me = new fB;
                  if (Me[Oe] = Pe, ee instanceof Map) ee.forEach(((ee, Pe) => Me.set(Pe, ee)));
                  else
                    for (const Pe in ee) Me.set(Pe, ee[Pe]);
                  ee = Me
                }
              else {
                const Me = new PB;
                Me[Oe] = Pe, Me.push(...ee), ee = Me
              }
              const Be = this[me],
                ge = this.constructor;
              void 0 !== Qe && null !== Qe && Qe[me] ? (Be.root?.remove(Qe[me]), ge[Fe](Be, Me, fe.DELETE_AND_ADD)) : ge[Fe](Be, Me, fe.ADD), ee[me]?.setParent(this, Be.root, Me)
            } else void 0 !== Qe && null !== Qe && this[me].delete(Me);
            Be[Me] = ee
          }
        }
      }(0, Me, Pe, Be) : "string" === typeof Pe ? function(ee, Me, Pe) {
        const Be = rB[Pe],
          Ee = "string" === Pe,
          Ne = "boolean" === Pe;
        return function(Pe) {
          const Qe = this[re],
            ge = Qe[Me];
          if (Pe !== ge) {
            if (void 0 !== Pe && null !== Pe) {
              if (!Ne && void 0 !== Be && typeof Pe !== Be && (!Ee || null !== Pe)) {
                const Me = Pe && Pe.constructor ? ` (${Pe.constructor.name})` : "";
                throw new hP(`a '${Be}' was expected, but '${JSON.stringify(Pe)}'${Me} was provided in ${this.constructor.name}#${ee}`)
              }
              this.constructor[Fe](this[me], Me, fe.ADD)
            } else void 0 !== ge && null !== ge && this[me].delete(Me);
            Qe[Me] = Pe
          }
        }
      }(ee, Me, Pe) : VM(Pe) ? function(ee, Me, Pe) {
        return function(Be) {
          const Ee = this[re],
            Ne = Ee[Me];
          if (void 0 !== Be && null !== Be) {
            if ("number" !== typeof Be) throw new hP(`a 'number' was expected, but '${JSON.stringify(Be)}' was provided in ${this.constructor.name}#${ee}`);
            if ((Be = LM(Pe, yM(Pe, Be))) === Ne) return;
            this.constructor[Fe](this[me], Me, fe.ADD)
          } else {
            if (Be === Ne) return;
            void 0 !== Ne && null !== Ne && this[me].delete(Me)
          }
          Ee[Me] = Be
        }
      }(ee, Me, Pe.quantized) : function(ee, Me, Pe) {
        return function(Be) {
          const Ee = this[re],
            Ne = Ee[Me];
          if (Be !== Ne) {
            if (void 0 !== Be && null !== Be) {
              tP(Be, Pe, this, ee);
              const Ee = this[me],
                Qe = this.constructor;
              void 0 !== Ne && null !== Ne && Ne[me] ? (Ee.root?.remove(Ne[me]), Qe[Fe](Ee, Me, fe.DELETE_AND_ADD)) : Qe[Fe](Ee, Me, fe.ADD), Be[me]?.setParent(this, Ee.root, Me)
            } else void 0 !== Ne && null !== Ne && this[me].delete(Me);
            Ee[Me] = Be
          }
        }
      }(ee, Me, Pe), {
        get: function() {
          return this[re][Me]
        },
        set: Ee,
        enumerable: !0,
        configurable: !0
      }
    }

    function DB() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Me, Pe) {
        const Be = pM.initialize(Me.constructor);
        pM.setDeprecated(Be, Pe), ee && (Be[De] ??= {}, Be[De][Pe] = {
          get: function() {
            throw new Error(`${Pe} is deprecated.`)
          },
          set: function(ee) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Me, Pe, Be[De][Pe]))
      }
    }
    let bB = !1;

    function vB(ee, Me, Pe) {
      bB || (bB = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Be in Me) SB(Me[Be], Pe)(ee.prototype, Be);
      return ee
    }

    function nB(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aB;
      if (null == ee || "object" !== typeof ee) throw new Error(`schema(): first argument must be a fields object (got ${typeof ee}).`);
      const Be = {},
        fe = {},
        Ee = {},
        Ne = {},
        Qe = (ee, Me) => {
          if (Me.hasDefault)((ee, Me) => {
            "function" === typeof Me ? Ne[ee] = Me : Me && "function" === typeof Me.clone ? Ne[ee] = () => Me.clone() : Ee[ee] = Me
          })(ee, Me.default);
          else if (!Me.optional) {
            const Pe = function(ee) {
              if (ee && "object" === typeof ee) {
                if (void 0 !== ee.array) return () => new PB;
                if (void 0 !== ee.map) return () => new fB;
                if (void 0 !== ee.set) return () => new NB;
                if (void 0 !== ee.collection) return () => new EB;
                if (void 0 !== ee.stream) return () => new QB
              } else if ("function" === typeof ee && aB.is(ee) && (!ee.prototype.initialize || 0 === ee.prototype.initialize.length)) return () => new ee
            }(Me.type);
            Pe && (Ne[ee] = Pe)
          }
        },
        Fe = {},
        ge = [],
        Ue = [],
        Ke = {},
        ke = [],
        ie = [],
        de = {},
        me = [];
      for (const re in ee) {
        const Pe = ee[re],
          Ee = `schema(${Me?`'${Me}'`:""}): field '${re}'`;
        if (gB(Pe)) {
          const ee = Pe.toDefinition();
          if (ee.noSync) {
            if (void 0 !== ee.view || ee.unreliable || ee.patchOnly || ee.fullStateOnly || ee.stream) throw new Error(`${Ee} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Qe(re, ee);
            continue
          }
          if (ee.patchOnly && ee.fullStateOnly) throw new Error(`${Ee} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Me = TM(ee.type, Ee);
          if ("function" === typeof Me && !aB.is(Me)) throw new Error(`${Ee} is a synced ref to non-Schema class '${Me.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Be[re] = Me, void 0 !== ee.view && (Fe[re] = ee.view), ee.unreliable && ge.push(re), ee.patchOnly && Ue.push(re), ee.deprecated && (Ke[re] = ee.deprecatedThrows), ee.fullStateOnly && ke.push(re), ee.stream && ie.push(re), void 0 !== ee.streamPriority && (de[re] = ee.streamPriority), ee.optional && me.push(re), Qe(re, ee)
        } else {
          if ("function" !== typeof Pe) throw new Error(`${Ee} must be a t.* builder, Schema subclass, or method (got ${typeof Pe}).`);
          aB.is(Pe) ? (Be[re] = Pe, Pe.prototype.initialize && 0 !== Pe.prototype.initialize.length || (Ne[re] = () => new Pe)) : fe[re] = Pe
        }
      }
      const Oe = ee => {
          for (const Me in Ee) ee[Me] = Ee[Me];
          for (const Me in Ne) ee[Me] = Ne[Me]()
        },
        Re = () => {
          const ee = {};
          return Oe(ee), ee
        },
        ue = "function" === typeof fe.initialize,
        Ze = fe.initialize ?? Pe._initialize,
        Se = class extends Pe {
          constructor() {
            for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
            const fe = Me[0];
            void 0 === fe ? (super(), Oe(this)) : super(Object.assign(Re(), ue ? (ee => {
              const Me = Object.keys(Be),
                Pe = {};
              for (const Be in ee) Me.includes(Be) || (Pe[Be] = ee[Be]);
              return Pe
            })(fe) : fe)), Ze && new.target === Se && Ze.apply(this, Me)
          }
        };
      Me && Object.defineProperty(Se, "name", {
        value: Me
      }), pM.setFields(Se, Be), Se._getDefaultValues = Re, Se._initialize = Ze, Object.assign(Se.prototype, fe);
      for (const re in Fe) OB(Fe[re])(Se.prototype, re);
      for (const re of ge) RB(Se.prototype, re);
      for (const re of Ue) uB(Se.prototype, re);
      for (const re in Ke) DB(Ke[re])(Se.prototype, re);
      if (ke.length > 0 || ie.length > 0) {
        const ee = Se[Symbol.metadata];
        for (const Me of ke) pM.setFullStateOnly(ee, Me);
        for (const Me of ie) pM.setStream(ee, Me);
        for (const Me in de) pM.setStreamPriority(ee, Me, de[Me])
      }
      if (me.length > 0) {
        const ee = Se[Symbol.metadata];
        for (const Me of me) ee[ee[Me]].optional = !0
      }
      return Se.extend = (ee, Me) => nB(ee, Me, Se), Se
    }

    function AB(ee) {
      const Me = ee[me].root,
        Pe = {
          ops: {},
          refs: []
        };
      let Be = Me.changes.next;
      for (; Be;) {
        const ee = Be.changeTree;
        void 0 !== ee ? (Pe.refs.push(`refId#${ee.ref[Qe]}`), ee.forEach(((ee, Me) => {
          if (ee < 0 || !Me) return;
          const Be = fe[Me];
          Pe.ops[Be] || (Pe.ops[Be] = 0), Pe.ops[Be]++
        })), Be = Be.next) : Be = Be.next
      }
      return Pe
    }
    class aB {
      static[ge] = lP;
      static[Ue] = cP;
      [Qe];
      [re];
      static initialize(ee) {
        Object.defineProperty(ee, me, {
          value: new oP(ee),
          enumerable: !1,
          writable: !0
        }), ee[re] = []
      }
      static initializeForDecoder() {
        const ee = Object.create(this.prototype);
        return JP(ee), ee[re] = [], ee
      }
      static reset(ee) {
        const Me = ee?.[me];
        if (void 0 === Me || "function" !== typeof Me.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Me.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ee.constructor.name}) with multiple parents.`);
        ee[Ze]()
      } [Ze]() {
        const ee = this.constructor[Symbol.metadata],
          Me = ee?.[Ae] ?? [],
          Pe = this[re];
        for (let Be = 0; Be < Me.length; Be++) {
          const ee = Pe[Me[Be]];
          ee?.[Ze]?.()
        }
        this[me].recycle(), this[Qe] = void 0
      }
      static is(ee) {
        const Me = ee[Symbol.metadata];
        return "object" === typeof Me && null !== Me
      }
      static isSchema(ee) {
        return "function" === typeof ee?.assign
      }
      static[Fe](ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.ADD;
        ee.change(Me, Pe)
      }
      static[Ke](ee, Me, Pe) {
        const Be = ee.constructor[Symbol.metadata],
          fe = Be[Me]?.tag;
        return void 0 === Pe ? void 0 === fe : void 0 === fe || (fe === dB ? Pe.isChangeTreeVisible(ee[me]) : Pe.hasTagOnTree(ee[me], fe))
      }
      constructor(ee) {
        aB.initialize(this), ee && aB.assignProps(this, ee)
      }
      assign(ee) {
        return aB.assignProps(this, ee), this
      }
      static assignProps(ee, Me) {
        const Pe = ee.constructor[Symbol.metadata];
        if (Pe && void 0 !== Pe[ne])
          for (let fe = 0; fe <= Pe[ne]; fe++) {
            const Be = Pe[fe];
            if (!Be) continue;
            const Ee = Me[Be.name];
            void 0 !== Ee && (ee[Be.name] = Ee)
          }
        const Be = Object.keys(Me);
        for (let fe = 0; fe < Be.length; fe++) {
          const Ee = Be[fe];
          Pe && void 0 !== Pe[Ee] || (ee[Ee] = Me[Ee])
        }
      }
      restore(ee) {
        const Me = this.constructor[Symbol.metadata];
        for (const Pe in Me) {
          const Be = Me[Pe],
            fe = Be.name,
            Ee = Be.type,
            Ne = ee[fe];
          if (void 0 !== Ne && null !== Ne)
            if ("string" === typeof Ee) this[fe] = Ne;
            else if (aB.is(Ee)) {
            const ee = new Ee;
            ee.restore(Ne), this[fe] = ee
          } else if ("object" === typeof Ee) {
            const ee = Object.keys(Ee)[0],
              Me = Ee[ee];
            if ("map" === ee) {
              const ee = this[fe];
              for (const Pe in Ne)
                if (aB.is(Me)) {
                  const Be = new Me;
                  Be.restore(Ne[Pe]), ee.set(Pe, Be)
                } else ee.set(Pe, Ne[Pe])
            } else if ("array" === ee) {
              const ee = this[fe];
              for (let Pe = 0; Pe < Ne.length; Pe++)
                if (aB.is(Me)) {
                  const Be = new Me;
                  Be.restore(Ne[Pe]), ee.push(Be)
                } else ee.push(Ne[Pe])
            }
          }
        }
        return this
      }
      setDirty(ee, Me) {
        const Pe = this.constructor[Symbol.metadata];
        this[me].change(Pe[Pe[ee]].index, Me)
      }
      pauseTracking() {
        this[me].pause()
      }
      resumeTracking() {
        this[me].resume()
      }
      untracked(ee) {
        return this[me].untracked(ee)
      }
      get isTrackingPaused() {
        return this[me].paused
      }
      clone() {
        const ee = Object.create(this.constructor.prototype);
        aB.initialize(ee);
        const Me = this.constructor[Symbol.metadata];
        for (const Pe in Me) {
          const Be = Me[Pe].name;
          "object" === typeof this[Be] && "function" === typeof this[Be]?.clone ? ee[Be] = this[Be].clone() : ee[Be] = this[Be]
        }
        return ee
      }
      toJSON() {
        const ee = {},
          Me = this.constructor[Symbol.metadata];
        for (const Pe in Me) {
          const Be = Me[Pe],
            fe = Be.name;
          Be.deprecated || null === this[fe] || "undefined" === typeof this[fe] || (ee[fe] = "function" === typeof this[fe].toJSON ? this[fe].toJSON() : this[fe])
        }
        return ee
      }
      discardAllChanges() {
        this[me].discardAll()
      } [ke](ee) {
        return this[this.constructor[Symbol.metadata][ee].name]
      } [ie](ee) {
        this[this.constructor[Symbol.metadata][ee].name] = void 0
      }
      static debugRefIds(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Ee = Me ? ` - ${JSON.stringify(ee.toJSON())}` : "",
          Ne = ee[me],
          Fe = ee[Qe],
          ge = Be ? Be.root.refCount[Fe] : Ne.refCount,
          Ue = ge > 1 ? ` [\xd7${ge}]` : "";
        let Ke = `${function(ee){return new Array(ee).fill(0).map(((Me,Pe)=>Pe===ee-1?"\u2514\u2500 ":"   ")).join("")}(Pe)}${fe}${ee.constructor.name} (refId: ${Fe})${Ue}${Ee}\n`;
        return Ne.forEachChild(((fe, Ee) => {
          let Ne = Ee;
          "number" === typeof Ee && ee.$indexes && (Ne = ee.$indexes.get(Ee) ?? Ee);
          const Qe = void 0 !== ee.forEach && void 0 !== Ne ? `["${Ne}"]: ` : "";
          Ke += this.debugRefIds(fe.ref, Me, Pe + 1, Be, Qe)
        })), Ke
      }
      static debugRefIdEncodingOrder(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Pe = [],
          Be = ee[me];
        if ("changes" === Me) {
          let ee = Be.root.changes?.next;
          for (; ee;) ee.changeTree && Pe.push(ee.changeTree.ref[Qe]), ee = ee.next;
          return Pe
        }
        const fe = "allFilteredChanges" === Me,
          Ee = new Set,
          Ne = ee => {
            Ee.has(ee) || (Ee.add(ee), ee.isFiltered === fe && Pe.push(ee.ref[Qe]), ee.forEachChild(((ee, Me) => Ne(ee))))
          };
        return Ne(Be), Pe
      }
      static debugRefIdsFromDecoder(ee) {
        return this.debugRefIds(ee.state, !1, 0, ee)
      }
      static debugChanges(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = ee[me],
          Be = Me ? "allChanges" : "changes";
        let Ee = `${ee.constructor.name} (${ee[Qe]}) -> .${Be}:\n`;
        return Me ? Pe.forEachLive((ee => {
          Ee += `- [${ee}]: ADD (${JSON.stringify(Pe.getValue(Number(ee),!0))})\n`
        })) : Pe.forEach(((ee, Me) => {
          ee < 0 || !Me || (Ee += `- [${ee}]: ${fe[Me]} (${JSON.stringify(Pe.getValue(Number(ee),!1))})\n`)
        })), Ee
      }
    }
    Ee(aB);
    const oB = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class wB {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ee = {};
        for (const Me in this.changeTrees) ee[Me] = this.changeTrees[Me].refCount;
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
        this.types.hasFilters && (ee.flags & AP || (ee.flags |= AP, this.pendingFilterRefresh.push(ee)))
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
        const Me = ee.id;
        for (const Pe of this.streamTrees) Pe._dropView(Me)
      }
      forEachActiveView(ee) {
        for (const [Me, Pe] of this.activeViews) {
          const Be = Pe.deref();
          if (void 0 !== Be) ee(Be);
          else {
            this.activeViews.delete(Me);
            for (const ee of this.streamTrees) ee._dropView(Me)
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ee, this.nextUniqueId = Me
      }
      add(ee) {
        const Me = ee.ref;
        void 0 === Me[Qe] && (oB.value = this.nextUniqueId++, Object.defineProperty(Me, Qe, oB));
        const Pe = Me[Qe],
          Be = void 0 === this.changeTrees[Pe];
        Be && (this.changeTrees[Pe] = ee), ee.needsRestage && (ee.needsRestage = !1, ee.forEachLiveWithCtx(ee, PP));
        const fe = Be ? 0 : ee.refCount;
        return ee.refCount = fe + 1, fe > 0 && this.enqueueFilterRefresh(ee), Be
      }
      remove(ee) {
        const Me = ee.refCount - 1;
        if (Me <= 0) {
          if (ee.root = void 0, delete this.changeTrees[ee.ref[Qe]], ee.isStreamCollection) {
            const Me = ee.ref;
            Me._unregister?.(), this.unregisterStream(Me)
          }
          this.removeFromQueue(ee), this.removeFromUnreliableQueue(ee), ee.refCount = 0, ee.needsRestage = !0, ee.forEachChild(((Me, Pe) => {
            Me.removeParent(ee.ref) && (void 0 === Me.parentRef || Me.refCount > 0 ? this.remove(Me) : this.moveNextToParent(Me))
          }))
        } else ee.refCount = Me, this.enqueueFilterRefresh(ee), this.recursivelyMoveNextToParent(ee);
        return Me
      }
      recursivelyMoveNextToParent(ee) {
        this.moveNextToParent(ee), ee.forEachChild(((ee, Me) => this.recursivelyMoveNextToParent(ee)))
      }
      moveNextToParent(ee) {
        ee.changesNode && this._moveNextToParentInList(this.changes, ee, ee.changesNode, "changesNode"), ee.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ee, ee.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ee, Me, Pe, Be) {
        const fe = Me.parent;
        if (!fe || !fe[me]) return;
        const Ee = fe[me][Be];
        Ee && Ee !== Pe && (Pe.position > Ee.position || (Pe.prev ? Pe.prev.next = Pe.next : ee.next = Pe.next, Pe.next ? Pe.next.prev = Pe.prev : ee.tail = Pe.prev, Pe.prev = ee.tail, Pe.next = void 0, ee.tail.next = Pe, ee.tail = Pe, Pe.position = ee.nextPosition++))
      }
      enqueueChangeTree(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.changesNode) || (ee.changesNode = this._appendToList(this.changes, ee))
      }
      enqueueUnreliable(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.unreliableChangesNode) || (ee.unreliableChangesNode = this._appendToList(this.unreliableChanges, ee))
      }
      _appendToList(ee, Me) {
        const Pe = this._nodePool;
        let Be;
        return Pe.length > 0 ? (Be = Pe.pop(), Be.changeTree = Me, Be.next = void 0, Be.prev = void 0) : Be = {
          changeTree: Me,
          next: void 0,
          prev: void 0,
          position: 0
        }, ee.next ? (Be.prev = ee.tail, ee.tail.next = Be, ee.tail = Be) : (ee.nextPosition = 0, ee.next = Be, ee.tail = Be), Be.position = ee.nextPosition++, Be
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
      _removeNode(ee, Me, Pe, Be) {
        return !(!Pe || Pe.changeTree !== Me) && (Pe.prev ? Pe.prev.next = Pe.next : ee.next = Pe.next, Pe.next ? Pe.next.prev = Pe.prev : ee.tail = Pe.prev, Me[Be] = void 0, this.releaseNode(Pe), !0)
      }
    }

    function JB(ee, Me) {
      if (-1 === Me || Me >= ee.length) return !1;
      const Pe = ee.length - 1;
      for (let Be = Me; Be < Pe; Be++) ee[Be] = ee[Be + 1];
      return ee.length = Pe, !0
    }

    function XB(ee, Me, Pe) {
      const Be = ~Pe,
        fe = ee.changeTrees;
      for (const Ee in fe) {
        const ee = fe[Ee],
          Pe = ee.visibleViews;
        void 0 !== Pe && Me < Pe.length && (Pe[Me] &= Be);
        const Ne = ee.subscribedViews;
        void 0 !== Ne && Me < Ne.length && (Ne[Me] &= Be);
        const Qe = ee.tagViews;
        void 0 !== Qe && Qe.forEach((ee => {
          Me < ee.length && (ee[Me] &= Be)
        }))
      }
    }
    const lB = new FinalizationRegistry((ee => {
      let {
        root: Me,
        id: Pe,
        slot: Be,
        bit: fe
      } = ee;
      XB(Me, Be, fe), Me.activeViews.delete(Pe);
      for (const Ee of Me.streamTrees) Ee._dropView(Pe);
      Me.releaseViewId(Pe)
    }));

    function GB(ee) {
      if (void 0 === ee) return "undefined";
      if (null === ee) return "null";
      const Me = typeof ee;
      return "string" === Me ? JSON.stringify(ee.length > 30 ? `${ee.slice(0,30)}\u2026` : ee) : "object" !== Me && "function" !== Me ? `${Me} ${String(ee)}` : Array.isArray(ee) ? `Array(${ee.length})` : ee.constructor?.name ?? "Object"
    }
    class VB {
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
        void 0 === this._root && (this._root = ee, this.id = ee.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ee.registerView(this), lB.register(this, {
          root: ee,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), XB(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), lB.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ee) {
        const Me = ee.visibleViews,
          Pe = this._slot;
        return void 0 !== Me && Pe < Me.length && 0 !== (Me[Pe] & this._bit)
      }
      markVisible(ee) {
        const Me = this._slot;
        let Pe = ee.visibleViews;
        for (void 0 === Pe && (Pe = ee.visibleViews = []); Pe.length <= Me;) Pe.push(0);
        Pe[Me] |= this._bit
      }
      unmarkVisible(ee) {
        const Me = ee.visibleViews;
        if (void 0 === Me) return;
        const Pe = this._slot;
        Pe < Me.length && (Me[Pe] &= ~this._bit)
      }
      isSubscribed(ee) {
        const Me = ee.subscribedViews,
          Pe = this._slot;
        return void 0 !== Me && Pe < Me.length && 0 !== (Me[Pe] & this._bit)
      }
      _setSubscribed(ee) {
        const Me = this._slot;
        let Pe = ee.subscribedViews;
        for (void 0 === Pe && (Pe = ee.subscribedViews = []); Pe.length <= Me;) Pe.push(0);
        Pe[Me] |= this._bit
      }
      _clearSubscribed(ee) {
        const Me = ee.subscribedViews;
        if (void 0 === Me) return;
        const Pe = this._slot;
        Pe < Me.length && (Me[Pe] &= ~this._bit)
      }
      hasTagOnTree(ee, Me) {
        const Pe = ee.tagViews;
        if (void 0 === Pe) return !1;
        const Be = this._slot,
          fe = this._bit;
        for (let Ee = Me; 0 !== Ee; Ee &= Ee - 1) {
          const ee = Pe.get(Ee & -Ee);
          if (void 0 !== ee && Be < ee.length && 0 !== (ee[Be] & fe)) return !0
        }
        return !1
      }
      addTag(ee, Me) {
        if (Me === dB) return;
        let Pe = ee.tagViews;
        void 0 === Pe && (Pe = ee.tagViews = new Map);
        const Be = this._slot,
          fe = this._bit;
        for (let Ee = Me; Ee > 0; Ee &= Ee - 1) {
          const ee = Ee & -Ee;
          let Me = Pe.get(ee);
          for (void 0 === Me && (Me = [], Pe.set(ee, Me)); Me.length <= Be;) Me.push(0);
          Me[Be] |= fe
        }
      }
      removeTag(ee, Me) {
        if (Me === dB) return;
        const Pe = ee.tagViews;
        if (void 0 === Pe) return;
        const Be = this._slot,
          fe = ~this._bit;
        for (let Ee = Me; Ee > 0; Ee &= Ee - 1) {
          const ee = Pe.get(Ee & -Ee);
          void 0 !== ee && Be < ee.length && (ee[Be] &= fe)
        }
      }
      removeAllTagsOnTree(ee) {
        const Me = ee.tagViews;
        if (void 0 === Me) return;
        const Pe = this._slot,
          Be = ~this._bit;
        Me.forEach((ee => {
          Pe < ee.length && (ee[Pe] &= Be)
        }))
      }
      add(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dB,
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ee, Me, Pe, !1)
      }
      _addImmediate(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dB;
        this._add(ee, Me, !0, !0)
      }
      _add(ee, Me, Pe, Be) {
        const Ee = ee?.[me];
        if (!Ee) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${GB(ee)}`), !1;
        const Ne = Ee.parent;
        if (!Ne && 0 !== ee[Qe]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Ee.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Ee.root && this._bindRoot(Ee.root);
        const Fe = Ne?.[me];
        if (!Be && Fe?.isStreamCollection) return JM(Ne, this.id, Ee.parentIndex), !0;
        const ge = ee.constructor[Symbol.metadata],
          Ue = this.isVisible(Ee);
        if (!this.iterable || !Pe || Ue && -1 !== this.items.indexOf(ee) || this.items.push(ee), this.markVisible(Ee), Pe && Ne && this.addParentOf(Ee, Me), !Be && Ee.isStreamCollection) return !0;
        if (Me === dB && Ee.isNew) return this._markSubtreeVisible(Ee, Me), !1;
        let Ke = this.changes.get(ee[Qe]);
        void 0 === Ke && (Ke = new Map, this.changes.set(ee[Qe], Ke));
        let ke = !1;
        const ie = Ee.encDescriptor.tags;
        if (Ee.forEachChild(((ee, Pe) => {
            const Be = ie[Pe];
            if (void 0 !== Be) {
              if (!(Be === dB || Me !== dB && 0 !== (Be & Me))) return
            }
            this.add(ee.ref, Me, !1) && (ke = !0)
          })), Me !== dB) {
          this.addTag(Ee, Me);
          const ee = ge?.[oe];
          if (void 0 !== ee)
            for (let Pe = Me; Pe > 0; Pe &= Pe - 1) ee[Pe & -Pe]?.forEach((ee => {
              Ee.getChange(ee) !== fe.DELETE && Ke.set(ee, fe.ADD)
            }))
        }
        if ((Me === dB || !Ue) && (!Ee.isNew || ke))
          if (Ee.isArray && "string" !== typeof Ee.refTarget[Oe]) Ee.refTarget.items.length > 0 && (Ke.set(-1, fe.ADD), ke = !0);
          else {
            const ee = Ee.encDescriptor.tags;
            Ee.forEachLive((Pe => {
              const Be = ee[Pe];
              (void 0 === Be || Be === dB || Me !== dB && 0 !== (Be & Me)) && (Ke.set(Pe, fe.ADD), ke = !0)
            }))
          } return ke
      }
      _markSubtreeVisible(ee, Me) {
        const Pe = ee.encDescriptor.tags;
        ee.forEachChild(((ee, Be) => {
          const fe = Pe[Be];
          if (void 0 !== fe) {
            if (!(fe === dB || Me !== dB && 0 !== (fe & Me))) return
          }
          ee.isNew ? (this.markVisible(ee), this._markSubtreeVisible(ee, Me)) : this._add(ee.ref, Me, !1, !1)
        }))
      }
      addParentOf(ee, Me) {
        const Pe = ee.parent[me],
          Be = ee.parentIndex;
        this.isVisible(Pe) || this.markVisible(Pe);
        const Ee = Pe.parent?.[me];
        if (Ee && this.addParentOf(Pe, Me), Pe.hasFilteredFields && Pe.getChange(Be) !== fe.DELETE) {
          let Ee = this.changes.get(Pe.ref[Qe]);
          void 0 === Ee && (Ee = new Map, this.changes.set(Pe.ref[Qe], Ee));
          const Ne = Pe.encDescriptor.tags[Be];
          void 0 !== Ne && Ne !== dB && 0 !== (Ne & Me) && this.addTag(Pe, Me), Ee.set(Pe.isArray ? ee : Be, fe.ADD)
        }
      }
      _touchAncestorsOf(ee) {
        let Me = ee.parent?.[me];
        if (void 0 === Me) return;
        const Pe = [];
        for (; void 0 !== Me;) {
          if (Me.hasFilteredFields) {
            const ee = Me.ref[Qe];
            if (this.changes.has(ee)) break;
            Pe.push(Me)
          }
          Me = Me.parent?.[me]
        }
        for (let Be = Pe.length - 1; Be >= 0; Be--) this.changes.set(Pe[Be].ref[Qe], new Map)
      }
      remove(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dB,
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = ee?.[me];
        if (!Be) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${GB(ee)}`), this;
        const Ee = Be.parent?.[me];
        if (Ee?.isStreamCollection) return this.unmarkVisible(Be), this.iterable && !Pe && JB(this.items, this.items.indexOf(ee)),
          function(ee, Me, Pe, Be, Ee) {
            const Ne = ee._stream;
            if (void 0 === Ne) return !1;
            const Qe = Ne.pendingByView.get(Me);
            if (Qe?.has(Be)) return Qe.delete(Be), !1;
            const Fe = Ne.sentByView.get(Me);
            if (Fe?.has(Be)) {
              Fe.delete(Be);
              let ee = Ee.get(Pe);
              return void 0 === ee && (ee = new Map, Ee.set(Pe, ee)), ee.set(Be, fe.DELETE), !0
            }
          }(Be.parent, this.id, Be.parent[Qe], Be.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Be), this;
        if (Be.isStreamCollection) {
          this.unmarkVisible(Be), this.iterable && !Pe && JB(this.items, this.items.indexOf(ee));
          const Me = Be.ref,
            Ee = Me._stream;
          if (void 0 !== Ee) {
            Ee.pendingByView.get(this.id)?.clear();
            const ee = Ee.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              const Pe = Me[Qe];
              let Be = this.changes.get(Pe);
              void 0 === Be && (Be = new Map, this.changes.set(Pe, Be));
              for (const Me of ee) Be.set(Me, fe.DELETE);
              ee.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Be), this.iterable && !Pe && JB(this.items, this.items.indexOf(ee));
        const Ne = Be.ref,
          Fe = Ne.constructor[Symbol.metadata],
          ge = Ne[Qe];
        this._touchAncestorsOf(Be);
        let Ue = this.changes.get(ge);
        if (void 0 === Ue && (Ue = new Map, this.changes.set(ge, Ue)), Me === dB) {
          const ee = Be.parent;
          if (ee && !pM.isValidInstance(ee) && Be.isFiltered) {
            const Me = Ee.isArray ? Be : Be.parentIndex,
              Pe = ee[Qe];
            let Ne = this.changes.get(Pe);
            void 0 === Ne ? (Ne = new Map, this.changes.set(Pe, Ne)) : Ne.get(Me) === fe.ADD && this._dropPendingEntries(Be), Ne.set(Me, fe.DELETE), this._recursiveDeleteVisibleChangeTree(Be)
          } else Fe?.[ae]?.forEach((ee => this._removeViewField(Be, Ue, ee)))
        } else {
          const ee = Fe?.[oe];
          if (void 0 !== ee)
            for (let Pe = Me; Pe > 0; Pe &= Pe - 1) ee[Pe & -Pe]?.forEach((ee => this._removeViewField(Be, Ue, ee)))
        }
        return void 0 === Me ? this.removeAllTagsOnTree(Be) : this.removeTag(Be, Me), this
      }
      has(ee) {
        return this.isVisible(ee[me])
      }
      hasTag(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dB;
        return this.hasTagOnTree(ee[me], Me)
      }
      subscribe(ee, Me) {
        const Pe = ee?.[me];
        if (!Pe) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${GB(ee)}`), this;
        if (void 0 === this._root && void 0 !== Pe.root && this._bindRoot(Pe.root), void 0 !== Me)
          if (Pe.isStreamCollection) {
            const Pe = nM(ee);
            null === Me ? Pe.priorityByView?.delete(this.id) : (Pe.priorityByView ??= new Map).set(this.id, Me)
          } else {
            const Me = ee?.constructor?.name ?? "collection",
              Be = Pe.parent;
            if (void 0 === Be) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Me} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ee = Be?.constructor?.[Symbol.metadata]?.[Pe.parentIndex]?.name,
                fe = ee ? `${Be.constructor.name}#${ee}` : Me;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${fe} is a ${Me}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Pe)) return this;
        const Be = void 0 !== Pe.parent && !this.isVisible(Pe);
        if (Be ? (this.addParentOf(Pe, dB), this._add(ee, dB, !1, !1)) : this.markVisible(Pe), this._setSubscribed(Pe), Pe.isStreamCollection) {
          const Me = ee;
          Pe.forEachChild(((ee, Pe) => {
            JM(Me, this.id, Pe)
          }))
        } else Be || Pe.forEachChild((ee => {
          this.markVisible(ee)
        }));
        return this
      }
      unsubscribe(ee) {
        const Me = ee?.[me];
        if (!Me) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${GB(ee)}`), this;
        if (!this.isSubscribed(Me)) return this;
        this._clearSubscribed(Me);
        const Pe = Me.ref[Qe];
        if (Me.isStreamCollection) {
          const Me = ee._stream;
          if (void 0 !== Me) {
            Me.pendingByView.get(this.id)?.clear();
            const ee = Me.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              let Me = this.changes.get(Pe);
              void 0 === Me && (Me = new Map, this.changes.set(Pe, Me));
              for (const Pe of ee) Me.set(Pe, fe.DELETE);
              ee.clear()
            }
          }
        } else {
          const ee = Me.isArray;
          let Be = this.changes.get(Pe);
          Me.forEachChild(((Me, Ee) => {
            void 0 === Be && (Be = new Map, this.changes.set(Pe, Be)), Be.set(ee ? Me : Ee, fe.DELETE), this.unmarkVisible(Me)
          }))
        }
        return this.unmarkVisible(Me), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ee = 0, Me = this.items.length; ee < Me; ee++) this.remove(this.items[ee], dB, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ee) {
        let Me = this.isVisible(ee);
        if (!Me && ee.isVisibilitySharedWithParent)
          if (this.isVisible(ee.parent[me])) this.markVisible(ee), Me = !0;
          else
            for (let Pe = ee.extraParents; void 0 !== Pe; Pe = Pe.next) {
              const Be = Pe.ref[me];
              if (Be.isFiltered && this.isVisible(Be)) {
                this.markVisible(ee), Me = !0;
                break
              }
            }
        return Me
      }
      _recursiveDeleteVisibleChangeTree(ee) {
        ee.forEachChild((ee => {
          this.unmarkVisible(ee), this._recursiveDeleteVisibleChangeTree(ee)
        }))
      }
      _dropPendingEntries(ee) {
        this.changes.delete(ee.ref[Qe]), ee.forEachChild((ee => this._dropPendingEntries(ee)))
      }
      _removeViewField(ee, Me, Pe) {
        const Be = Me.get(Pe) === fe.ADD;
        Me.set(Pe, fe.DELETE);
        const Ee = ee.ref[ee.encDescriptor.names[Pe]],
          Ne = Ee?.[me];
        Ne && (this.unmarkVisible(Ne), this._recursiveDeleteVisibleChangeTree(Ne), Be && this._dropPendingEntries(Ne))
      }
    }

    function yB(ee) {
      ee.structSwitchEmitted || (ee.shouldEmitSwitch && (ee.buffer[ee.it.offset++] = 255, MM.number(ee.buffer, ee.ref[Qe], ee.it)), ee.structSwitchEmitted = !0)
    }

    function LB(ee, Me) {
      YB(ee, Me, fe.ADD)
    }

    function CB(ee, Me) {
      if (Me._fullSyncGen === ee.gen) return;
      Me._fullSyncGen = ee.gen;
      if (!ee.hasView || ee.view.isChangeTreeVisible(Me)) {
        const Pe = Me.encDescriptor;
        ee.changeTree = Me, ee.ref = Me.ref, ee.encoder = Pe.encoder, ee.filter = Pe.filter, ee.metadata = Pe.metadata, ee.treeIsFiltered = Me.isFiltered, ee.isSchema = Pe.isSchema, ee.filterBitmask = Pe.filterBitmask, ee.tags = Pe.tags, ee.structSwitchEmitted = !1, ee.shouldEmitSwitch = ee.hasView || ee.it.offset > ee.initialOffset || Me !== ee.rootChangeTree, Me.isArray && Me.collDirty.size > 0 && (Me.flags |= 512), fP(Me, ee, LB)
      }
      RP(Me, ee, WB)
    }

    function WB(ee, Me, Pe) {
      CB(ee, Me)
    }

    function YB(ee, Me, Pe) {
      if (Me < 0) {
        if (ee.treeIsFiltered !== ee.emitFiltered) return;
        return yB(ee), void(ee.buffer[ee.it.offset++] = 255 & Math.abs(Me))
      }
      if ((ee.isSchema ? ee.treeIsFiltered || (Me < 32 ? 0 !== (ee.filterBitmask & 1 << Me) : void 0 !== ee.tags[Me]) : ee.treeIsFiltered) !== ee.emitFiltered) return;
      const Be = ee.isEncodeAll ? fe.ADD : Pe;
      void 0 !== Be && (void 0 === ee.filter || ee.filter(ee.ref, Me, ee.view)) && (yB(ee), ee.encoder(ee.self, ee.buffer, ee.changeTree, Me, Be, ee.it, ee.isEncodeAll, ee.hasView, ee.metadata))
    }

    function TB(ee, Me) {
      const Pe = new Uint8Array(ee.length + Me.length);
      return Pe.set(ee, 0), Pe.set(Me, ee.length), Pe
    }
    class xB {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(xB.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ee, Me) {
        this.context = WM.cache(ee.constructor), this.root = Me ?? new wB(this.context), this.setState(ee)
      }
      setState(ee) {
        this.state = ee, this.state[me].setRoot(this.root)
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
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Me, Pe, Be, !1)
      }
      encodeUnreliable() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Me, Pe, Be, !0)
      }
      _encodeChannel(ee, Me, Pe, Be, fe) {
        this.root.pendingFilterRefresh.length > 0 && NP(this.root);
        const Ee = void 0 !== Me,
          Ne = this.state[me],
          Qe = this._encodeCtx;
        Qe.self = this, Qe.buffer = Pe, Qe.it = ee, Qe.view = Me, Qe.isEncodeAll = !1, Qe.hasView = Ee, Qe.emitFiltered = Ee;
        let Fe = fe ? this.root.unreliableChanges : this.root.changes;
        for (; Fe = Fe.next;) {
          const Pe = Fe.changeTree;
          if (Ee && !Me.isChangeTreeVisible(Pe)) continue;
          const ge = fe ? Pe.unreliableRecorder : Pe;
          if (!ge || !ge.has()) continue;
          const Ue = Pe.encDescriptor;
          Qe.changeTree = Pe, Qe.ref = Pe.ref, Qe.encoder = Ue.encoder, Qe.filter = Ue.filter, Qe.metadata = Ue.metadata, Qe.treeIsFiltered = Pe.isFiltered, Qe.isSchema = Ue.isSchema, Qe.filterBitmask = Ue.filterBitmask, Qe.tags = Ue.tags, Qe.structSwitchEmitted = !1, Qe.isRootTree = Pe === Ne, Qe.shouldEmitSwitch = Ee || ee.offset > Be || !Qe.isRootTree, ge.forEachWithCtx(Qe, YB)
        }
        return fe || Ee || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Pe, ee), ee.offset > Pe.byteLength ? (Pe = this._resizeBuffer(Pe, ee.offset), ee.offset = Be, this._encodeChannel(ee, Me, Pe, Be, fe)) : Pe.subarray(0, ee.offset)
      }
      encodeFullSync(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.offset;
        this.root.pendingFilterRefresh.length > 0 && NP(this.root);
        const Ee = void 0 !== Be,
          Ne = this.state[me],
          Qe = this._encodeCtx;
        return Qe.self = this, Qe.buffer = Me, Qe.it = ee, Qe.view = Be, Qe.isEncodeAll = !0, Qe.hasView = Ee, Qe.emitFiltered = Pe, Qe.gen = ++this._fullSyncGen, Qe.initialOffset = fe, Qe.rootChangeTree = Ne, CB(Qe, Ne), ee.offset > Me.byteLength ? (Me = this._resizeBuffer(Me, ee.offset), ee.offset = fe, this.encodeFullSync(ee, Me, Pe, Be, fe)) : Me.subarray(0, ee.offset)
      }
      _resizeBuffer(ee, Me) {
        const Pe = Math.ceil(Me / xB.BUFFER_SIZE) * xB.BUFFER_SIZE,
          Be = new Uint8Array(Pe);
        return Be.set(ee), ee === this.sharedBuffer && (this.sharedBuffer = Be), Be
      }
      encodeAll() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ee, Me, !1)
      }
      encodeAllView(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const fe = Pe.offset;
        return Be = this.encodeFullSync(Pe, Be, !0, ee, fe), TB(Be.subarray(0, Me), Be.subarray(fe, Pe.offset))
      }
      ensureCapacity(ee, Me) {
        if (Me + xB.BUFFER_SIZE <= ee.byteLength) return ee;
        const Pe = Math.ceil((Me + xB.BUFFER_SIZE) / xB.BUFFER_SIZE) * xB.BUFFER_SIZE,
          Be = new Uint8Array(Pe);
        return Be.set(ee.subarray(0, Me)), ee === this.sharedBuffer && (this.sharedBuffer = Be), Be
      }
      encodeView(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ne = Pe.offset;
        this._emitStreamPriority(ee);
        for (const Fe of ee.changes.keys()) {
          const Me = ee.changes.get(Fe),
            Ee = this.root.changeTrees[Fe];
          if (void 0 === Ee) {
            ee.changes.delete(Fe);
            continue
          }
          if (0 === Me.size) continue;
          const Ne = Ee.encDescriptor,
            ge = Ne.encoder,
            Ue = Ne.metadata,
            Ke = Ee.ref,
            ie = Ee.refTarget;
          Be = this.ensureCapacity(Be, Pe.offset), Be[Pe.offset++] = 255, MM.number(Be, Ke[Qe], Pe);
          for (const [Fe, de] of Me) {
            let Me;
            if (-1 === Fe) {
              const ee = ie.tmpItems,
                Me = ie.deletedIndexes;
              for (let Ne = 0; Ne < ee.length; Ne++) void 0 !== ee[Ne] && !0 !== Me[Ne] && ge(this, Be, Ee, Ne, fe.ADD, Pe, !1, !0, Ue);
              continue
            }
            if ("number" === typeof Fe) Me = Fe;
            else {
              const Pe = Fe.indexInParent(Ke);
              if (void 0 === Pe) continue;
              if (Me = Pe, de === fe.ADD && Ee.getChange(Me) === fe.DELETE) {
                ee.changes.delete(Fe.ref[Qe]);
                continue
              }
            }
            ge(this, Be, Ee, Me, void 0 !== ie[ke](Me) && de || fe.DELETE, Pe, !1, !0, Ue)
          }
        }
        return ee.changes.clear(), Be = this.encode(Pe, ee, Be), Ee ? TB(Be.subarray(0, Me), Be.subarray(Ne, Pe.offset)) : Be.subarray(Ne, Pe.offset)
      }
      encodeUnreliableView(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const fe = Pe.offset;
        return Be = this.encodeUnreliable(Pe, ee, Be, fe), TB(Be.subarray(0, Me), Be.subarray(fe, Pe.offset))
      }
      _emitStreamBroadcast(ee, Me) {
        const Pe = this.root.streamTrees;
        for (const Be of Pe) {
          const Pe = Be,
            Ee = Pe[me],
            Ne = Pe[Qe];
          if (void 0 === Ne) continue;
          const Fe = Pe._stream,
            ge = Fe.broadcastDeletes,
            Ue = Fe.broadcastPending,
            Ke = Fe.sentBroadcast,
            ie = ge.size > 0,
            de = Ue.size > 0,
            Oe = Ee.encDescriptor,
            Re = Oe.encoder,
            ue = Oe.metadata;
          if (ie || de) {
            if (ee[Me.offset++] = 255, MM.number(ee, Ne, Me), ie) {
              for (const Pe of ge) Re(this, ee, Ee, Pe, fe.DELETE, Me, !1, !1, ue);
              ge.clear()
            }
            const Be = Fe.maxPerTick,
              de = [];
            let Oe = 0;
            const Ze = [];
            for (const Ne of Ue) {
              if (Oe >= Be) break;
              const Qe = Pe[ke](Ne);
              void 0 !== Qe ? (Re(this, ee, Ee, Ne, fe.ADD, Me, !1, !1, ue), Ke.add(Ne), de.push(Qe), Ze.push(Ne), Oe++) : Ze.push(Ne)
            }
            for (const ee of Ze) Ue.delete(ee);
            for (const Pe of de) {
              const Be = Pe[me];
              if (void 0 === Be) continue;
              const Ee = Pe[Qe];
              if (void 0 === Ee) continue;
              ee[Me.offset++] = 255, MM.number(ee, Ee, Me);
              const Ne = Be.encDescriptor,
                Fe = Ne.encoder,
                ge = Ne.metadata;
              Be.forEachLive((Pe => {
                pM.hasUnreliableAtIndex(ge, Pe) || Fe(this, ee, Be, Pe, fe.ADD, Me, !1, !1, ge)
              }))
            }
          }
          for (const Be of Ke) {
            const fe = Pe[ke](Be);
            if (void 0 === fe) continue;
            const Ee = fe[me];
            if (void 0 === Ee || !Ee.has()) continue;
            const Ne = fe[Qe];
            if (void 0 === Ne) continue;
            ee[Me.offset++] = 255, MM.number(ee, Ne, Me);
            const Fe = Ee.encDescriptor,
              ge = Fe.encoder,
              Ue = Fe.metadata;
            Ee.forEach(((Pe, Be) => {
              Pe < 0 || pM.hasUnreliableAtIndex(Ue, Pe) || ge(this, ee, Ee, Pe, Be, Me, !1, !1, Ue)
            }))
          }
        }
      }
      _emitStreamPriority(ee) {
        const Me = this.root.streamTrees;
        if (0 === Me.size) return;
        const Pe = ee.id;
        for (const Be of Me) {
          const Me = Be,
            Ee = Me._stream,
            Ne = Ee.pendingByView.get(Pe);
          if (void 0 === Ne || 0 === Ne.size) continue;
          const Fe = Ee.priorityByView?.get(Pe),
            ge = void 0 !== Fe,
            Ue = Ee.priority,
            Ke = Ee.maxPerTick,
            ie = [],
            de = [];
          if (ge || void 0 !== Ue) {
            const Pe = [],
              Be = [];
            let fe = 0;
            for (const Ee of Ne) {
              const Ne = Me[ke](Ee);
              if (void 0 === Ne) {
                de.push(Ee);
                continue
              }
              const Qe = ge ? Fe(Ne) : Ue(ee, Ne);
              if (fe < Ke) {
                let ee = fe++;
                for (; ee > 0 && Be[ee - 1] < Qe;) Be[ee] = Be[ee - 1], Pe[ee] = Pe[ee - 1], ee--;
                Be[ee] = Qe, Pe[ee] = Ee
              } else if (Qe > Be[Ke - 1]) {
                let ee = Ke - 1;
                for (; ee > 0 && Be[ee - 1] < Qe;) Be[ee] = Be[ee - 1], Pe[ee] = Pe[ee - 1], ee--;
                Be[ee] = Qe, Pe[ee] = Ee
              }
            }
            for (let ee = 0; ee < fe; ee++) ie.push(Pe[ee])
          } else
            for (const ee of Ne) {
              if (ie.length >= Ke) break;
              ie.push(ee)
            }
          for (const ee of de) Ne.delete(ee);
          const Oe = ie.length;
          let Re = Ee.sentByView.get(Pe);
          void 0 === Re && (Re = new Set, Ee.sentByView.set(Pe, Re));
          for (let Pe = 0; Pe < Oe; Pe++) {
            const Be = ie[Pe],
              Ee = Me[ke](Be);
            if (void 0 === Ee) {
              Ne.delete(Be);
              continue
            }
            ee._addImmediate(Ee);
            const Fe = Ee[me];
            if (void 0 !== Fe) {
              const Me = Ee[Qe];
              let Pe = ee.changes.get(Me);
              void 0 === Pe && (Pe = new Map, ee.changes.set(Me, Pe));
              const Be = Fe.metadata;
              Fe.forEachLive((ee => {
                pM.hasUnreliableAtIndex(Be, ee) || Pe.set(ee, fe.ADD)
              }))
            }
            Ne.delete(Be), Re.add(Be)
          }
        }
      }
      discardChanges() {
        const ee = this.root.changes;
        let Me = ee.next;
        const Pe = this.root;
        for (; Me;) {
          const ee = Me.next;
          Me.changeTree.endEncode(), Pe.releaseNode(Me), Me = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      discardUnreliableChanges() {
        const ee = this.root.unreliableChanges;
        let Me = ee.next;
        const Pe = this.root;
        for (; Me;) {
          const ee = Me.next;
          Me.changeTree.endEncodeUnreliable(), Pe.releaseNode(Me), Me = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      tryEncodeTypeId(ee, Me, Pe, Be) {
        const fe = this.context.getTypeId(Me),
          Ee = this.context.getTypeId(Pe);
        void 0 !== Ee ? fe !== Ee && (ee[Be.offset++] = 213, MM.number(ee, Ee, Be)) : console.warn(`@colyseus/schema WARNING: Class "${Pe.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const Me = 0 === ee.activeViews.size;
        for (const Pe of ee.streamTrees)
          if (Me ? wM(Pe) : oM(Pe, ee)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class HB extends Error {
      constructor(ee) {
        super(ee), this.name = "DecodingWarning"
      }
    }
    const qB = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class zB {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ee, Me), void 0 === Me[Qe] ? (qB.value = ee, Object.defineProperty(Me, Qe, qB)) : Me[Qe] !== ee && (Me[Qe] = ee), Pe && (this.refCount[ee] = (this.refCount[ee] || 0) + 1), this.deletedRefs.has(ee) && this.deletedRefs.delete(ee)
      }
      removeRef(ee) {
        const Me = this.refCount[ee];
        if (void 0 !== Me)
          if (0 !== Me)(this.refCount[ee] = Me - 1) <= 0 && this.deletedRefs.add(ee);
          else try {
            const Me = this.refs.get(ee);
            throw new HB(`trying to remove refId '${ee}' with 0 refCount (${Me.constructor.name}: ${JSON.stringify(Me)})`)
          } catch (Ef) {
            console.warn(Ef)
          } else try {
            throw new HB("trying to remove refId that doesn't exist: " + ee)
          } catch (Ef) {
            console.warn(Ef)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ee => {
          if (this.refCount[ee] > 0) return;
          const Me = this.refs.get(ee),
            Pe = Me.constructor[Symbol.metadata];
          if (null != Pe)
            for (const Be in Pe) {
              const ee = Me[Pe[Be].name];
              if ("object" === typeof ee && ee) {
                const Me = ee[Qe];
                void 0 === Me || this.deletedRefs.has(Me) || this.removeRef(Me)
              }
            } else "function" === typeof Me[Oe] && Array.from(Me.values()).forEach((ee => {
              const Me = ee[Qe];
              void 0 === Me || this.deletedRefs.has(Me) || this.removeRef(Me)
            }));
          this.refs.delete(ee), delete this.refCount[ee], delete this.callbacks[ee]
        })), this.deletedRefs.clear()
      }
      addCallback(ee, Me, Pe) {
        if (void 0 === ee) {
          const ee = "number" === typeof Me ? fe[Me] : Me;
          throw new Error(`Can't addCallback on '${ee}' (refId is undefined)`)
        }
        return this.callbacks[ee] || (this.callbacks[ee] = {}), this.callbacks[ee][Me] || (this.callbacks[ee][Me] = []), this.callbacks[ee][Me].push(Pe), () => this.removeCallback(ee, Me, Pe)
      }
      removeCallback(ee, Me, Pe) {
        const Be = this.callbacks?.[ee]?.[Me]?.indexOf(Pe);
        void 0 !== Be && -1 !== Be && JB(this.callbacks[ee][Me], Be)
      }
    }
    class pB {
      context;
      state;
      root;
      currentRefId = 0;
      rC;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ee, Me) {
        this.setState(ee), this.context = Me || new WM(ee.constructor)
      }
      setState(ee) {
        this.state = ee, this.root = new zB, this.root.addRef(0, ee)
      }
      decode(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const fe = void 0 !== this.rC ? [] : null,
          Ee = this.root,
          Ne = ee.byteLength;
        let Qe = Pe.constructor[Ue];
        for (this.currentRefId = 0; Me.offset < Ne;) {
          if (ee[Me.offset] == Be) {
            Me.offset++, Pe[Se]?.();
            const Be = ZM.number(ee, Me),
              fe = Ee.refs.get(Be);
            fe ? (Pe = fe, Qe = Pe.constructor[Ue], this.currentRefId = Be) : (console.error(`"refId" not found: ${Be}`, {
              previousRef: Pe,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ee, Me, Ne));
            continue
          } - 1 !== Qe(this, ee, Me, Pe, fe) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ee, Me, Ne))
        }
        return Pe[Se]?.(), null !== this.resyncVisited && function(ee, Me) {
          ee.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : WP(ee, ee.state, new Set, Me)
        }(this, fe), null !== fe && this.rC?.(fe), Ee.garbageCollectDeletedRefs(), fe
      }
      decodeResync(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ee, Me)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ee, Me, Pe) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const fe = {
          offset: Me.offset
        };
        for (; Me.offset < Pe && (ee[Me.offset] !== Be || (fe.offset = Me.offset + 1, !this.root.refs.has(ZM.number(ee, fe))));) Me.offset++
      }
      getInstanceType(ee, Me, Pe) {
        let Be;
        if (213 === ee[Me.offset]) {
          Me.offset++;
          const Pe = ZM.number(ee, Me);
          Be = this.context.get(Pe)
        }
        return Be || Pe
      }
      createInstanceOfType(ee) {
        return ee.initializeForDecoder()
      }
      removeChildRefs(ee, Me) {
        const Pe = "string" !== typeof ee[Oe],
          Be = ee[Qe];
        ee.forEach(((Ee, Ne) => {
          Me?.push({
            ref: ee,
            refId: Be,
            op: fe.DELETE,
            field: Ne,
            value: void 0,
            previousValue: Ee
          }), Pe && this.root.removeRef(Ee[Qe])
        }))
      }
    }
    const cB = nB({
        min: iB.float64(),
        max: iB.float64(),
        bits: iB.uint8(),
        mode: iB.uint8()
      }, "QuantizedDescriptor"),
      jB = nB({
        name: iB.string(),
        type: iB.string(),
        referencedType: iB.number(),
        childPrimitive: iB.string(),
        quantized: iB.ref(cB).optional()
      }, "ReflectionField"),
      sB = nB({
        id: iB.number(),
        extendsId: iB.number(),
        fields: iB.array(jB)
      }, "ReflectionType"),
      hB = nB({
        types: iB.array(sB),
        rootType: iB.number()
      }, "Reflection");

    function tB(ee) {
      const Me = ee.root,
        Pe = Me.callbacks,
        Be = new WeakMap;
      let Ee;

      function Ne(ee, Pe) {
        let ge = Pe.instance?.constructor[Symbol.metadata] || ee,
          Ue = Pe.instance && "function" === typeof Pe.instance.forEach || ee && !aB.is(ee);
        if (ge && !Ue) {
          const ee = function(ee, fe, Ne, Fe) {
            return Fe && void 0 !== Pe.instance[fe] && !Be.has(Ee) && Ne(Pe.instance[fe], void 0), Me.addCallback(ee[Qe], fe, Ne)
          };
          return new Proxy({
            listen: function(Me, fe) {
              let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Pe.instance) return ee(Pe.instance, Me, fe, Ne);
              {
                let Qe = () => {};
                return Pe.onInstanceAvailable(((Pe, Fe) => {
                  Qe = ee(Pe, Me, fe, Ne && Fe && !Be.has(Ee))
                })), () => Qe()
              }
            },
            onChange: function(ee) {
              return Me.addCallback(Pe.instance[Qe], fe.REPLACE, ee)
            },
            bindTo: function(ee, Be) {
              return Be || (Be = Object.keys(ge).map((ee => ge[ee].name))), Me.addCallback(Pe.instance[Qe], fe.REPLACE, (() => {
                Be.forEach((Me => ee[Me] = Pe.instance[Me]))
              }))
            }
          }, {
            get(ee, Me) {
              const Be = ge[ge[Me]];
              if (Be) {
                const ee = Pe.instance?.[Me],
                  fe = Be => {
                    const fe = Fe(Pe.instance).listen(Me, ((ee, Me) => {
                      Be(ee, !1), fe?.()
                    }), !1);
                    void 0 !== ee?.[Qe] && Be(ee, !0)
                  };
                return Ne(Be.type, {
                  instance: void 0 !== ee?.[Qe] && ee,
                  parentInstance: Pe.instance,
                  onInstanceAvailable: fe
                })
              }
              return ee[Me]
            },
            has: (ee, Me) => void 0 !== ge[Me],
            set(ee, Me, Pe) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Me) {
              throw new Error("not allowed")
            }
          })
        } {
          const ee = function(ee, Pe, Ne) {
              return Ne && ee.forEach(((ee, Me) => Pe(ee, Me))), Me.addCallback(ee[Qe], fe.ADD, ((ee, Me) => {
                Be.set(Pe, !0), Ee = Pe, Pe(ee, Me), Be.delete(Pe), Ee = void 0
              }))
            },
            Ne = function(ee, Pe) {
              return Me.addCallback(ee[Qe], fe.DELETE, Pe)
            },
            Fe = function(ee, Pe) {
              return Me.addCallback(ee[Qe], fe.REPLACE, Pe)
            };
          return new Proxy({
            gJ: function(Me) {
              let fe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Pe.instance) return ee(Pe.instance, Me, fe && !Be.has(Ee));
              if (Pe.onInstanceAvailable) {
                let Ne = () => {};
                return Pe.onInstanceAvailable(((Pe, Qe) => {
                  Ne = ee(Pe, Me, fe && Qe && !Be.has(Ee))
                })), () => Ne()
              }
            },
            sL: function(ee) {
              if (Pe.instance) return Ne(Pe.instance, ee);
              if (Pe.onInstanceAvailable) {
                let Me = () => {};
                return Pe.onInstanceAvailable((Pe => {
                  Me = Ne(Pe, ee)
                })), () => Me()
              }
            },
            onChange: function(ee) {
              if (Pe.instance) return Fe(Pe.instance, ee);
              if (Pe.onInstanceAvailable) {
                let Me = () => {};
                return Pe.onInstanceAvailable((Pe => {
                  Me = Fe(Pe, ee)
                })), () => Me()
              }
            }
          }, {
            get(ee, Me) {
              if (!ee[Me]) throw new Error(`Can't access '${Me}' through callback proxy. access the instance directly.`);
              return ee[Me]
            },
            has: (ee, Me) => void 0 !== ee[Me],
            set(ee, Me, Pe) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Me) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Fe(ee) {
        return Ne(void 0, {
          instance: ee
        })
      }
      return ee.rC = function(ee) {
        const Me = new Set;
        for (let Be = 0, Ee = ee.length; Be < Ee; Be++) {
          const Ee = ee[Be],
            Ne = Ee.refId,
            Fe = Ee.ref,
            ge = Pe[Ne];
          if (ge) {
            if ((Ee.op & fe.DELETE) === fe.DELETE && aB.isSchema(Ee.previousValue)) {
              const ee = Pe[Ee.previousValue[Qe]]?.[fe.DELETE];
              for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me]()
            }
            if (aB.isSchema(Fe)) {
              if (!Me.has(Ne)) {
                const ee = ge?.[fe.REPLACE];
                for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me]()
              }
              if (ge.hasOwnProperty(Ee.field)) {
                const ee = ge[Ee.field];
                for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me](Ee.value, Ee.previousValue)
              }
            } else {
              if ((Ee.op & fe.DELETE) === fe.DELETE) {
                if (void 0 !== Ee.previousValue) {
                  const ee = ge[fe.DELETE];
                  for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me](Ee.previousValue, Ee.dynamicIndex ?? Ee.field)
                }
                if ((Ee.op & fe.ADD) === fe.ADD) {
                  const ee = ge[fe.ADD];
                  for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me](Ee.value, Ee.dynamicIndex ?? Ee.field)
                }
              } else if ((Ee.op & fe.ADD) === fe.ADD && Ee.previousValue !== Ee.value) {
                const ee = ge[fe.ADD];
                for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me](Ee.value, Ee.dynamicIndex ?? Ee.field)
              }
              if (Ee.value !== Ee.previousValue && (void 0 !== Ee.value || void 0 !== Ee.previousValue)) {
                const ee = ge[fe.REPLACE];
                for (let Me = ee?.length - 1; Me >= 0; Me--) ee[Me](Ee.value, Ee.dynamicIndex ?? Ee.field)
              }
            }
            Me.add(Ne)
          }
        }
      }, Fe
    }

    function ef(ee, Me) {
      ee.rC = Me
    }
    hB.encode = function(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Pe = ee.context,
        Be = new hB,
        fe = new xB(Be),
        Ee = Pe.schemas.get(ee.state.constructor);
      Ee > 0 && (Be.rootType = Ee);
      const Ne = new Set,
        Qe = {},
        Fe = ee => {
          if (void 0 === ee.extendsId || Ne.has(ee.extendsId)) {
            Ne.add(ee.id), Be.types.push(ee);
            const Me = Qe[ee.id];
            void 0 !== Me && (delete Qe[ee.id], Me.forEach((ee => Fe(ee))))
          } else void 0 === Qe[ee.extendsId] && (Qe[ee.extendsId] = []), Qe[ee.extendsId].push(ee)
        };
      Pe.schemas.forEach(((ee, Me) => {
        const Be = new sB;
        Be.id = Number(ee);
        const fe = Object.getPrototypeOf(Me);
        fe !== aB && (Be.extendsId = Pe.schemas.get(fe));
        const Ee = Me[Symbol.metadata];
        if (Ee !== fe[Symbol.metadata]) {
          const ee = Ee[ne] ?? -1;
          for (let Me = 0; Me <= ee; Me++) {
            const ee = Ee[Me];
            if (void 0 === ee) continue;
            const fe = ee.name;
            if (!Object.prototype.hasOwnProperty.call(Ee, fe)) continue;
            const Ne = new jB;
            let Qe;
            if (Ne.name = fe, "string" === typeof ee.type) Qe = ee.type;
            else if (VM(ee.type)) {
              const Me = ee.type.quantized;
              Qe = "quantized";
              const Pe = new cB;
              Pe.min = Me.min, Pe.max = Me.max, Pe.bits = Me.bits, Pe.mode = Me.wrap ? 1 : 0, Ne.quantized = Pe
            } else {
              let Me;
              aB.is(ee.type) ? (Qe = "ref", Me = ee.type) : (Qe = Object.keys(ee.type)[0], "string" === typeof ee.type[Qe] ? Ne.childPrimitive = ee.type[Qe] : Me = ee.type[Qe]), Ne.referencedType = Me ? Pe.getTypeId(Me) : -1
            }
            Ne.type = Qe, Be.fields.push(Ne)
          }
        }
        Fe(Be)
      }));
      for (const ge in Qe) Qe[ge].forEach((ee => Be.types.push(ee)));
      return fe.encodeAll(Me).slice(0, Me.offset)
    }, hB.decode = function(ee, Me) {
      const Pe = new hB;
      new pB(Pe).decode(ee, Me);
      const Be = new WM;
      Pe.types.forEach((ee => {
        const Me = Be.get(ee.extendsId) ?? aB,
          Pe = class extends Me {};
        WM.register(Pe), Be.add(Pe, ee.id)
      }), {});
      Pe.types.forEach((ee => {
        const Me = Be.get(ee.id),
          fe = pM.initialize(Me),
          Ee = [];
        let Ne = ee;
        do {
          Ee.push(Ne), Ne = Pe.types.find((ee => ee.id === Ne.extendsId))
        } while (Ne);
        let Qe = 0;
        Ee.reverse().forEach((ee => {
          ((ee, Me, Pe) => {
            Me.fields.forEach(((Me, fe) => {
              const Ee = Pe + fe;
              if (void 0 !== Me.quantized) {
                const Pe = Me.quantized;
                pM.addField(ee, Ee, Me.name, {
                  quantized: GM({
                    min: Pe.min,
                    max: Pe.max,
                    bits: Pe.bits,
                    mode: 1 === Pe.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Me.referencedType) {
                const Pe = Me.type,
                  fe = Be.get(Me.referencedType) ?? Me.childPrimitive;
                "ref" === Pe ? pM.addField(ee, Ee, Me.name, fe) : pM.addField(ee, Ee, Me.name, {
                  [Pe]: fe
                })
              } else pM.addField(ee, Ee, Me.name, Me.type)
            }))
          })(fe, ee, Qe), Qe += ee.fields.length
        }))
      }));
      const fe = new(Be.get(Pe.rootType || 0));
      return new pB(fe, Be)
    }, hB.makeEncodable = function(ee) {
      const Me = ee[Symbol.metadata];
      if (!Me) return ee;
      const Pe = Me[ne];
      if (void 0 === Pe) return ee;
      for (let Be = 0; Be <= Pe; Be++) {
        const Pe = Me[Be];
        Pe && pM.defineField(ee, Me, Be, Pe.name, Pe.type)
      }
      return Object.prototype.hasOwnProperty.call(ee, be) && delete ee[be], ee
    };
    class Mf {
      fK;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ee) {
        this.fK = ee, this.fK.rC = this.rC.bind(this)
      }
      get callbacks() {
        return this.fK.root.callbacks
      }
      get state() {
        return this.fK.state
      }
      addCallback(ee, Me, Pe) {
        return this.fK.root.addCallback(ee, Me, Pe)
      }
      addCallbackOrWaitCollectionAvailable(ee, Me, Pe, Be) {
        let Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ne = () => {};
        const Fe = () => Ne(),
          ge = ee[Me];
        if (ge && void 0 !== ge[Qe]) return Ee = Ee && !1 === this.isTriggering, Pe === fe.ADD && Ee && ge.forEach(((ee, Me) => {
          Be(ee, Me)
        })), this.addCallback(ge[Qe], Pe, Be);
        {
          let fe;
          return fe = this.addCallback(ee[Qe], Me, ((ee, Me) => {
            null !== ee && void 0 !== ee && (fe(), Ne = this.addCallback(ee[Qe], Pe, Be))
          })), Ne = fe, Fe
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ee, Me, Pe) {
        let Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Be = Be && !1 === this.isTriggering;
        const fe = ee[Me];
        return Be && null !== fe && void 0 !== fe && Pe(fe, void 0), this.addCallback(ee[Qe], Me, Pe)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ee = arguments.length <= 0 ? void 0 : arguments[0],
            Me = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ee[Qe], fe.REPLACE, Me)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fe.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fe.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      gJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fe.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fe.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      sL() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], fe.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], fe.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ee, Me, Pe) {
        let Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ee = ee.constructor[Symbol.metadata];
        Pe || (Pe = Object.keys(Ee).filter((ee => !isNaN(Number(ee)))).map((ee => Ee[ee].name)));
        const Ne = () => {
          for (const Be of Pe) {
            const Pe = ee[Be];
            void 0 !== Pe && (Me[Be] = Pe)
          }
        };
        return Be && Ne(), this.addCallback(ee[Qe], fe.REPLACE, Ne)
      }
      rC(ee) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Me = 0, Pe = ee.length; Me < Pe; Me++) {
          const Pe = ee[Me],
            Be = Pe.refId,
            Ee = Pe.ref,
            Ne = this.callbacks[Be];
          if (Ne) {
            if ((Pe.op & fe.DELETE) === fe.DELETE && aB.isSchema(Pe.previousValue)) {
              const ee = Pe.previousValue[Qe],
                Me = this.callbacks[ee]?.[fe.DELETE];
              if (Me)
                for (let Pe = Me.length - 1; Pe >= 0; Pe--) try {
                  Me[Pe]()
                } catch (Ef) {
                  console.error(Ef)
                }
            }
            if (aB.isSchema(Ee)) {
              if (!this.uniqueRefIds.has(Be)) {
                const ee = Ne[fe.REPLACE];
                if (ee)
                  for (let Me = ee.length - 1; Me >= 0; Me--) try {
                    ee[Me]()
                  } catch (Ef) {
                    console.error(Ef)
                  }
              }
              const ee = Ne[Pe.field];
              if (ee)
                for (let Me = ee.length - 1; Me >= 0; Me--) try {
                  ee[Me](Pe.value, Pe.previousValue)
                } catch (Ef) {
                  console.error(Ef)
                }
            } else {
              const ee = Pe.dynamicIndex ?? Pe.field;
              if ((Pe.op & fe.DELETE) === fe.DELETE) {
                if (void 0 !== Pe.previousValue) {
                  const Me = Ne[fe.DELETE];
                  if (Me)
                    for (let Be = Me.length - 1; Be >= 0; Be--) try {
                      Me[Be](Pe.previousValue, ee)
                    } catch (Ef) {
                      console.error(Ef)
                    }
                }
                if ((Pe.op & fe.ADD) === fe.ADD) {
                  const Me = Ne[fe.ADD];
                  if (Me)
                    for (let Be = Me.length - 1; Be >= 0; Be--) try {
                      Me[Be](Pe.value, ee)
                    } catch (Ef) {
                      console.error(Ef)
                    }
                }
              } else if ((Pe.op & fe.ADD) === fe.ADD && Pe.previousValue !== Pe.value) {
                const Me = Ne[fe.ADD];
                if (Me)
                  for (let Be = Me.length - 1; Be >= 0; Be--) try {
                    Me[Be](Pe.value, ee)
                  } catch (Ef) {
                    console.error(Ef)
                  }
              }
              if (Pe.value !== Pe.previousValue) {
                const Me = Ne[fe.REPLACE];
                if (Me)
                  for (let Be = Me.length - 1; Be >= 0; Be--) try {
                    Me[Be](ee, Pe.value)
                  } catch (Ef) {
                    console.error(Ef)
                  }
              }
            }
            this.uniqueRefIds.add(Be)
          }
        }
        this.isTriggering = !1
      }
    }
    const Pf = {
      get(ee) {
        if (ee instanceof pB) return new Mf(ee);
        if ("fK" in ee.xZ) return new Mf(ee.xZ.fK);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ee) {
        if (ee instanceof pB) return tB(ee);
        if ("fK" in ee.xZ) return tB(ee.xZ.fK);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ee, Me) => ef(ee, Me)
    };
    class Bf {
      _free = [];
      _factory;
      _maxSize;
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ee, this._maxSize = Me.maxSize ?? 1 / 0;
        const Pe = Me.preallocate ?? 0;
        for (let Be = 0; Be < Pe; Be++) this._free.push(ee())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ee) {
        aB.reset(ee), this._free.length < this._maxSize && this._free.push(ee)
      }
      get size() {
        return this._free.length
      }
    }

    function ff(ee) {
      return new Bf((() => new ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    IM("map", {
      constructor: fB
    }), IM("array", {
      constructor: PB
    }), IM("set", {
      constructor: NB
    }), IM("collection", {
      constructor: EB
    })
  },
  10600: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      __addDisposableResource: () => Ve,
      __assign: () => Ee,
      __asyncDelegator: () => ve,
      __asyncGenerator: () => be,
      __asyncValues: () => ne,
      __await: () => De,
      __awaiter: () => de,
      __classPrivateFieldGet: () => Xe,
      __classPrivateFieldIn: () => Ge,
      __classPrivateFieldSet: () => le,
      __createBinding: () => Oe,
      __decorate: () => Qe,
      __disposeResources: () => Le,
      __esDecorate: () => ge,
      __exportStar: () => Re,
      __extends: () => fe,
      __generator: () => me,
      __importDefault: () => Je,
      __importStar: () => we,
      __makeTemplateObject: () => Ae,
      __metadata: () => ie,
      __param: () => Fe,
      __propKey: () => Ke,
      __read: () => Ze,
      __rest: () => Ne,
      __rewriteRelativeImportExtension: () => Ce,
      __runInitializers: () => Ue,
      __setFunctionName: () => ke,
      __spread: () => Se,
      __spreadArray: () => Ie,
      __spreadArrays: () => re,
      __values: () => ue,
      default: () => We
    });
    var Be = function(ee, Me) {
      return Be = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ee, Me) {
        ee.__proto__ = Me
      } || function(ee, Me) {
        for (var Pe in Me) Object.prototype.hasOwnProperty.call(Me, Pe) && (ee[Pe] = Me[Pe])
      }, Be(ee, Me)
    };

    function fe(ee, Me) {
      if ("function" !== typeof Me && null !== Me) throw new TypeError("Class extends value " + String(Me) + " is not a constructor or null");

      function Pe() {
        this.constructor = ee
      }
      Be(ee, Me), ee.prototype = null === Me ? Object.create(Me) : (Pe.prototype = Me.prototype, new Pe)
    }
    var Ee = function() {
      return Ee = Object.assign || function(ee) {
        for (var Me, Pe = 1, Be = arguments.length; Pe < Be; Pe++)
          for (var fe in Me = arguments[Pe]) Object.prototype.hasOwnProperty.call(Me, fe) && (ee[fe] = Me[fe]);
        return ee
      }, Ee.apply(this, arguments)
    };

    function Ne(ee, Me) {
      var Pe = {};
      for (var Be in ee) Object.prototype.hasOwnProperty.call(ee, Be) && Me.indexOf(Be) < 0 && (Pe[Be] = ee[Be]);
      if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
        var fe = 0;
        for (Be = Object.getOwnPropertySymbols(ee); fe < Be.length; fe++) Me.indexOf(Be[fe]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, Be[fe]) && (Pe[Be[fe]] = ee[Be[fe]])
      }
      return Pe
    }

    function Qe(ee, Me, Pe, Be) {
      var fe, Ee = arguments.length,
        Ne = Ee < 3 ? Me : null === Be ? Be = Object.getOwnPropertyDescriptor(Me, Pe) : Be;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ne = Reflect.decorate(ee, Me, Pe, Be);
      else
        for (var Qe = ee.length - 1; Qe >= 0; Qe--)(fe = ee[Qe]) && (Ne = (Ee < 3 ? fe(Ne) : Ee > 3 ? fe(Me, Pe, Ne) : fe(Me, Pe)) || Ne);
      return Ee > 3 && Ne && Object.defineProperty(Me, Pe, Ne), Ne
    }

    function Fe(ee, Me) {
      return function(Pe, Be) {
        Me(Pe, Be, ee)
      }
    }

    function ge(ee, Me, Pe, Be, fe, Ee) {
      function Ne(ee) {
        if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
        return ee
      }
      for (var Qe, Fe = Be.kind, ge = "getter" === Fe ? "get" : "setter" === Fe ? "set" : "value", Ue = !Me && ee ? Be.static ? ee : ee.prototype : null, Ke = Me || (Ue ? Object.getOwnPropertyDescriptor(Ue, Be.name) : {}), ke = !1, ie = Pe.length - 1; ie >= 0; ie--) {
        var de = {};
        for (var me in Be) de[me] = "access" === me ? {} : Be[me];
        for (var me in Be.access) de.access[me] = Be.access[me];
        de.addInitializer = function(ee) {
          if (ke) throw new TypeError("Cannot add initializers after decoration has completed");
          Ee.push(Ne(ee || null))
        };
        var Oe = (0, Pe[ie])("accessor" === Fe ? {
          get: Ke.get,
          set: Ke.set
        } : Ke[ge], de);
        if ("accessor" === Fe) {
          if (void 0 === Oe) continue;
          if (null === Oe || "object" !== typeof Oe) throw new TypeError("Object expected");
          (Qe = Ne(Oe.get)) && (Ke.get = Qe), (Qe = Ne(Oe.set)) && (Ke.set = Qe), (Qe = Ne(Oe.init)) && fe.unshift(Qe)
        } else(Qe = Ne(Oe)) && ("field" === Fe ? fe.unshift(Qe) : Ke[ge] = Qe)
      }
      Ue && Object.defineProperty(Ue, Be.name, Ke), ke = !0
    }

    function Ue(ee, Me, Pe) {
      for (var Be = arguments.length > 2, fe = 0; fe < Me.length; fe++) Pe = Be ? Me[fe].call(ee, Pe) : Me[fe].call(ee);
      return Be ? Pe : void 0
    }

    function Ke(ee) {
      return "symbol" === typeof ee ? ee : "".concat(ee)
    }

    function ke(ee, Me, Pe) {
      return "symbol" === typeof Me && (Me = Me.description ? "[".concat(Me.description, "]") : ""), Object.defineProperty(ee, "name", {
        configurable: !0,
        value: Pe ? "".concat(Pe, " ", Me) : Me
      })
    }

    function ie(ee, Me) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ee, Me)
    }

    function de(ee, Me, Pe, Be) {
      return new(Pe || (Pe = Promise))((function(fe, Ee) {
        function Ne(ee) {
          try {
            Fe(Be.next(ee))
          } catch (Me) {
            Ee(Me)
          }
        }

        function Qe(ee) {
          try {
            Fe(Be.throw(ee))
          } catch (Me) {
            Ee(Me)
          }
        }

        function Fe(ee) {
          var Me;
          ee.done ? fe(ee.value) : (Me = ee.value, Me instanceof Pe ? Me : new Pe((function(ee) {
            ee(Me)
          }))).then(Ne, Qe)
        }
        Fe((Be = Be.apply(ee, Me || [])).next())
      }))
    }

    function me(ee, Me) {
      var Pe, Be, fe, Ee = {
          label: 0,
          sent: function() {
            if (1 & fe[0]) throw fe[1];
            return fe[1]
          },
          trys: [],
          ops: []
        },
        Ne = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Ne.next = Qe(0), Ne.throw = Qe(1), Ne.return = Qe(2), "function" === typeof Symbol && (Ne[Symbol.iterator] = function() {
        return this
      }), Ne;

      function Qe(Qe) {
        return function(Fe) {
          return function(Qe) {
            if (Pe) throw new TypeError("Generator is already executing.");
            for (; Ne && (Ne = 0, Qe[0] && (Ee = 0)), Ee;) try {
              if (Pe = 1, Be && (fe = 2 & Qe[0] ? Be.return : Qe[0] ? Be.throw || ((fe = Be.return) && fe.call(Be), 0) : Be.next) && !(fe = fe.call(Be, Qe[1])).done) return fe;
              switch (Be = 0, fe && (Qe = [2 & Qe[0], fe.value]), Qe[0]) {
                case 0:
                case 1:
                  fe = Qe;
                  break;
                case 4:
                  return Ee.label++, {
                    value: Qe[1],
                    done: !1
                  };
                case 5:
                  Ee.label++, Be = Qe[1], Qe = [0];
                  continue;
                case 7:
                  Qe = Ee.ops.pop(), Ee.trys.pop();
                  continue;
                default:
                  if (!(fe = (fe = Ee.trys).length > 0 && fe[fe.length - 1]) && (6 === Qe[0] || 2 === Qe[0])) {
                    Ee = 0;
                    continue
                  }
                  if (3 === Qe[0] && (!fe || Qe[1] > fe[0] && Qe[1] < fe[3])) {
                    Ee.label = Qe[1];
                    break
                  }
                  if (6 === Qe[0] && Ee.label < fe[1]) {
                    Ee.label = fe[1], fe = Qe;
                    break
                  }
                  if (fe && Ee.label < fe[2]) {
                    Ee.label = fe[2], Ee.ops.push(Qe);
                    break
                  }
                  fe[2] && Ee.ops.pop(), Ee.trys.pop();
                  continue
              }
              Qe = Me.call(ee, Ee)
            } catch (Fe) {
              Qe = [6, Fe], Be = 0
            } finally {
              Pe = fe = 0
            }
            if (5 & Qe[0]) throw Qe[1];
            return {
              value: Qe[0] ? Qe[1] : void 0,
              done: !0
            }
          }([Qe, Fe])
        }
      }
    }
    var Oe = Object.create ? function(ee, Me, Pe, Be) {
      void 0 === Be && (Be = Pe);
      var fe = Object.getOwnPropertyDescriptor(Me, Pe);
      fe && !("get" in fe ? !Me.__esModule : fe.writable || fe.configurable) || (fe = {
        enumerable: !0,
        get: function() {
          return Me[Pe]
        }
      }), Object.defineProperty(ee, Be, fe)
    } : function(ee, Me, Pe, Be) {
      void 0 === Be && (Be = Pe), ee[Be] = Me[Pe]
    };

    function Re(ee, Me) {
      for (var Pe in ee) "default" === Pe || Object.prototype.hasOwnProperty.call(Me, Pe) || Oe(Me, ee, Pe)
    }

    function ue(ee) {
      var Me = "function" === typeof Symbol && Symbol.iterator,
        Pe = Me && ee[Me],
        Be = 0;
      if (Pe) return Pe.call(ee);
      if (ee && "number" === typeof ee.length) return {
        next: function() {
          return ee && Be >= ee.length && (ee = void 0), {
            value: ee && ee[Be++],
            done: !ee
          }
        }
      };
      throw new TypeError(Me ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Ze(ee, Me) {
      var Pe = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!Pe) return ee;
      var Be, fe, Ee = Pe.call(ee),
        Ne = [];
      try {
        for (;
          (void 0 === Me || Me-- > 0) && !(Be = Ee.next()).done;) Ne.push(Be.value)
      } catch (Qe) {
        fe = {
          error: Qe
        }
      } finally {
        try {
          Be && !Be.done && (Pe = Ee.return) && Pe.call(Ee)
        } finally {
          if (fe) throw fe.error
        }
      }
      return Ne
    }

    function Se() {
      for (var ee = [], Me = 0; Me < arguments.length; Me++) ee = ee.concat(Ze(arguments[Me]));
      return ee
    }

    function re() {
      for (var ee = 0, Me = 0, Pe = arguments.length; Me < Pe; Me++) ee += arguments[Me].length;
      var Be = Array(ee),
        fe = 0;
      for (Me = 0; Me < Pe; Me++)
        for (var Ee = arguments[Me], Ne = 0, Qe = Ee.length; Ne < Qe; Ne++, fe++) Be[fe] = Ee[Ne];
      return Be
    }

    function Ie(ee, Me, Pe) {
      if (Pe || 2 === arguments.length)
        for (var Be, fe = 0, Ee = Me.length; fe < Ee; fe++) !Be && fe in Me || (Be || (Be = Array.prototype.slice.call(Me, 0, fe)), Be[fe] = Me[fe]);
      return ee.concat(Be || Array.prototype.slice.call(Me))
    }

    function De(ee) {
      return this instanceof De ? (this.v = ee, this) : new De(ee)
    }

    function be(ee, Me, Pe) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Be, fe = Pe.apply(ee, Me || []),
        Ee = [];
      return Be = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ne("next"), Ne("throw"), Ne("return", (function(ee) {
        return function(Me) {
          return Promise.resolve(Me).then(ee, ge)
        }
      })), Be[Symbol.asyncIterator] = function() {
        return this
      }, Be;

      function Ne(ee, Me) {
        fe[ee] && (Be[ee] = function(Me) {
          return new Promise((function(Pe, Be) {
            Ee.push([ee, Me, Pe, Be]) > 1 || Qe(ee, Me)
          }))
        }, Me && (Be[ee] = Me(Be[ee])))
      }

      function Qe(ee, Me) {
        try {
          (Pe = fe[ee](Me)).value instanceof De ? Promise.resolve(Pe.value.v).then(Fe, ge) : Ue(Ee[0][2], Pe)
        } catch (Be) {
          Ue(Ee[0][3], Be)
        }
        var Pe
      }

      function Fe(ee) {
        Qe("next", ee)
      }

      function ge(ee) {
        Qe("throw", ee)
      }

      function Ue(ee, Me) {
        ee(Me), Ee.shift(), Ee.length && Qe(Ee[0][0], Ee[0][1])
      }
    }

    function ve(ee) {
      var Me, Pe;
      return Me = {}, Be("next"), Be("throw", (function(ee) {
        throw ee
      })), Be("return"), Me[Symbol.iterator] = function() {
        return this
      }, Me;

      function Be(Be, fe) {
        Me[Be] = ee[Be] ? function(Me) {
          return (Pe = !Pe) ? {
            value: De(ee[Be](Me)),
            done: !1
          } : fe ? fe(Me) : Me
        } : fe
      }
    }

    function ne(ee) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Me, Pe = ee[Symbol.asyncIterator];
      return Pe ? Pe.call(ee) : (ee = ue(ee), Me = {}, Be("next"), Be("throw"), Be("return"), Me[Symbol.asyncIterator] = function() {
        return this
      }, Me);

      function Be(Pe) {
        Me[Pe] = ee[Pe] && function(Me) {
          return new Promise((function(Be, fe) {
            (function(ee, Me, Pe, Be) {
              Promise.resolve(Be).then((function(Me) {
                ee({
                  value: Me,
                  done: Pe
                })
              }), Me)
            })(Be, fe, (Me = ee[Pe](Me)).done, Me.value)
          }))
        }
      }
    }

    function Ae(ee, Me) {
      return Object.defineProperty ? Object.defineProperty(ee, "raw", {
        value: Me
      }) : ee.raw = Me, ee
    }
    var ae = Object.create ? function(ee, Me) {
        Object.defineProperty(ee, "default", {
          enumerable: !0,
          value: Me
        })
      } : function(ee, Me) {
        ee.default = Me
      },
      oe = function(ee) {
        return oe = Object.getOwnPropertyNames || function(ee) {
          var Me = [];
          for (var Pe in ee) Object.prototype.hasOwnProperty.call(ee, Pe) && (Me[Me.length] = Pe);
          return Me
        }, oe(ee)
      };

    function we(ee) {
      if (ee && ee.__esModule) return ee;
      var Me = {};
      if (null != ee)
        for (var Pe = oe(ee), Be = 0; Be < Pe.length; Be++) "default" !== Pe[Be] && Oe(Me, ee, Pe[Be]);
      return ae(Me, ee), Me
    }

    function Je(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function Xe(ee, Me, Pe, Be) {
      if ("a" === Pe && !Be) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Me ? ee !== Me || !Be : !Me.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Pe ? Be : "a" === Pe ? Be.call(ee) : Be ? Be.value : Me.get(ee)
    }

    function le(ee, Me, Pe, Be, fe) {
      if ("m" === Be) throw new TypeError("Private method is not writable");
      if ("a" === Be && !fe) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Me ? ee !== Me || !fe : !Me.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Be ? fe.call(ee, Pe) : fe ? fe.value = Pe : Me.set(ee, Pe), Pe
    }

    function Ge(ee, Me) {
      if (null === Me || "object" !== typeof Me && "function" !== typeof Me) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ee ? Me === ee : ee.has(Me)
    }

    function Ve(ee, Me, Pe) {
      if (null !== Me && void 0 !== Me) {
        if ("object" !== typeof Me && "function" !== typeof Me) throw new TypeError("Object expected.");
        var Be, fe;
        if (Pe) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Be = Me[Symbol.asyncDispose]
        }
        if (void 0 === Be) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Be = Me[Symbol.dispose], Pe && (fe = Be)
        }
        if ("function" !== typeof Be) throw new TypeError("Object not disposable.");
        fe && (Be = function() {
          try {
            fe.call(this)
          } catch (ee) {
            return Promise.reject(ee)
          }
        }), ee.stack.push({
          value: Me,
          dispose: Be,
          async: Pe
        })
      } else Pe && ee.stack.push({
        async: !0
      });
      return Me
    }
    var ye = "function" === typeof SuppressedError ? SuppressedError : function(ee, Me, Pe) {
      var Be = new Error(Pe);
      return Be.name = "SuppressedError", Be.error = ee, Be.suppressed = Me, Be
    };

    function Le(ee) {
      function Me(Me) {
        ee.error = ee.hasError ? new ye(Me, ee.error, "An error was suppressed during disposal.") : Me, ee.hasError = !0
      }
      var Pe, Be = 0;
      return function fe() {
        for (; Pe = ee.stack.pop();) try {
          if (!Pe.async && 1 === Be) return Be = 0, ee.stack.push(Pe), Promise.resolve().then(fe);
          if (Pe.dispose) {
            var Ee = Pe.dispose.call(Pe.value);
            if (Pe.async) return Be |= 2, Promise.resolve(Ee).then(fe, (function(ee) {
              return Me(ee), fe()
            }))
          } else Be |= 1
        } catch (Ne) {
          Me(Ne)
        }
        if (1 === Be) return ee.hasError ? Promise.reject(ee.error) : Promise.resolve();
        if (ee.hasError) throw ee.error
      }()
    }

    function Ce(ee, Me) {
      return "string" === typeof ee && /^\.\.?\//.test(ee) ? ee.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ee, Pe, Be, fe, Ee) {
        return Pe ? Me ? ".jsx" : ".js" : !Be || fe && Ee ? Be + fe + "." + Ee.toLowerCase() + "js" : ee
      })) : ee
    }
    const We = {
      __extends: fe,
      __assign: Ee,
      __rest: Ne,
      __decorate: Qe,
      __param: Fe,
      __esDecorate: ge,
      __runInitializers: Ue,
      __propKey: Ke,
      __setFunctionName: ke,
      __metadata: ie,
      __awaiter: de,
      __generator: me,
      __createBinding: Oe,
      __exportStar: Re,
      __values: ue,
      __read: Ze,
      __spread: Se,
      __spreadArrays: re,
      __spreadArray: Ie,
      __await: De,
      __asyncGenerator: be,
      __asyncDelegator: ve,
      __asyncValues: ne,
      __makeTemplateObject: Ae,
      __importStar: we,
      __importDefault: Je,
      __classPrivateFieldGet: Xe,
      __classPrivateFieldSet: le,
      __classPrivateFieldIn: Ge,
      __addDisposableResource: Ve,
      __disposeResources: Le,
      __rewriteRelativeImportExtension: Ce
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);