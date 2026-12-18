export const id = 258;
export const ids = [258];
export const modules = {
  13332: (ee, Pe) => {
    Pe.discordURLBuilder = function(ee) {
      var Pe;
      const Ne = (null === (Pe = null === window || void 0 === window ? void 0 : window.location) || void 0 === Pe ? void 0 : Pe.hostname) || "localhost",
        Me = ee.hostname.split("."),
        qe = !ee.hostname.includes("trycloudflare.com") && !ee.hostname.includes("discordsays.com") && Me.length > 2 ? `/${Me[0]}` : "";
      return ee.pathname.startsWith("/.proxy") ? `${ee.protocol}//${Ne}${qe}${ee.pathname}${ee.search}` : `${ee.protocol}//${Ne}/.proxy/colyseus${qe}${ee.pathname}${ee.search}`
    }
  },
  13318: (ee, Pe, Ne) => {
    var Me, qe, ye, Ye, te = Ne(13237),
      le = Ne(13324),
      se = Ne(13285);
    Me = new WeakMap, qe = new WeakMap, ye = new WeakMap, Ye = new WeakMap, Pe.Auth = class {
      constructor(ee) {
        this.http = ee, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Me.set(this, !1), qe.set(this, void 0), ye.set(this, void 0), Ye.set(this, se.createNanoEvents()), le.getItem(this.settings.key, (ee => this.token = ee))
      }
      set token(ee) {
        this.http.authToken = ee
      }
      get token() {
        return this.http.authToken
      }
      onChange(ee) {
        const Pe = te.__classPrivateFieldGet(this, Ye, "f").on("change", ee);
        return te.__classPrivateFieldGet(this, Me, "f") || te.__classPrivateFieldSet(this, qe, new Promise(((ee, Pe) => {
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
        })), "f"), te.__classPrivateFieldSet(this, Me, !0, "f"), Pe
      }
      getUserData() {
        return te.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ee, Pe, Ne) {
        return te.__awaiter(this, void 0, void 0, (function*() {
          const Me = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ee,
              password: Pe,
              options: Ne
            }
          })).data;
          return this.emitChange(Me), Me
        }))
      }
      signInWithEmailAndPassword(ee, Pe) {
        return te.__awaiter(this, void 0, void 0, (function*() {
          const Ne = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ee,
              password: Pe
            }
          })).data;
          return this.emitChange(Ne), Ne
        }))
      }
      signInAnonymously(ee) {
        return te.__awaiter(this, void 0, void 0, (function*() {
          const Pe = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ee
            }
          })).data;
          return this.emitChange(Pe), Pe
        }))
      }
      sendPasswordResetEmail(ee) {
        return te.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ee
            }
          })).data
        }))
      }
      signInWithProvider(ee) {
        return te.__awaiter(this, arguments, void 0, (function*(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Ne, Me) => {
            const qe = Pe.width || 480,
              Ye = Pe.height || 768,
              le = this.token ? `?token=${this.token}` : "",
              se = `Login with ${ee[0].toUpperCase()+ee.substring(1)}`,
              Qe = this.http.client.getHttpEndpoint(`${Pe.prefix||`${this.settings.path}/provider`}/${ee}${le}`),
              xe = screen.width / 2 - qe / 2,
              Re = screen.height / 2 - Ye / 2;
            te.__classPrivateFieldSet(this, ye, window.open(Qe, se, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + qe + ", height=" + Ye + ", top=" + Re + ", left=" + xe), "f");
            const Le = ee => {
                void 0 === ee.data.user && void 0 === ee.data.token || (clearInterval(me), te.__classPrivateFieldGet(this, ye, "f").close(), te.__classPrivateFieldSet(this, ye, void 0, "f"), window.removeEventListener("message", Le), void 0 !== ee.data.error ? Me(ee.data.error) : (Ne(ee.data), this.emitChange(ee.data)))
              },
              me = setInterval((() => {
                te.__classPrivateFieldGet(this, ye, "f") && !te.__classPrivateFieldGet(this, ye, "f").closed || (te.__classPrivateFieldSet(this, ye, void 0, "f"), Me("fN"), window.removeEventListener("message", Le))
              }), 200);
            window.addEventListener("message", Le)
          }))
        }))
      }
      signOut() {
        return te.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ee) {
        void 0 !== ee.token && (this.token = ee.token, null === ee.token ? le.removeItem(this.settings.key) : le.setItem(this.settings.key, ee.token)), te.__classPrivateFieldGet(this, Ye, "f").emit("change", ee)
      }
    }
  },
  13233: (ee, Pe, Ne) => {
    var Me, qe = Ne(13237),
      ye = Ne(13244),
      Ye = Ne(13248),
      te = Ne(13307),
      le = Ne(13318),
      se = Ne(13332);
    class Qe extends Error {
      constructor(ee, Pe) {
        super(ee), this.code = Pe, this.name = "MatchMakeError", Object.setPrototypeOf(this, Qe.prototype)
      }
    }
    const xe = "undefined" !== typeof window && "undefined" !== typeof(null === (Me = null === window || void 0 === window ? void 0 : window.location) || void 0 === Me ? void 0 : Me.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xe,
          Pe = arguments.length > 1 ? arguments[1] : void 0;
        var Ne, Me;
        if ("string" === typeof ee) {
          const Pe = ee.startsWith("/") ? new URL(ee, xe) : new URL(ee),
            Ne = "https:" === Pe.protocol || "wss:" === Pe.protocol,
            Me = Number(Pe.port || (Ne ? 443 : 80));
          this.settings = {
            hostname: Pe.hostname,
            pathname: Pe.pathname,
            port: Me,
            secure: Ne,
            searchParams: Pe.searchParams.toString() || void 0
          }
        } else void 0 === ee.port && (ee.port = ee.secure ? 443 : 80), void 0 === ee.pathname && (ee.pathname = ""), this.settings = ee;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new te.HTTP(this, (null === Pe || void 0 === Pe ? void 0 : Pe.headers) || {}), this.auth = new le.Auth(this.http), this.urlBuilder = null === Pe || void 0 === Pe ? void 0 : Pe.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Me = null === (Ne = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ne ? void 0 : Ne.hostname) || void 0 === Me ? void 0 : Me.includes("discordsays.com")) && (this.urlBuilder = se.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ee) {
        return qe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ee, Pe, Ne)
        }))
      }
      create(ee) {
        return qe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ee, Pe, Ne)
        }))
      }
      join(ee) {
        return qe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ee, Pe, Ne)
        }))
      }
      joinById(ee) {
        return qe.__awaiter(this, arguments, void 0, (function*(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ne = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ee, Pe, Ne)
        }))
      }
      reconnect(ee, Pe) {
        return qe.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ee && "string" === typeof Pe) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Ne, Me] = ee.split(":");
          if (!Ne || !Me) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Ne, {
            reconnectionToken: Me
          }, Pe)
        }))
      }
      consumeSeatReservation(ee, Pe, Ne) {
        return qe.__awaiter(this, void 0, void 0, (function*() {
          const Me = this.createRoom(ee.room.name, Pe);
          Me.roomId = ee.room.roomId, Me.sessionId = ee.sessionId;
          const Ye = {
            sessionId: Me.sessionId
          };
          ee.reconnectionToken && (Ye.reconnectionToken = ee.reconnectionToken);
          const te = Ne || Me;
          return Me.connect(this.buildEndpoint(ee.room, Ye, ee.protocol), ee.devMode && (() => qe.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Me.roomId}'...`);
            let Ne = 0;
            const ye = () => qe.__awaiter(this, void 0, void 0, (function*() {
              Ne++;
              try {
                yield this.consumeSeatReservation(ee, Pe, te), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Me.roomId}'`)
              } catch (qe) {
                Ne < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Ne} out of 8)`), setTimeout(ye, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(ye, 2e3)
          }))), te, ee, this.http.headers), new Promise(((ee, Pe) => {
            const Ne = (ee, Ne) => Pe(new ye.ServerError(ee, Ne));
            te.onError.once(Ne), te.onJoin.once((() => {
              te.onError.remove(Ne), setTimeout((() => {
                try {
                  const ee = [103, 189, 252, 100, 248, 32, 100, 181, 109, 68, 98, 0, 87, 193, 17, 152, 233, 108, 204, 204];
                  ee && te.kS(128, new Uint8Array(ee))
                } catch {}
              }), 3e3), ee(te)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ee, Pe) {
        return qe.__awaiter(this, arguments, void 0, (function*(ee, Pe) {
          let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Me = arguments.length > 3 ? arguments[3] : void 0,
            qe = arguments.length > 4 ? arguments[4] : void 0;
          const ye = (yield this.http.post(`matchmake/${ee}/${Pe}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Ne)
          })).data;
          if (ye.error) throw new Qe(ye.error, ye.code);
          return "reconnect" === ee && (ye.reconnectionToken = Ne.reconnectionToken), yield this.consumeSeatReservation(ye, Me, qe)
        }))
      }
      createRoom(ee, Pe) {
        return new Ye.kL(ee, Pe)
      }
      buildEndpoint(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Me = this.settings.searchParams || "";
        this.http.authToken && (Pe._authToken = this.http.authToken);
        for (const Ye in Pe) Pe.hasOwnProperty(Ye) && (Me += (Me ? "&" : "") + `${Ye}=${Pe[Ye]}`);
        "h3" === Ne && (Ne = "http");
        let qe = this.settings.secure ? `${Ne}s://` : `${Ne}://`;
        ee.publicAddress ? qe += `${ee.publicAddress}` : qe += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const ye = `${qe}/${ee.processId}/${ee.roomId}?${Me}`;
        return this.urlBuilder ? this.urlBuilder(new URL(ye)) : ye
      }
      getHttpEndpoint() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Pe = ee.startsWith("/") ? ee : `/${ee}`;
        let Ne = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Pe}`;
        return this.settings.searchParams && (Ne += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Ne)) : Ne
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Re.VERSION = "0.16.22", Pe.Client = Re, Pe.MatchMakeError = Qe
  },
  13254: (ee, Pe, Ne) => {
    var Me = Ne(13256),
      qe = Ne(13268);
    Pe.Connection = class {
      constructor(ee) {
        if (this.events = {}, "h3" === ee) this.transport = new Me.H3TransportTransport(this.events);
        else this.transport = new qe.WebSocketTransport(this.events)
      }
      connect(ee, Pe) {
        this.transport.connect.call(this.transport, ee, Pe)
      }
      send(ee) {
        this.transport.send(ee)
      }
      sendUnreliable(ee) {
        this.transport.sendUnreliable(ee)
      }
      close(ee, Pe) {
        this.transport.close(ee, Pe)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13307: (ee, Pe, Ne) => {
    var Me = Ne(13244);

    function qe(ee) {
      var Pe = Object.create(null);
      return ee && Object.keys(ee).forEach((function(Ne) {
        if ("default" !== Ne) {
          var Me = Object.getOwnPropertyDescriptor(ee, Ne);
          Object.defineProperty(Pe, Ne, Me.get ? Me : {
            enumerable: !0,
            get: function() {
              return ee[Ne]
            }
          })
        }
      })), Pe.default = ee, Object.freeze(Pe)
    }
    var ye = qe(Ne(13316));
    Pe.HTTP = class {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ee, this.headers = Pe
      }
      get(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ee, Pe)
      }
      post(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ee, Pe)
      }
      del(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ee, Pe)
      }
      put(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ee, Pe)
      }
      request(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return ye[ee](this.client.getHttpEndpoint(Pe), this.getOptions(Ne)).catch((ee => {
          var Pe;
          if (ee.aborted) throw new Me.AbortError("Request aborted");
          const Ne = ee.statusCode,
            qe = (null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.error) || ee.statusMessage || ee.message;
          if (!Ne && !qe) throw ee;
          throw new Me.ServerError(Ne, qe)
        }))
      }
      getOptions(ee) {
        return ee.headers = Object.assign({}, this.headers, ee.headers), this.authToken && (ee.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ee.withCredentials = !0), ee
      }
    }
  },
  13277: (ee, Pe) => {
    var Ne, Me;
    Pe.Protocol = void 0, (Ne = Pe.Protocol || (Pe.Protocol = {}))[Ne.HANDSHAKE = 9] = "HANDSHAKE", Ne[Ne.JOIN_ROOM = 10] = "JOIN_ROOM", Ne[Ne.ERROR = 11] = "ERROR", Ne[Ne.LEAVE_ROOM = 12] = "LEAVE_ROOM", Ne[Ne.ROOM_DATA = 13] = "ROOM_DATA", Ne[Ne.ROOM_STATE = 14] = "ROOM_STATE", Ne[Ne.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Ne[Ne.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Ne[Ne.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Pe.ErrorCode = void 0, (Me = Pe.ErrorCode || (Pe.ErrorCode = {}))[Me.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Me[Me.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Me[Me.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Me[Me.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Me[Me.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Me[Me.AUTH_FAILED = 4215] = "AUTH_FAILED", Me[Me.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13248: (ee, Pe, Ne) => {
    var Me = Ne(13254),
      qe = Ne(13277),
      ye = Ne(13280),
      Ye = Ne(13285),
      te = Ne(13291),
      le = Ne(13259),
      se = Ne(13298),
      Qe = Ne(13244),
      xe = Ne(13300);
    class Re {
      constructor(ee, Pe) {
        this.onStateChange = te.createSignal(), this.onError = te.createSignal(), this.YF = te.createSignal(), this.onJoin = te.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Ye.createNanoEvents(), this.roomId = null, this.name = ee, this.packr = new xe.Packr, this.packr.encode(void 0), Pe && (this.UH = new(ye.getSerializer("schema")), this.rootSchema = Pe, this.UH.state = new Pe), this.onError(((ee, Pe) => {
          var Ne;
          return null === (Ne = console.warn) || void 0 === Ne ? void 0 : Ne.call(console, `colyseus.js - onError => (${ee}) ${Pe}`)
        })), this.YF((() => this.SR()))
      }
      connect(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          qe = arguments.length > 3 ? arguments[3] : void 0,
          ye = arguments.length > 4 ? arguments[4] : void 0;
        const Ye = new Me.Connection(qe.protocol);
        if (Ne.connection = Ye, Ye.events.onmessage = Re.prototype.onMessageCallback.bind(Ne), Ye.events.onclose = function(ee) {
            var Me;
            if (!Ne.hasJoined) return null === (Me = console.warn) || void 0 === Me || Me.call(console, `Room connection was closed unexpectedly (${ee.code}): ${ee.reason}`), void Ne.onError.invoke(ee.code, ee.reason);
            ee.code === Qe.CloseCode.DEVMODE_RESTART && Pe ? Pe() : (Ne.YF.invoke(ee.code, ee.reason), Ne.destroy())
          }, Ye.events.onerror = function(ee) {
            var Pe;
            null === (Pe = console.warn) || void 0 === Pe || Pe.call(console, `Room, onError (${ee.code}): ${ee.reason}`), Ne.onError.invoke(ee.code, ee.reason)
          }, "h3" === qe.protocol) {
          const Pe = new URL(ee);
          Ye.connect(Pe.origin, qe)
        } else Ye.connect(ee, ye)
      }
      leave() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Pe => {
          this.YF((ee => Pe(ee))), this.connection ? ee ? (this.packr.buffer[0] = qe.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.YF.invoke(Qe.CloseCode.CONSENTED)
        }))
      }
      VR(ee, Pe) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ee), Pe)
      }
      send(ee, Pe) {
        const Ne = {
          offset: 1
        };
        this.packr.buffer[0] = qe.Protocol.ROOM_DATA, "string" === typeof ee ? le.encode.string(this.packr.buffer, ee, Ne) : le.encode.number(this.packr.buffer, ee, Ne), this.packr.position = 0;
        const Me = void 0 !== Pe ? this.packr.pack(Pe, 2048 + Ne.offset) : this.packr.buffer.subarray(0, Ne.offset);
        this.connection.send(Me)
      }
      sendUnreliable(ee, Pe) {
        const Ne = {
          offset: 1
        };
        this.packr.buffer[0] = qe.Protocol.ROOM_DATA, "string" === typeof ee ? le.encode.string(this.packr.buffer, ee, Ne) : le.encode.number(this.packr.buffer, ee, Ne), this.packr.position = 0;
        const Me = void 0 !== Pe ? this.packr.pack(Pe, 2048 + Ne.offset) : this.packr.buffer.subarray(0, Ne.offset);
        this.connection.sendUnreliable(Me)
      }
      kS(ee, Pe) {
        const Ne = {
          offset: 1
        };
        if (this.packr.buffer[0] = qe.Protocol.ROOM_DATA_BYTES, "string" === typeof ee ? le.encode.string(this.packr.buffer, ee, Ne) : le.encode.number(this.packr.buffer, ee, Ne), Pe.byteLength + Ne.offset > this.packr.buffer.byteLength) {
          const ee = new Uint8Array(Ne.offset + Pe.byteLength);
          ee.set(this.packr.buffer), this.packr.useBuffer(ee)
        }
        this.packr.buffer.set(Pe, Ne.offset), this.connection.send(this.packr.buffer.subarray(0, Ne.offset + Pe.byteLength))
      }
      get state() {
        return this.UH.getState()
      }
      SR() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.YF.clear(), this.onMessageHandlers.events = {}, this.UH instanceof se.Dp && (this.UH.ox.root.callbacks = {})
      }
      onMessageCallback(ee) {
        const Pe = new Uint8Array(ee.data),
          Ne = {
            offset: 1
          },
          Me = Pe[0];
        if (Me === qe.Protocol.JOIN_ROOM) {
          const ee = le.decode.utf8Read(Pe, Ne, Pe[Ne.offset++]);
          if (this.serializerId = le.decode.utf8Read(Pe, Ne, Pe[Ne.offset++]), !this.UH) {
            const ee = ye.getSerializer(this.serializerId);
            this.UH = new ee
          }
          Pe.byteLength > Ne.offset && this.UH.handshake && this.UH.handshake(Pe, Ne), this.reconnectionToken = `${this.roomId}:${ee}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = qe.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Me === qe.Protocol.ERROR) {
          const ee = le.decode.number(Pe, Ne),
            Me = le.decode.string(Pe, Ne);
          this.onError.invoke(ee, Me)
        } else if (Me === qe.Protocol.LEAVE_ROOM) this.leave();
        else if (Me === qe.Protocol.ROOM_STATE) this.UH.setState(Pe, Ne), this.onStateChange.invoke(this.UH.getState());
        else if (Me === qe.Protocol.ROOM_STATE_PATCH) this.UH.patch(Pe, Ne), this.onStateChange.invoke(this.UH.getState());
        else if (Me === qe.Protocol.ROOM_DATA) {
          const ee = le.decode.stringCheck(Pe, Ne) ? le.decode.string(Pe, Ne) : le.decode.number(Pe, Ne),
            Me = Pe.byteLength > Ne.offset ? xe.unpack(Pe, {
              start: Ne.offset
            }) : void 0;
          this.dispatchMessage(ee, Me)
        } else if (Me === qe.Protocol.ROOM_DATA_BYTES) {
          const ee = le.decode.stringCheck(Pe, Ne) ? le.decode.string(Pe, Ne) : le.decode.number(Pe, Ne);
          this.dispatchMessage(ee, Pe.subarray(Ne.offset))
        }
      }
      dispatchMessage(ee, Pe) {
        var Ne;
        const Me = this.getMessageHandlerKey(ee);
        this.onMessageHandlers.events[Me] ? this.onMessageHandlers.emit(Me, Pe) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ee, Pe) : null === (Ne = console.warn) || void 0 === Ne || Ne.call(console, `colyseus.js: onMessage() not registered for type '${ee}'.`)
      }
      destroy() {
        this.UH && this.UH.teardown()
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
    Pe.kL = Re
  },
  13324: (ee, Pe, Ne) => {
    var Me = Ne(13237);
    let qe;

    function ye() {
      if (!qe) try {
        qe = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ee) {}
      return qe || "undefined" === typeof globalThis.indexedDB || (qe = new Ye), qe || (qe = {
        cache: {},
        setItem: function(ee, Pe) {
          this.cache[ee] = Pe
        },
        getItem: function(ee) {
          this.cache[ee]
        },
        removeItem: function(ee) {
          delete this.cache[ee]
        }
      }), qe
    }
    class Ye {
      constructor() {
        this.dbPromise = new Promise((ee => {
          const Pe = indexedDB.open("_colyseus_storage", 1);
          Pe.onupgradeneeded = () => Pe.result.createObjectStore("store"), Pe.onsuccess = () => ee(Pe.result)
        }))
      }
      tx(ee, Pe) {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          const Ne = (yield this.dbPromise).transaction("store", ee).objectStore("store");
          return Pe(Ne)
        }))
      }
      setItem(ee, Pe) {
        return this.tx("readwrite", (Ne => Ne.put(Pe, ee))).then()
      }
      getItem(ee) {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          const Pe = yield this.tx("readonly", (Pe => Pe.get(ee)));
          return new Promise((ee => {
            Pe.onsuccess = () => ee(Pe.result)
          }))
        }))
      }
      removeItem(ee) {
        return this.tx("readwrite", (Pe => Pe.delete(ee))).then()
      }
    }
    Pe.getItem = function(ee, Pe) {
      const Ne = ye().getItem(ee);
      "undefined" !== typeof Promise && Ne instanceof Promise ? Ne.then((ee => Pe(ee))) : Pe(Ne)
    }, Pe.removeItem = function(ee) {
      ye().removeItem(ee)
    }, Pe.setItem = function(ee, Pe) {
      ye().setItem(ee, Pe)
    }
  },
  13285: (ee, Pe) => {
    Pe.createNanoEvents = () => ({
      emit(ee) {
        let Pe = this.events[ee] || [];
        for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
        for (let ye = 0, Ye = Pe.length; ye < Ye; ye++) Pe[ye](...Me)
      },
      events: {},
      on(ee, Pe) {
        var Ne;
        return (null === (Ne = this.events[ee]) || void 0 === Ne ? void 0 : Ne.push(Pe)) || (this.events[ee] = [Pe]), () => {
          var Ne;
          this.events[ee] = null === (Ne = this.events[ee]) || void 0 === Ne ? void 0 : Ne.filter((ee => Pe !== ee))
        }
      }
    })
  },
  13291: (ee, Pe) => {
    class Ne {
      constructor() {
        this.handlers = []
      }
      register(ee) {
        return this.handlers.push(ee), this
      }
      invoke() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        this.handlers.forEach((ee => ee.apply(this, Pe)))
      }
      invokeAsync() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return Promise.all(this.handlers.map((ee => ee.apply(this, Pe))))
      }
      remove(ee) {
        const Pe = this.handlers.indexOf(ee);
        this.handlers[Pe] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Pe.EventEmitter = Ne, Pe.createSignal = function() {
      const ee = new Ne;

      function Pe(Pe) {
        return ee.register(Pe, null === this)
      }
      return Pe.once = Pe => {
        const Ne = function() {
          for (var Me = arguments.length, qe = new Array(Me), ye = 0; ye < Me; ye++) qe[ye] = arguments[ye];
          Pe.apply(this, qe), ee.remove(Ne)
        };
        ee.register(Ne)
      }, Pe.remove = Pe => ee.remove(Pe), Pe.invoke = function() {
        return ee.invoke(...arguments)
      }, Pe.invokeAsync = function() {
        return ee.invokeAsync(...arguments)
      }, Pe.clear = () => ee.clear(), Pe
    }
  },
  13244: (ee, Pe) => {
    var Ne;
    Pe.CloseCode = void 0, (Ne = Pe.CloseCode || (Pe.CloseCode = {}))[Ne.CONSENTED = 4e3] = "CONSENTED", Ne[Ne.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Me extends Error {
      constructor(ee, Pe) {
        super(Pe), this.name = "ServerError", this.code = ee
      }
    }
    class qe extends Error {
      constructor(ee) {
        super(ee), this.name = "AbortError"
      }
    }
    Pe.AbortError = qe, Pe.ServerError = Me
  },
  13222: (ee, Pe, Ne) => {
    Ne(13228);
    var Me = Ne(13233),
      qe = Ne(13277),
      ye = Ne(13248),
      Ye = Ne(13318),
      te = Ne(13244),
      le = Ne(13298),
      se = Ne(13338),
      Qe = Ne(13280);
    Qe.registerSerializer("schema", le.Dp), Qe.registerSerializer("none", se.NoneSerializer), Pe.Client = Me.Client, Pe.MatchMakeError = Me.MatchMakeError, Object.defineProperty(Pe, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return qe.ErrorCode
      }
    }), Object.defineProperty(Pe, "Protocol", {
      enumerable: !0,
      get: function() {
        return qe.Protocol
      }
    }), Pe.kL = ye.kL, Pe.Auth = Ye.Auth, Pe.ServerError = te.ServerError, Pe.Dp = le.Dp, Pe.getStateCallbacks = le.getStateCallbacks, Pe.registerSerializer = Qe.registerSerializer
  },
  13228: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ee => null !== ee && "object" === typeof ee && ee.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13338: (ee, Pe) => {
    Pe.NoneSerializer = class {
      setState(ee) {}
      getState() {
        return null
      }
      patch(ee) {}
      teardown() {}
      handshake(ee) {}
    }
  },
  13298: (ee, Pe, Ne) => {
    var Me = Ne(13259);
    Pe.Dp = class {
      setState(ee, Pe) {
        this.ox.decode(ee, Pe)
      }
      getState() {
        return this.state
      }
      patch(ee, Pe) {
        return this.ox.decode(ee, Pe)
      }
      teardown() {
        this.ox.root.clearRefs()
      }
      handshake(ee, Pe) {
        this.state ? (Me.Reflection.decode(ee, Pe), this.ox = new Me.Decoder(this.state)) : (this.ox = Me.Reflection.decode(ee, Pe), this.state = this.ox.state)
      }
    }, Pe.getStateCallbacks = function(ee) {
      try {
        return Me.getDecoderStateCallbacks(ee.UH.ox)
      } catch (Pe) {
        return
      }
    }
  },
  13280: (ee, Pe) => {
    const Ne = {};
    Pe.getSerializer = function(ee) {
      const Pe = Ne[ee];
      if (!Pe) throw new Error("missing serializer: " + ee);
      return Pe
    }, Pe.registerSerializer = function(ee, Pe) {
      Ne[ee] = Pe
    }
  },
  13256: (ee, Pe, Ne) => {
    var Me = Ne(13237),
      qe = Ne(13259);
    Pe.H3TransportTransport = class {
      constructor(ee) {
        this.events = ee, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ne = Pe.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Pe.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ee, Ne), this.wt.ready.then((ee => {
          console.log("WebTransport ready!", ee), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ee => {
            this.reader = ee.value.readable.getReader(), this.writer = ee.value.writable.getWriter(), this.sendSeatReservation(Pe.room.roomId, Pe.sessionId, Pe.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const Pe = qe.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          Ne = new Uint8Array(Pe + ee.length);
        Ne.set(this.lengthPrefixBuffer.subarray(0, Pe), 0), Ne.set(ee, Pe), this.writer.write(Ne)
      }
      sendUnreliable(ee) {
        const Pe = qe.encode.number(this.lengthPrefixBuffer, ee.length, {
            offset: 0
          }),
          Ne = new Uint8Array(Pe + ee.length);
        Ne.set(this.lengthPrefixBuffer.subarray(0, Pe), 0), Ne.set(ee, Pe), this.unreliableWriter.write(Ne)
      }
      close(ee, Pe) {
        try {
          this.wt.close({
            closeCode: ee,
            reason: Pe
          })
        } catch (Ne) {
          console.error(Ne)
        }
      }
      readIncomingData() {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.reader.read();
              const Pe = ee.value,
                Ne = {
                  offset: 0
                };
              do {
                const ee = qe.decode.number(Pe, Ne);
                this.events.onmessage({
                  data: Pe.subarray(Ne.offset, Ne.offset + ee)
                }), Ne.offset += ee
              } while (Ne.offset < Pe.length)
            } catch (Pe) {
              -1 === Pe.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Pe);
              break
            }
            if (ee.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Me.__awaiter(this, void 0, void 0, (function*() {
          let ee;
          for (; this.isOpen;) {
            try {
              ee = yield this.unreliableReader.read();
              const Pe = ee.value,
                Ne = {
                  offset: 0
                };
              do {
                const ee = qe.decode.number(Pe, Ne);
                this.events.onmessage({
                  data: Pe.subarray(Ne.offset, Ne.offset + ee)
                }), Ne.offset += ee
              } while (Ne.offset < Pe.length)
            } catch (Pe) {
              -1 === Pe.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Pe);
              break
            }
            if (ee.done) break
          }
        }))
      }
      sendSeatReservation(ee, Pe, Ne) {
        const Me = {
            offset: 0
          },
          ye = [];
        qe.encode.string(ye, ee, Me), qe.encode.string(ye, Pe, Me), Ne && qe.encode.string(ye, Ne, Me), this.writer.write(new Uint8Array(ye).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13268: (ee, Pe, Ne) => {
    var Me = Ne(13275);
    const qe = globalThis.WebSocket || Me;
    Pe.WebSocketTransport = class {
      constructor(ee) {
        this.events = ee
      }
      send(ee) {
        this.ws.send(ee)
      }
      sendUnreliable(ee) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ee, Pe) {
        try {
          this.ws = new qe(ee, {
            headers: Pe,
            protocols: this.protocols
          })
        } catch (Ne) {
          this.ws = new qe(ee, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ee, Pe) {
        this.ws.close(ee, Pe)
      }
      get isOpen() {
        return this.ws.readyState === qe.OPEN
      }
    }
  },
  13275: ee => {
    ee.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13316: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      Pe.headers = ee.headers || {}, Pe.statusMessage = ee.statusText, Pe.statusCode = ee.status, Pe.data = ee.response
    }

    function qe(ee, Pe, Ne) {
      return new Promise((function(qe, ye) {
        Ne = Ne || {};
        var Ye, te, le, se = new XMLHttpRequest,
          Qe = Ne.body,
          xe = Ne.headers || {};
        for (Ye in Ne.timeout && (se.timeout = Ne.timeout), se.ontimeout = se.onerror = function(ee) {
            ee.timeout = "timeout" == ee.type, ye(ee)
          }, se.onabort = function(ee) {
            ee.aborted = !0, ye(ee)
          }, se.open(ee, Pe.href || Pe), se.onload = function() {
            for (le = se.getAllResponseHeaders().trim().split(/[\r\n]+/), Me(se, se); te = le.shift();) te = te.split(": "), se.headers[te.shift().toLowerCase()] = te.join(": ");
            if ((te = se.headers["content-type"]) && ~te.indexOf("application/json")) try {
              se.data = JSON.parse(se.data, Ne.reviver)
            } catch (ee) {
              return Me(se, ee), ye(ee)
            }(se.status >= 400 ? ye : qe)(se)
          }, typeof FormData < "u" && Qe instanceof FormData || Qe && "object" == typeof Qe && (xe["content-type"] = "application/json", Qe = JSON.stringify(Qe)), se.withCredentials = !!Ne.withCredentials, xe) se.setRequestHeader(Ye, xe[Ye]);
        se.send(Qe), Ne.signal && Ne.signal.addEventListener("abort", (function() {
          se.abort()
        }))
      }))
    }
    Ne.r(Pe), Ne.d(Pe, {
      del: () => le,
      get: () => ye,
      patch: () => te,
      post: () => Ye,
      put: () => se,
      send: () => qe
    });
    var ye = qe.bind(qe, "GET"),
      Ye = qe.bind(qe, "POST"),
      te = qe.bind(qe, "PATCH"),
      le = qe.bind(qe, "DELETE"),
      se = qe.bind(qe, "PUT")
  },
  13300: (ee, Pe, Ne) => {
    var Me, qe, ye;
    Ne.r(Pe), Ne.d(Pe, {
      ALWAYS: () => fP,
      C1: () => Fe,
      DECIMAL_FIT: () => iP,
      DECIMAL_ROUND: () => IP,
      Decoder: () => lP,
      Encoder: () => BP,
      FLOAT32_OPTIONS: () => LP,
      NEVER: () => CP,
      Packr: () => AP,
      RESERVE_START_SPACE: () => aP,
      RESET_BUFFER_MODE: () => cP,
      REUSE_BUFFER_MODE: () => OP,
      Unpackr: () => We,
      addExtension: () => TP,
      clearSource: () => YP,
      decode: () => RP,
      decodeIter: () => bP,
      encode: () => rP,
      encodeIter: () => eN,
      isNativeAccelerationEnabled: () => oe,
      mapsAsObjects: () => NN,
      pack: () => GP,
      roundFloat32: () => dP,
      unpack: () => QP,
      unpackMultiple: () => xP,
      useRecords: () => PN
    });
    try {
      Me = new TextDecoder
    } catch (MN) {}
    var Ye = 0;
    const te = [];
    var le, se, Qe, xe, Re, Le = te,
      me = 0,
      he = {},
      ue = 0,
      He = 0,
      Xe = [],
      de = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Ve {}
    const Fe = new Ve;
    Fe.name = "MessagePack 0xC1";
    var Se, Ze, je, Ke = !1,
      ze = 2;
    try {
      new Function("")
    } catch (MN) {
      ze = 1 / 0
    }
    class We {
      constructor(ee) {
        ee && (!1 === ee.useRecords && void 0 === ee.mapsAsObjects && (ee.mapsAsObjects = !0), ee.sequential && !1 !== ee.trusted && (ee.trusted = !0, ee.structures || 0 == ee.useRecords || (ee.structures = [], ee.maxSharedStructures || (ee.maxSharedStructures = 0))), ee.structures ? ee.structures.sharedLength = ee.structures.length : ee.getStructures && ((ee.structures = []).uninitialized = !0, ee.structures.sharedLength = 0), ee.int64AsNumber && (ee.int64AsType = "number")), Object.assign(this, ee)
      }
      unpack(ee, Pe) {
        if (qe) return yP((() => (YP(), this ? this.unpack(ee, Pe) : We.prototype.unpack.call(de, ee, Pe))));
        ee.buffer || ee.constructor !== ArrayBuffer || (ee = "undefined" !== typeof Buffer ? Buffer.from(ee) : new Uint8Array(ee)), "object" === typeof Pe ? (ye = Pe.end || ee.length, Ye = Pe.start || 0) : (Ye = 0, ye = Pe > -1 ? Pe : ee.length), me = 0, He = 0, se = null, Le = te, Qe = null, qe = ee;
        try {
          Re = ee.dataView || (ee.dataView = new DataView(ee.buffer, ee.byteOffset, ee.byteLength))
        } catch (MN) {
          if (qe = null, ee instanceof Uint8Array) throw MN;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ee && "object" == typeof ee ? ee.constructor.name : typeof ee))
        }
        if (this instanceof We) {
          if (he = this, this.structures) return le = this.structures, ke(Pe);
          (!le || le.length > 0) && (le = [])
        } else he = de, (!le || le.length > 0) && (le = []);
        return ke(Pe)
      }
      unpackMultiple(ee, Pe) {
        let Ne, Me = 0;
        try {
          Ke = !0;
          let qe = ee.length,
            ye = this ? this.unpack(ee, qe) : sP.unpack(ee, qe);
          if (!Pe) {
            for (Ne = [ye]; Ye < qe;) Me = Ye, Ne.push(ke());
            return Ne
          }
          if (!1 === Pe(ye, Me, Ye)) return;
          for (; Ye < qe;)
            if (Me = Ye, !1 === Pe(ke(), Me, Ye)) return
        } catch (MN) {
          throw MN.lastPosition = Me, MN.values = Ne, MN
        } finally {
          Ke = !1, YP()
        }
      }
      _mergeStructures(ee, Pe) {
        Ze && (ee = Ze.call(this, ee)), ee = ee || [], Object.isFrozen(ee) && (ee = ee.map((ee => ee.slice(0))));
        for (let Ne = 0, Me = ee.length; Ne < Me; Ne++) {
          let Pe = ee[Ne];
          Pe && (Pe.isShared = !0, Ne >= 32 && (Pe.highByte = Ne - 32 >> 5))
        }
        ee.sharedLength = ee.length;
        for (let Ne in Pe || [])
          if (Ne >= 0) {
            let Me = ee[Ne],
              qe = Pe[Ne];
            qe && (Me && ((ee.restoreStructures || (ee.restoreStructures = []))[Ne] = Me), ee[Ne] = qe)
          } return this.structures = ee
      }
      decode(ee, Pe) {
        return this.unpack(ee, Pe)
      }
    }

    function ke(ee) {
      try {
        if (!he.trusted && !Ke) {
          let ee = le.sharedLength || 0;
          ee < le.length && (le.length = ee)
        }
        let Pe;
        if (he.randomAccessStructure && qe[Ye] < 64 && qe[Ye] >= 32 && Se ? (Pe = Se(qe, Ye, ye, he), qe = null, ee && ee.lazy || !Pe || (Pe = Pe.toJSON()), Ye = ye) : Pe = Je(), Qe && (Ye = Qe.postBundlePosition, Qe = null), Ke && (le.restoreStructures = null), Ye == ye) le && le.restoreStructures && De(), le = null, qe = null, xe && (xe = null);
        else {
          if (Ye > ye) throw new Error("Unexpected end of MessagePack data");
          if (!Ke) {
            let ee;
            try {
              ee = JSON.stringify(Pe, ((ee, Pe) => "bigint" === typeof Pe ? `${Pe}n` : Pe)).slice(0, 100)
            } catch (MN) {
              ee = "(JSON view not available " + MN + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ee)
          }
        }
        return Pe
      } catch (MN) {
        throw le && le.restoreStructures && De(), YP(), (MN instanceof RangeError || MN.message.startsWith("Unexpected end of buffer") || Ye > ye) && (MN.incomplete = !0), MN
      }
    }

    function De() {
      for (let ee in le.restoreStructures) le[ee] = le.restoreStructures[ee];
      le.restoreStructures = null
    }

    function Je() {
      let ee = qe[Ye++];
      if (ee < 160) {
        if (ee < 128) {
          if (ee < 64) return ee;
          {
            let Pe = le[63 & ee] || he.getStructures && ne()[63 & ee];
            return Pe ? (Pe.read || (Pe.read = pe(Pe, 63 & ee)), Pe.read()) : ee
          }
        }
        if (ee < 144) {
          if (ee -= 128, he.mapsAsObjects) {
            let Pe = {};
            for (let Ne = 0; Ne < ee; Ne++) {
              let ee = ae();
              "__proto__" === ee && (ee = "__proto_"), Pe[ee] = Je()
            }
            return Pe
          } {
            let Pe = new Map;
            for (let Ne = 0; Ne < ee; Ne++) Pe.set(Je(), Je());
            return Pe
          }
        } {
          ee -= 144;
          let Pe = new Array(ee);
          for (let Ne = 0; Ne < ee; Ne++) Pe[Ne] = Je();
          return he.freezeData ? Object.freeze(Pe) : Pe
        }
      }
      if (ee < 192) {
        let Pe = ee - 160;
        if (He >= Ye) return se.slice(Ye - ue, (Ye += Pe) - ue);
        if (0 == He && ye < 140) {
          let ee = Pe < 16 ? fe(Pe) : Ce(Pe);
          if (null != ee) return ee
        }
        return Ue(Pe)
      } {
        let Pe;
        switch (ee) {
          case 192:
            return null;
          case 193:
            return Qe ? (Pe = Je(), Pe > 0 ? Qe[1].slice(Qe.position1, Qe.position1 += Pe) : Qe[0].slice(Qe.position0, Qe.position0 -= Pe)) : Fe;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Pe = qe[Ye++], void 0 === Pe) throw new Error("Unexpected end of buffer");
            return ie(Pe);
          case 197:
            return Pe = Re.getUint16(Ye), Ye += 2, ie(Pe);
          case 198:
            return Pe = Re.getUint32(Ye), Ye += 4, ie(Pe);
          case 199:
            return Oe(qe[Ye++]);
          case 200:
            return Pe = Re.getUint16(Ye), Ye += 2, Oe(Pe);
          case 201:
            return Pe = Re.getUint32(Ye), Ye += 4, Oe(Pe);
          case 202:
            if (Pe = Re.getFloat32(Ye), he.useFloat32 > 2) {
              let ee = tP[(127 & qe[Ye]) << 1 | qe[Ye + 1] >> 7];
              return Ye += 4, (ee * Pe + (Pe > 0 ? .5 : -.5) | 0) / ee
            }
            return Ye += 4, Pe;
          case 203:
            return Pe = Re.getFloat64(Ye), Ye += 8, Pe;
          case 204:
            return qe[Ye++];
          case 205:
            return Pe = Re.getUint16(Ye), Ye += 2, Pe;
          case 206:
            return Pe = Re.getUint32(Ye), Ye += 4, Pe;
          case 207:
            return "number" === he.int64AsType ? (Pe = 4294967296 * Re.getUint32(Ye), Pe += Re.getUint32(Ye + 4)) : "string" === he.int64AsType ? Pe = Re.getBigUint64(Ye).toString() : "auto" === he.int64AsType ? (Pe = Re.getBigUint64(Ye), Pe <= BigInt(2) << BigInt(52) && (Pe = Number(Pe))) : Pe = Re.getBigUint64(Ye), Ye += 8, Pe;
          case 208:
            return Re.getInt8(Ye++);
          case 209:
            return Pe = Re.getInt16(Ye), Ye += 2, Pe;
          case 210:
            return Pe = Re.getInt32(Ye), Ye += 4, Pe;
          case 211:
            return "number" === he.int64AsType ? (Pe = 4294967296 * Re.getInt32(Ye), Pe += Re.getUint32(Ye + 4)) : "string" === he.int64AsType ? Pe = Re.getBigInt64(Ye).toString() : "auto" === he.int64AsType ? (Pe = Re.getBigInt64(Ye), Pe >= BigInt(-2) << BigInt(52) && Pe <= BigInt(2) << BigInt(52) && (Pe = Number(Pe))) : Pe = Re.getBigInt64(Ye), Ye += 8, Pe;
          case 212:
            if (Pe = qe[Ye++], 114 == Pe) return eP(63 & qe[Ye++]);
            {
              let ee = Xe[Pe];
              if (ee) return ee.read ? (Ye++, ee.read(Je())) : ee.noBuffer ? (Ye++, ee()) : ee(qe.subarray(Ye, ++Ye));
              throw new Error("Unknown extension " + Pe)
            }
          case 213:
            return Pe = qe[Ye], 114 == Pe ? (Ye++, eP(63 & qe[Ye++], qe[Ye++])) : Oe(2);
          case 214:
            return Oe(4);
          case 215:
            return Oe(8);
          case 216:
            return Oe(16);
          case 217:
            return Pe = qe[Ye++], He >= Ye ? se.slice(Ye - ue, (Ye += Pe) - ue) : we(Pe);
          case 218:
            return Pe = Re.getUint16(Ye), He >= (Ye += 2) ? se.slice(Ye - ue, (Ye += Pe) - ue) : Ee(Pe);
          case 219:
            return Pe = Re.getUint32(Ye), He >= (Ye += 4) ? se.slice(Ye - ue, (Ye += Pe) - ue) : Te(Pe);
          case 220:
            return Pe = Re.getUint16(Ye), Ye += 2, Ge(Pe);
          case 221:
            return Pe = Re.getUint32(Ye), Ye += 4, Ge(Pe);
          case 222:
            return Pe = Re.getUint16(Ye), Ye += 2, re(Pe);
          case 223:
            return Pe = Re.getUint32(Ye), Ye += 4, re(Pe);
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
    const ve = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function pe(ee, Pe) {
      function Ne() {
        if (Ne.count++ > ze) {
          let Ne = ee.read = new Function("r", "return function(){return " + (he.freezeData ? "Object.freeze" : "") + "({" + ee.map((ee => "__proto__" === ee ? "__proto_:r()" : ve.test(ee) ? ee + ":r()" : "[" + JSON.stringify(ee) + "]:r()")).join(",") + "})}")(Je);
          return 0 === ee.highByte && (ee.read = Ae(Pe, ee.read)), Ne()
        }
        let Me = {};
        for (let Pe = 0, Ne = ee.length; Pe < Ne; Pe++) {
          let Ne = ee[Pe];
          "__proto__" === Ne && (Ne = "__proto_"), Me[Ne] = Je()
        }
        return he.freezeData ? Object.freeze(Me) : Me
      }
      return Ne.count = 0, 0 === ee.highByte ? Ae(Pe, Ne) : Ne
    }
    const Ae = (ee, Pe) => function() {
      let Ne = qe[Ye++];
      if (0 === Ne) return Pe();
      let Me = ee < 32 ? -(ee + (Ne << 5)) : ee + (Ne << 5),
        ye = le[Me] || ne()[Me];
      if (!ye) throw new Error("Record id is not defined for " + Me);
      return ye.read || (ye.read = pe(ye, ee)), ye.read()
    };

    function ne() {
      let ee = yP((() => (qe = null, he.getStructures())));
      return le = he._mergeStructures(ee, le)
    }
    var Ue = ge,
      we = ge,
      Ee = ge,
      Te = ge;
    let oe = !1;

    function ge(ee) {
      let Pe;
      if (ee < 16 && (Pe = fe(ee))) return Pe;
      if (ee > 64 && Me) return Me.decode(qe.subarray(Ye, Ye += ee));
      const Ne = Ye + ee,
        ye = [];
      for (Pe = ""; Ye < Ne;) {
        const ee = qe[Ye++];
        if (0 === (128 & ee)) ye.push(ee);
        else if (192 === (224 & ee)) {
          const Pe = 63 & qe[Ye++];
          ye.push((31 & ee) << 6 | Pe)
        } else if (224 === (240 & ee)) {
          const Pe = 63 & qe[Ye++],
            Ne = 63 & qe[Ye++];
          ye.push((31 & ee) << 12 | Pe << 6 | Ne)
        } else if (240 === (248 & ee)) {
          let Pe = (7 & ee) << 18 | (63 & qe[Ye++]) << 12 | (63 & qe[Ye++]) << 6 | 63 & qe[Ye++];
          Pe > 65535 && (Pe -= 65536, ye.push(Pe >>> 10 & 1023 | 55296), Pe = 56320 | 1023 & Pe), ye.push(Pe)
        } else ye.push(ee);
        ye.length >= 4096 && (Pe += Be.apply(String, ye), ye.length = 0)
      }
      return ye.length > 0 && (Pe += Be.apply(String, ye)), Pe
    }

    function Ge(ee) {
      let Pe = new Array(ee);
      for (let Ne = 0; Ne < ee; Ne++) Pe[Ne] = Je();
      return he.freezeData ? Object.freeze(Pe) : Pe
    }

    function re(ee) {
      if (he.mapsAsObjects) {
        let Pe = {};
        for (let Ne = 0; Ne < ee; Ne++) {
          let ee = ae();
          "__proto__" === ee && (ee = "__proto_"), Pe[ee] = Je()
        }
        return Pe
      } {
        let Pe = new Map;
        for (let Ne = 0; Ne < ee; Ne++) Pe.set(Je(), Je());
        return Pe
      }
    }
    var Be = String.fromCharCode;

    function Ce(ee) {
      let Pe = Ye,
        Ne = new Array(ee);
      for (let Me = 0; Me < ee; Me++) {
        const ee = qe[Ye++];
        if ((128 & ee) > 0) return void(Ye = Pe);
        Ne[Me] = ee
      }
      return Be.apply(String, Ne)
    }

    function fe(ee) {
      if (ee < 4) {
        if (ee < 2) {
          if (0 === ee) return "";
          {
            let ee = qe[Ye++];
            return (128 & ee) > 1 ? void(Ye -= 1) : Be(ee)
          }
        } {
          let Pe = qe[Ye++],
            Ne = qe[Ye++];
          if ((128 & Pe) > 0 || (128 & Ne) > 0) return void(Ye -= 2);
          if (ee < 3) return Be(Pe, Ne);
          let Me = qe[Ye++];
          return (128 & Me) > 0 ? void(Ye -= 3) : Be(Pe, Ne, Me)
        }
      } {
        let Pe = qe[Ye++],
          Ne = qe[Ye++],
          Me = qe[Ye++],
          ye = qe[Ye++];
        if ((128 & Pe) > 0 || (128 & Ne) > 0 || (128 & Me) > 0 || (128 & ye) > 0) return void(Ye -= 4);
        if (ee < 6) {
          if (4 === ee) return Be(Pe, Ne, Me, ye);
          {
            let ee = qe[Ye++];
            return (128 & ee) > 0 ? void(Ye -= 5) : Be(Pe, Ne, Me, ye, ee)
          }
        }
        if (ee < 8) {
          let te = qe[Ye++],
            le = qe[Ye++];
          if ((128 & te) > 0 || (128 & le) > 0) return void(Ye -= 6);
          if (ee < 7) return Be(Pe, Ne, Me, ye, te, le);
          let se = qe[Ye++];
          return (128 & se) > 0 ? void(Ye -= 7) : Be(Pe, Ne, Me, ye, te, le, se)
        } {
          let te = qe[Ye++],
            le = qe[Ye++],
            se = qe[Ye++],
            Qe = qe[Ye++];
          if ((128 & te) > 0 || (128 & le) > 0 || (128 & se) > 0 || (128 & Qe) > 0) return void(Ye -= 8);
          if (ee < 10) {
            if (8 === ee) return Be(Pe, Ne, Me, ye, te, le, se, Qe);
            {
              let ee = qe[Ye++];
              return (128 & ee) > 0 ? void(Ye -= 9) : Be(Pe, Ne, Me, ye, te, le, se, Qe, ee)
            }
          }
          if (ee < 12) {
            let xe = qe[Ye++],
              Re = qe[Ye++];
            if ((128 & xe) > 0 || (128 & Re) > 0) return void(Ye -= 10);
            if (ee < 11) return Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re);
            let Le = qe[Ye++];
            return (128 & Le) > 0 ? void(Ye -= 11) : Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re, Le)
          } {
            let xe = qe[Ye++],
              Re = qe[Ye++],
              Le = qe[Ye++],
              me = qe[Ye++];
            if ((128 & xe) > 0 || (128 & Re) > 0 || (128 & Le) > 0 || (128 & me) > 0) return void(Ye -= 12);
            if (ee < 14) {
              if (12 === ee) return Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re, Le, me);
              {
                let ee = qe[Ye++];
                return (128 & ee) > 0 ? void(Ye -= 13) : Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re, Le, me, ee)
              }
            } {
              let he = qe[Ye++],
                ue = qe[Ye++];
              if ((128 & he) > 0 || (128 & ue) > 0) return void(Ye -= 14);
              if (ee < 15) return Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re, Le, me, he, ue);
              let He = qe[Ye++];
              return (128 & He) > 0 ? void(Ye -= 15) : Be(Pe, Ne, Me, ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He)
            }
          }
        }
      }
    }

    function Ie() {
      let ee, Pe = qe[Ye++];
      if (Pe < 192) ee = Pe - 160;
      else switch (Pe) {
        case 217:
          ee = qe[Ye++];
          break;
        case 218:
          ee = Re.getUint16(Ye), Ye += 2;
          break;
        case 219:
          ee = Re.getUint32(Ye), Ye += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return ge(ee)
    }

    function ie(ee) {
      return he.copyBuffers ? Uint8Array.prototype.slice.call(qe, Ye, Ye += ee) : qe.subarray(Ye, Ye += ee)
    }

    function Oe(ee) {
      let Pe = qe[Ye++];
      if (Xe[Pe]) {
        let Ne;
        return Xe[Pe](qe.subarray(Ye, Ne = Ye += ee), (ee => {
          Ye = ee;
          try {
            return Je()
          } finally {
            Ye = Ne
          }
        }))
      }
      throw new Error("Unknown extension type " + Pe)
    }
    var ce = new Array(4096);

    function ae() {
      let ee = qe[Ye++];
      if (!(ee >= 160 && ee < 192)) return Ye--, be(Je());
      if (ee -= 160, He >= Ye) return se.slice(Ye - ue, (Ye += ee) - ue);
      if (!(0 == He && ye < 180)) return Ue(ee);
      let Pe, Ne = 4095 & (ee << 5 ^ (ee > 1 ? Re.getUint16(Ye) : ee > 0 ? qe[Ye] : 0)),
        Me = ce[Ne],
        te = Ye,
        le = Ye + ee - 3,
        Qe = 0;
      if (Me && Me.bytes == ee) {
        for (; te < le;) {
          if (Pe = Re.getUint32(te), Pe != Me[Qe++]) {
            te = 1879048192;
            break
          }
          te += 4
        }
        for (le += 3; te < le;)
          if (Pe = qe[te++], Pe != Me[Qe++]) {
            te = 1879048192;
            break
          } if (te === le) return Ye = te, Me.string;
        le -= 3, te = Ye
      }
      for (Me = [], ce[Ne] = Me, Me.bytes = ee; te < le;) Pe = Re.getUint32(te), Me.push(Pe), te += 4;
      for (le += 3; te < le;) Pe = qe[te++], Me.push(Pe);
      let xe = ee < 16 ? fe(ee) : Ce(ee);
      return Me.string = null != xe ? xe : Ue(ee)
    }

    function be(ee) {
      if ("string" === typeof ee) return ee;
      if ("number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee) return ee.toString();
      if (null == ee) return ee + "";
      if (he.allowArraysInMapKeys && Array.isArray(ee) && ee.flat().every((ee => ["string", "number", "boolean", "bigint"].includes(typeof ee)))) return ee.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ee)
    }
    const eP = (ee, Pe) => {
      let Ne = Je().map(be),
        Me = ee;
      void 0 !== Pe && (ee = ee < 32 ? -((Pe << 5) + ee) : (Pe << 5) + ee, Ne.highByte = Pe);
      let qe = le[ee];
      return qe && (qe.isShared || Ke) && ((le.restoreStructures || (le.restoreStructures = []))[ee] = qe), le[ee] = Ne, Ne.read = pe(Ne, Me), Ne.read()
    };
    Xe[0] = () => {}, Xe[0].noBuffer = !0, Xe[66] = ee => {
      let Pe = ee.length,
        Ne = BigInt(128 & ee[0] ? ee[0] - 256 : ee[0]);
      for (let Me = 1; Me < Pe; Me++) Ne <<= BigInt(8), Ne += BigInt(ee[Me]);
      return Ne
    };
    let PP = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Xe[101] = () => {
      let ee = Je();
      return (PP[ee[0]] || Error)(ee[1], {
        cause: ee[2]
      })
    }, Xe[105] = ee => {
      if (!1 === he.structuredClone) throw new Error("Structured clone extension is disabled");
      let Pe = Re.getUint32(Ye - 4);
      xe || (xe = new Map);
      let Ne, Me = qe[Ye];
      Ne = Me >= 144 && Me < 160 || 220 == Me || 221 == Me ? [] : {};
      let ye = {
        target: Ne
      };
      xe.set(Pe, ye);
      let te = Je();
      return ye.used ? Object.assign(Ne, te) : (ye.target = te, te)
    }, Xe[112] = ee => {
      if (!1 === he.structuredClone) throw new Error("Structured clone extension is disabled");
      let Pe = Re.getUint32(Ye - 4),
        Ne = xe.get(Pe);
      return Ne.used = !0, Ne.target
    }, Xe[115] = () => new Set(Je());
    const NP = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ee => ee + "Array"));
    let MP = "object" === typeof globalThis ? globalThis : window;
    Xe[116] = ee => {
      let Pe = ee[0],
        Ne = NP[Pe];
      if (!Ne) {
        if (16 === Pe) {
          let Pe = new ArrayBuffer(ee.length - 1);
          return new Uint8Array(Pe).set(ee.subarray(1)), Pe
        }
        throw new Error("Could not find typed array for code " + Pe)
      }
      return new MP[Ne](Uint8Array.prototype.slice.call(ee, 1).buffer)
    }, Xe[120] = () => {
      let ee = Je();
      return new RegExp(ee[0], ee[1])
    };
    const qP = [];

    function yP(ee) {
      je && je();
      let Pe = ye,
        Ne = Ye,
        Me = me,
        te = ue,
        Xe = He,
        de = se,
        Ve = Le,
        Fe = xe,
        Se = Qe,
        Ze = new Uint8Array(qe.slice(0, ye)),
        ze = le,
        We = le.slice(0, le.length),
        ke = he,
        De = Ke,
        Je = ee();
      return ye = Pe, Ye = Ne, me = Me, ue = te, He = Xe, se = de, Le = Ve, xe = Fe, Qe = Se, qe = Ze, Ke = De, (le = ze).splice(0, le.length, ...We), he = ke, Re = new DataView(qe.buffer, qe.byteOffset, qe.byteLength), Je
    }

    function YP() {
      qe = null, xe = null, le = null
    }
    Xe[98] = ee => {
      let Pe = (ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3],
        Ne = Ye;
      return Ye += Pe - ee.length, Qe = qP, (Qe = [Ie(), Ie()]).position0 = 0, Qe.position1 = 0, Qe.postBundlePosition = Ye, Ye = Ne, Je()
    }, Xe[255] = ee => 4 == ee.length ? new Date(1e3 * (16777216 * ee[0] + (ee[1] << 16) + (ee[2] << 8) + ee[3])) : 8 == ee.length ? new Date(((ee[0] << 22) + (ee[1] << 14) + (ee[2] << 6) + (ee[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ee[3]) + 16777216 * ee[4] + (ee[5] << 16) + (ee[6] << 8) + ee[7])) : 12 == ee.length ? new Date(((ee[0] << 24) + (ee[1] << 16) + (ee[2] << 8) + ee[3]) / 1e6 + 1e3 * ((128 & ee[4] ? -281474976710656 : 0) + 1099511627776 * ee[6] + 4294967296 * ee[7] + 16777216 * ee[8] + (ee[9] << 16) + (ee[10] << 8) + ee[11])) : new Date("invalid");
    const tP = new Array(147);
    for (let qN = 0; qN < 256; qN++) tP[qN] = +("1e" + Math.floor(45.15 - .30103 * qN));
    const lP = We;
    var sP = new We({
      useRecords: !1
    });
    const QP = sP.unpack,
      xP = sP.unpackMultiple,
      RP = sP.unpack,
      LP = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let mP, hP, uP, HP = new Float32Array(1),
      XP = new Uint8Array(HP.buffer, 0, 4);

    function dP(ee) {
      HP[0] = ee;
      let Pe = tP[(127 & XP[3]) << 1 | XP[2] >> 7];
      return (Pe * ee + (ee > 0 ? .5 : -.5) | 0) / Pe
    }
    try {
      mP = new TextEncoder
    } catch (MN) {}
    const VP = "undefined" !== typeof Buffer,
      FP = VP ? function(ee) {
        return Buffer.allocUnsafeSlow(ee)
      } : Uint8Array,
      SP = VP ? Buffer : Uint8Array,
      ZP = VP ? 4294967296 : 2144337920;
    let jP, KP, zP, WP, kP, DP = 0,
      JP = null;
    const vP = /[\u0080-\uFFFF]/,
      pP = Symbol("record-id");
    class AP extends We {
      constructor(ee) {
        let Pe, Ne, Me, qe;
        super(ee), this.offset = 0;
        let ye = SP.prototype.utf8Write ? function(ee, Pe) {
            return jP.utf8Write(ee, Pe, jP.byteLength - Pe)
          } : !(!mP || !mP.encodeInto) && function(ee, Pe) {
            return mP.encodeInto(ee, jP.subarray(Pe)).written
          },
          Ye = this;
        ee || (ee = {});
        let te = ee && ee.sequential,
          le = ee.structures || ee.saveStructures,
          se = ee.maxSharedStructures;
        if (null == se && (se = le ? 32 : 0), se > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ee.structuredClone && void 0 == ee.moreTypes && (this.moreTypes = !0);
        let Qe = ee.maxOwnStructures;
        null == Qe && (Qe = le ? 32 : 64), this.structures || 0 == ee.useRecords || (this.structures = []);
        let xe = se > 32 || Qe + se > 64,
          Re = se + 64,
          Le = se + Qe + 64;
        if (Le > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let me = [],
          he = 0,
          ue = 0;
        this.pack = this.encode = function(ee, ye) {
          if (jP || (jP = new FP(8192), zP = jP.dataView || (jP.dataView = new DataView(jP.buffer, 0, 8192)), DP = 0), WP = jP.length - 10, WP - DP < 2048 ? (jP = new FP(jP.length), zP = jP.dataView || (jP.dataView = new DataView(jP.buffer, 0, jP.length)), WP = jP.length - 10, DP = 0) : DP = DP + 7 & 2147483640, Pe = DP, ye & aP && (DP += 255 & ye), qe = Ye.structuredClone ? new Map : null, Ye.bundleStrings && "string" !== typeof ee ? (JP = [], JP.size = 1 / 0) : JP = null, Me = Ye.structures, Me) {
            Me.uninitialized && (Me = Ye._mergeStructures(Ye.getStructures()));
            let ee = Me.sharedLength || 0;
            if (ee > se) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Me.sharedLength);
            if (!Me.transitions) {
              Me.transitions = Object.create(null);
              for (let Pe = 0; Pe < ee; Pe++) {
                let ee = Me[Pe];
                if (!ee) continue;
                let Ne, qe = Me.transitions;
                for (let Pe = 0, Me = ee.length; Pe < Me; Pe++) {
                  let Me = ee[Pe];
                  Ne = qe[Me], Ne || (Ne = qe[Me] = Object.create(null)), qe = Ne
                }
                qe[pP] = Pe + 64
              }
              this.lastNamedStructuresLength = ee
            }
            te || (Me.nextId = ee + 64)
          }
          let le;
          Ne && (Ne = !1);
          try {
            Ye.randomAccessStructure && ee && ee.constructor && ee.constructor === Object ? We(ee) : de(ee);
            let Ne = JP;
            if (JP && EP(Pe, de, 0), qe && qe.idsToInsert) {
              let ee = qe.idsToInsert.sort(((ee, Pe) => ee.offset > Pe.offset ? 1 : -1)),
                Me = ee.length,
                ye = -1;
              for (; Ne && Me > 0;) {
                let qe = ee[--Me].offset + Pe;
                qe < Ne.stringsPosition + Pe && -1 === ye && (ye = 0), qe > Ne.position + Pe ? ye >= 0 && (ye += 6) : (ye >= 0 && (zP.setUint32(Ne.position + Pe, zP.getUint32(Ne.position + Pe) + ye), ye = -1), Ne = Ne.previous, Me++)
              }
              ye >= 0 && Ne && zP.setUint32(Ne.position + Pe, zP.getUint32(Ne.position + Pe) + ye), DP += 6 * ee.length, DP > WP && je(DP), Ye.offset = DP;
              let te = function(ee, Pe) {
                let Ne, Me = 6 * Pe.length,
                  qe = ee.length - Me;
                for (; Ne = Pe.pop();) {
                  let Pe = Ne.offset,
                    ye = Ne.id;
                  ee.copyWithin(Pe + Me, Pe, qe), Me -= 6;
                  let Ye = Pe + Me;
                  ee[Ye++] = 214, ee[Ye++] = 105, ee[Ye++] = ye >> 24, ee[Ye++] = ye >> 16 & 255, ee[Ye++] = ye >> 8 & 255, ee[Ye++] = 255 & ye, qe = Pe
                }
                return ee
              }(jP.subarray(Pe, DP), ee);
              return qe = null, te
            }
            return Ye.offset = DP, ye & OP ? (jP.start = Pe, jP.end = DP, jP) : jP.subarray(Pe, DP)
          } catch (MN) {
            throw le = MN, MN
          } finally {
            if (Me && (He(), Ne && Ye.saveStructures)) {
              let Ne = Me.sharedLength || 0,
                qe = jP.subarray(Pe, DP),
                te = oP(Me, Ye);
              if (!le) return !1 === Ye.saveStructures(te, te.isCompatible) ? Ye.pack(ee, ye) : (Ye.lastNamedStructuresLength = Ne, jP.length > 1073741824 && (jP = null), qe)
            }
            jP.length > 1073741824 && (jP = null), ye & cP && (DP = Pe)
          }
        };
        const He = () => {
            ue < 10 && ue++;
            let ee = Me.sharedLength || 0;
            if (Me.length > ee && !te && (Me.length = ee), he > 1e4) Me.transitions = null, ue = 0, he = 0, me.length > 0 && (me = []);
            else if (me.length > 0 && !te) {
              for (let ee = 0, Pe = me.length; ee < Pe; ee++) me[ee][pP] = 0;
              me = []
            }
          },
          Xe = ee => {
            var Pe = ee.length;
            Pe < 16 ? jP[DP++] = 144 | Pe : Pe < 65536 ? (jP[DP++] = 220, jP[DP++] = Pe >> 8, jP[DP++] = 255 & Pe) : (jP[DP++] = 221, zP.setUint32(DP, Pe), DP += 4);
            for (let Ne = 0; Ne < Pe; Ne++) de(ee[Ne])
          },
          de = ee => {
            DP > WP && (jP = je(DP));
            var Ne, Me = typeof ee;
            if ("string" === Me) {
              let Me, qe = ee.length;
              if (JP && qe >= 4 && qe < 4096) {
                if ((JP.size += qe) > 21760) {
                  let ee, Ne, Me = (JP[0] ? 3 * JP[0].length + JP[1].length : 0) + 10;
                  DP + Me > WP && (jP = je(DP + Me)), JP.position ? (Ne = JP, jP[DP] = 200, DP += 3, jP[DP++] = 98, ee = DP - Pe, DP += 4, EP(Pe, de, 0), zP.setUint16(ee + Pe - 3, DP - Pe - ee)) : (jP[DP++] = 214, jP[DP++] = 98, ee = DP - Pe, DP += 4), JP = ["", ""], JP.previous = Ne, JP.size = 0, JP.position = ee
                }
                let Ne = vP.test(ee);
                return JP[Ne ? 0 : 1] += ee, jP[DP++] = 193, void de(Ne ? -qe : qe)
              }
              Me = qe < 32 ? 1 : qe < 256 ? 2 : qe < 65536 ? 3 : 5;
              let Ye = 3 * qe;
              if (DP + Ye > WP && (jP = je(DP + Ye)), qe < 64 || !ye) {
                let Pe, ye, Ye, te = DP + Me;
                for (Pe = 0; Pe < qe; Pe++) ye = ee.charCodeAt(Pe), ye < 128 ? jP[te++] = ye : ye < 2048 ? (jP[te++] = ye >> 6 | 192, jP[te++] = 63 & ye | 128) : 55296 === (64512 & ye) && 56320 === (64512 & (Ye = ee.charCodeAt(Pe + 1))) ? (ye = 65536 + ((1023 & ye) << 10) + (1023 & Ye), Pe++, jP[te++] = ye >> 18 | 240, jP[te++] = ye >> 12 & 63 | 128, jP[te++] = ye >> 6 & 63 | 128, jP[te++] = 63 & ye | 128) : (jP[te++] = ye >> 12 | 224, jP[te++] = ye >> 6 & 63 | 128, jP[te++] = 63 & ye | 128);
                Ne = te - DP - Me
              } else Ne = ye(ee, DP + Me);
              Ne < 32 ? jP[DP++] = 160 | Ne : Ne < 256 ? (Me < 2 && jP.copyWithin(DP + 2, DP + 1, DP + 1 + Ne), jP[DP++] = 217, jP[DP++] = Ne) : Ne < 65536 ? (Me < 3 && jP.copyWithin(DP + 3, DP + 2, DP + 2 + Ne), jP[DP++] = 218, jP[DP++] = Ne >> 8, jP[DP++] = 255 & Ne) : (Me < 5 && jP.copyWithin(DP + 5, DP + 3, DP + 3 + Ne), jP[DP++] = 219, zP.setUint32(DP, Ne), DP += 4), DP += Ne
            } else if ("number" === Me)
              if (ee >>> 0 === ee) ee < 32 || ee < 128 && !1 === this.useRecords || ee < 64 && !this.randomAccessStructure ? jP[DP++] = ee : ee < 256 ? (jP[DP++] = 204, jP[DP++] = ee) : ee < 65536 ? (jP[DP++] = 205, jP[DP++] = ee >> 8, jP[DP++] = 255 & ee) : (jP[DP++] = 206, zP.setUint32(DP, ee), DP += 4);
              else if ((ee | 0) === ee) ee >= -32 ? jP[DP++] = 256 + ee : ee >= -128 ? (jP[DP++] = 208, jP[DP++] = ee + 256) : ee >= -32768 ? (jP[DP++] = 209, zP.setInt16(DP, ee), DP += 2) : (jP[DP++] = 210, zP.setInt32(DP, ee), DP += 4);
            else {
              let Pe;
              if ((Pe = this.useFloat32) > 0 && ee < 4294967296 && ee >= -2147483648) {
                let Ne;
                if (jP[DP++] = 202, zP.setFloat32(DP, ee), Pe < 4 || ((Ne = ee * tP[(127 & jP[DP]) << 1 | jP[DP + 1] >> 7]) | 0) === Ne) return void(DP += 4);
                DP--
              }
              jP[DP++] = 203, zP.setFloat64(DP, ee), DP += 8
            } else if ("object" === Me || "function" === Me)
              if (ee) {
                if (qe) {
                  let Ne = qe.get(ee);
                  if (Ne) {
                    if (!Ne.id) {
                      let ee = qe.idsToInsert || (qe.idsToInsert = []);
                      Ne.id = ee.push(Ne)
                    }
                    return jP[DP++] = 214, jP[DP++] = 112, zP.setUint32(DP, Ne.id), void(DP += 4)
                  }
                  qe.set(ee, {
                    offset: DP - Pe
                  })
                }
                let ye = ee.constructor;
                if (ye === Object) Ze(ee);
                else if (ye === Array) Xe(ee);
                else if (ye === Map)
                  if (this.mapAsEmptyObject) jP[DP++] = 128;
                  else {
                    (Ne = ee.size) < 16 ? jP[DP++] = 128 | Ne : Ne < 65536 ? (jP[DP++] = 222, jP[DP++] = Ne >> 8, jP[DP++] = 255 & Ne) : (jP[DP++] = 223, zP.setUint32(DP, Ne), DP += 4);
                    for (let [Pe, Ne] of ee) de(Pe), de(Ne)
                  }
                else {
                  for (let Pe = 0, Ne = hP.length; Pe < Ne; Pe++) {
                    if (ee instanceof uP[Pe]) {
                      let Ne = hP[Pe];
                      if (Ne.write) {
                        Ne.type && (jP[DP++] = 212, jP[DP++] = Ne.type, jP[DP++] = 0);
                        let Pe = Ne.write.call(this, ee);
                        return void(Pe === ee ? Array.isArray(ee) ? Xe(ee) : Ze(ee) : de(Pe))
                      }
                      let Me, qe = jP,
                        ye = zP,
                        Ye = DP;
                      jP = null;
                      try {
                        Me = Ne.pack.call(this, ee, (ee => (jP = qe, qe = null, DP += ee, DP > WP && je(DP), {
                          target: jP,
                          targetView: zP,
                          position: DP - ee
                        })), de)
                      } finally {
                        qe && (jP = qe, zP = ye, DP = Ye, WP = jP.length - 10)
                      }
                      return void(Me && (Me.length + DP > WP && je(Me.length + DP), DP = wP(Me, jP, DP, Ne.type)))
                    }
                  }
                  if (Array.isArray(ee)) Xe(ee);
                  else {
                    if (ee.toJSON) {
                      const Pe = ee.toJSON();
                      if (Pe !== ee) return de(Pe)
                    }
                    if ("function" === Me) return de(this.writeFunction && this.writeFunction(ee));
                    Ze(ee)
                  }
                }
              } else jP[DP++] = 192;
            else if ("boolean" === Me) jP[DP++] = ee ? 195 : 194;
            else if ("bigint" === Me) {
              if (ee < BigInt(1) << BigInt(63) && ee >= -(BigInt(1) << BigInt(63))) jP[DP++] = 211, zP.setBigInt64(DP, ee);
              else if (ee < BigInt(1) << BigInt(64) && ee > 0) jP[DP++] = 207, zP.setBigUint64(DP, ee);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return de(ee.toString());
                  if (this.useBigIntExtension && ee < BigInt(2) ** BigInt(1023) && ee > -(BigInt(2) ** BigInt(1023))) {
                    jP[DP++] = 199, DP++, jP[DP++] = 66;
                    let Pe, Ne = [];
                    do {
                      let Me = ee & BigInt(255);
                      Pe = (Me & BigInt(128)) === (ee < BigInt(0) ? BigInt(128) : BigInt(0)), Ne.push(Me), ee >>= BigInt(8)
                    } while (ee !== BigInt(0) && ee !== BigInt(-1) || !Pe);
                    jP[DP - 2] = Ne.length;
                    for (let ee = Ne.length; ee > 0;) jP[DP++] = Number(Ne[--ee]);
                    return
                  }
                  throw new RangeError(ee + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                jP[DP++] = 203, zP.setFloat64(DP, Number(ee))
              }
              DP += 8
            } else {
              if ("undefined" !== Me) throw new Error("Unknown type: " + Me);
              this.encodeUndefinedAsNil ? jP[DP++] = 192 : (jP[DP++] = 212, jP[DP++] = 0, jP[DP++] = 0)
            }
          },
          Ve = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ee => {
            let Pe;
            if (this.skipValues) {
              Pe = [];
              for (let Ne in ee) "function" === typeof ee.hasOwnProperty && !ee.hasOwnProperty(Ne) || this.skipValues.includes(ee[Ne]) || Pe.push(Ne)
            } else Pe = Object.keys(ee);
            let Ne, Me = Pe.length;
            if (Me < 16 ? jP[DP++] = 128 | Me : Me < 65536 ? (jP[DP++] = 222, jP[DP++] = Me >> 8, jP[DP++] = 255 & Me) : (jP[DP++] = 223, zP.setUint32(DP, Me), DP += 4), this.coercibleKeyAsNumber)
              for (let qe = 0; qe < Me; qe++) {
                Ne = Pe[qe];
                let Me = Number(Ne);
                de(isNaN(Me) ? Ne : Me), de(ee[Ne])
              } else
                for (let qe = 0; qe < Me; qe++) de(Ne = Pe[qe]), de(ee[Ne])
          } : ee => {
            jP[DP++] = 222;
            let Ne = DP - Pe;
            DP += 2;
            let Me = 0;
            for (let Pe in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Pe)) && (de(Pe), de(ee[Pe]), Me++);
            if (Me > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            jP[Ne++ + Pe] = Me >> 8, jP[Ne + Pe] = 255 & Me
          },
          Fe = !1 === this.useRecords ? Ve : ee.progressiveRecords && !xe ? ee => {
            let Ne, qe, ye = Me.transitions || (Me.transitions = Object.create(null)),
              Ye = DP++ - Pe;
            for (let te in ee)
              if ("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(te)) {
                if (Ne = ye[te], Ne) ye = Ne;
                else {
                  let le = Object.keys(ee),
                    se = ye;
                  ye = Me.transitions;
                  let Qe = 0;
                  for (let ee = 0, Pe = le.length; ee < Pe; ee++) {
                    let Pe = le[ee];
                    Ne = ye[Pe], Ne || (Ne = ye[Pe] = Object.create(null), Qe++), ye = Ne
                  }
                  Ye + Pe + 1 == DP ? (DP--, Ke(ye, le, Qe)) : ze(ye, le, Ye, Qe), qe = !0, ye = se[te]
                }
                de(ee[te])
              } if (!qe) {
              let Ne = ye[pP];
              Ne ? jP[Ye + Pe] = Ne : ze(ye, Object.keys(ee), Ye, 0)
            }
          } : ee => {
            let Pe, Ne = Me.transitions || (Me.transitions = Object.create(null)),
              qe = 0;
            for (let Me in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Me)) && (Pe = Ne[Me], Pe || (Pe = Ne[Me] = Object.create(null), qe++), Ne = Pe);
            let ye = Ne[pP];
            ye ? ye >= 96 && xe ? (jP[DP++] = 96 + (31 & (ye -= 96)), jP[DP++] = ye >> 5) : jP[DP++] = ye : Ke(Ne, Ne.__keys__ || Object.keys(ee), qe);
            for (let Me in ee)("function" !== typeof ee.hasOwnProperty || ee.hasOwnProperty(Me)) && de(ee[Me])
          },
          Se = "function" == typeof this.useRecords && this.useRecords,
          Ze = Se ? ee => {
            Se(ee) ? Fe(ee) : Ve(ee)
          } : Fe,
          je = ee => {
            let Ne;
            if (ee > 16777216) {
              if (ee - Pe > ZP) throw new Error("Packed buffer would be larger than maximum buffer size");
              Ne = Math.min(ZP, 4096 * Math.round(Math.max((ee - Pe) * (ee > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Ne = 1 + (Math.max(ee - Pe << 2, jP.length - 1) >> 12) << 12;
            let Me = new FP(Ne);
            return zP = Me.dataView || (Me.dataView = new DataView(Me.buffer, 0, Ne)), ee = Math.min(ee, jP.length), jP.copy ? jP.copy(Me, 0, Pe, ee) : Me.set(jP.slice(Pe, ee)), DP -= Pe, Pe = 0, WP = Me.length - 10, jP = Me
          },
          Ke = (ee, Pe, qe) => {
            let ye = Me.nextId;
            ye || (ye = 64), ye < Re && this.shouldShareStructure && !this.shouldShareStructure(Pe) ? (ye = Me.nextOwnId, ye < Le || (ye = Re), Me.nextOwnId = ye + 1) : (ye >= Le && (ye = Re), Me.nextId = ye + 1);
            let Ye = Pe.highByte = ye >= 96 && xe ? ye - 96 >> 5 : -1;
            ee[pP] = ye, ee.__keys__ = Pe, Me[ye - 64] = Pe, ye < Re ? (Pe.isShared = !0, Me.sharedLength = ye - 63, Ne = !0, Ye >= 0 ? (jP[DP++] = 96 + (31 & ye), jP[DP++] = Ye) : jP[DP++] = ye) : (Ye >= 0 ? (jP[DP++] = 213, jP[DP++] = 114, jP[DP++] = 96 + (31 & ye), jP[DP++] = Ye) : (jP[DP++] = 212, jP[DP++] = 114, jP[DP++] = ye), qe && (he += ue * qe), me.length >= Qe && (me.shift()[pP] = 0), me.push(ee), de(Pe))
          },
          ze = (ee, Ne, Me, qe) => {
            let ye = jP,
              Ye = DP,
              te = WP,
              le = Pe;
            jP = KP, DP = 0, Pe = 0, jP || (KP = jP = new FP(8192)), WP = jP.length - 10, Ke(ee, Ne, qe), KP = jP;
            let se = DP;
            if (jP = ye, DP = Ye, WP = te, Pe = le, se > 1) {
              let ee = DP + se - 1;
              ee > WP && je(ee);
              let Ne = Me + Pe;
              jP.copyWithin(Ne + se, Ne + 1, DP), jP.set(KP.slice(0, se), Ne), DP = ee
            } else jP[Me + Pe] = KP[0]
          },
          We = ee => {
            let qe = kP(ee, jP, Pe, DP, Me, je, ((ee, Pe, Me) => {
              if (Me) return Ne = !0;
              DP = Pe;
              let qe = jP;
              return de(ee), He(), qe !== jP ? {
                position: DP,
                targetView: zP,
                target: jP
              } : DP
            }), this);
            if (0 === qe) return Ze(ee);
            DP = qe
          }
      }
      useBuffer(ee) {
        jP = ee, zP = jP.dataView || (jP.dataView = new DataView(jP.buffer, jP.byteOffset, jP.byteLength)), DP = 0
      }
      set position(ee) {
        DP = ee
      }
      get position() {
        return DP
      }
      set buffer(ee) {
        jP = ee
      }
      get buffer() {
        return jP
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function nP(ee, Pe, Ne, Me) {
      let qe = ee.byteLength;
      if (qe + 1 < 256) {
        var {
          target: ye,
          position: Ye
        } = Ne(4 + qe);
        ye[Ye++] = 199, ye[Ye++] = qe + 1
      } else if (qe + 1 < 65536) {
        var {
          target: ye,
          position: Ye
        } = Ne(5 + qe);
        ye[Ye++] = 200, ye[Ye++] = qe + 1 >> 8, ye[Ye++] = qe + 1 & 255
      } else {
        var {
          target: ye,
          position: Ye,
          targetView: te
        } = Ne(7 + qe);
        ye[Ye++] = 201, te.setUint32(Ye, qe + 1), Ye += 4
      }
      ye[Ye++] = 116, ye[Ye++] = Pe, ee.buffer || (ee = new Uint8Array(ee)), ye.set(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength), Ye)
    }

    function UP(ee, Pe) {
      let Ne = ee.byteLength;
      var Me, qe;
      if (Ne < 256) {
        var {
          target: Me,
          position: qe
        } = Pe(Ne + 2);
        Me[qe++] = 196, Me[qe++] = Ne
      } else if (Ne < 65536) {
        var {
          target: Me,
          position: qe
        } = Pe(Ne + 3);
        Me[qe++] = 197, Me[qe++] = Ne >> 8, Me[qe++] = 255 & Ne
      } else {
        var {
          target: Me,
          position: qe,
          targetView: ye
        } = Pe(Ne + 5);
        Me[qe++] = 198, ye.setUint32(qe, Ne), qe += 4
      }
      Me.set(ee, qe)
    }

    function wP(ee, Pe, Ne, Me) {
      let qe = ee.length;
      switch (qe) {
        case 1:
          Pe[Ne++] = 212;
          break;
        case 2:
          Pe[Ne++] = 213;
          break;
        case 4:
          Pe[Ne++] = 214;
          break;
        case 8:
          Pe[Ne++] = 215;
          break;
        case 16:
          Pe[Ne++] = 216;
          break;
        default:
          qe < 256 ? (Pe[Ne++] = 199, Pe[Ne++] = qe) : qe < 65536 ? (Pe[Ne++] = 200, Pe[Ne++] = qe >> 8, Pe[Ne++] = 255 & qe) : (Pe[Ne++] = 201, Pe[Ne++] = qe >> 24, Pe[Ne++] = qe >> 16 & 255, Pe[Ne++] = qe >> 8 & 255, Pe[Ne++] = 255 & qe)
      }
      return Pe[Ne++] = Me, Pe.set(ee, Ne), Ne += qe
    }

    function EP(ee, Pe, Ne) {
      if (JP.length > 0) {
        zP.setUint32(JP.position + ee, DP + Ne - JP.position - ee), JP.stringsPosition = DP - ee;
        let Me = JP;
        JP = null, Pe(Me[0]), Pe(Me[1])
      }
    }

    function TP(ee) {
      if (ee.Class) {
        if (!ee.pack && !ee.write) throw new Error("Extension has no pack or write function");
        if (ee.pack && !ee.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        uP.unshift(ee.Class), hP.unshift(ee)
      }! function(ee) {
        ee.unpack ? Xe[ee.type] = ee.unpack : Xe[ee.type] = ee
      }(ee)
    }

    function oP(ee, Pe) {
      return ee.isCompatible = ee => {
        let Ne = !ee || (Pe.lastNamedStructuresLength || 0) === ee.length;
        return Ne || Pe._mergeStructures(ee), Ne
      }, ee
    }
    uP = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Ve], hP = [{
      pack(ee, Pe, Ne) {
        let Me = ee.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ee.getMilliseconds()) && Me >= 0 && Me < 4294967296) {
          let {
            target: ee,
            targetView: Ne,
            position: qe
          } = Pe(6);
          ee[qe++] = 214, ee[qe++] = 255, Ne.setUint32(qe, Me)
        } else if (Me > 0 && Me < 4294967296) {
          let {
            target: Ne,
            targetView: qe,
            position: ye
          } = Pe(10);
          Ne[ye++] = 215, Ne[ye++] = 255, qe.setUint32(ye, 4e6 * ee.getMilliseconds() + (Me / 1e3 / 4294967296 | 0)), qe.setUint32(ye + 4, Me)
        } else if (isNaN(Me)) {
          if (this.onInvalidDate) return Pe(0), Ne(this.onInvalidDate());
          let {
            target: ee,
            targetView: Me,
            position: qe
          } = Pe(3);
          ee[qe++] = 212, ee[qe++] = 255, ee[qe++] = 255
        } else {
          let {
            target: Ne,
            targetView: qe,
            position: ye
          } = Pe(15);
          Ne[ye++] = 199, Ne[ye++] = 12, Ne[ye++] = 255, qe.setUint32(ye, 1e6 * ee.getMilliseconds()), qe.setBigInt64(ye + 4, BigInt(Math.floor(Me)))
        }
      }
    }, {
      pack(ee, Pe, Ne) {
        if (this.setAsEmptyObject) return Pe(0), Ne({});
        let Me = Array.from(ee),
          {
            target: qe,
            position: ye
          } = Pe(this.moreTypes ? 3 : 0);
        this.moreTypes && (qe[ye++] = 212, qe[ye++] = 115, qe[ye++] = 0), Ne(Me)
      }
    }, {
      pack(ee, Pe, Ne) {
        let {
          target: Me,
          position: qe
        } = Pe(this.moreTypes ? 3 : 0);
        this.moreTypes && (Me[qe++] = 212, Me[qe++] = 101, Me[qe++] = 0), Ne([ee.name, ee.message, ee.cause])
      }
    }, {
      pack(ee, Pe, Ne) {
        let {
          target: Me,
          position: qe
        } = Pe(this.moreTypes ? 3 : 0);
        this.moreTypes && (Me[qe++] = 212, Me[qe++] = 120, Me[qe++] = 0), Ne([ee.source, ee.flags])
      }
    }, {
      pack(ee, Pe) {
        this.moreTypes ? nP(ee, 16, Pe) : UP(VP ? Buffer.from(ee) : new Uint8Array(ee), Pe)
      }
    }, {
      pack(ee, Pe) {
        let Ne = ee.constructor;
        Ne !== SP && this.moreTypes ? nP(ee, NP.indexOf(Ne.name), Pe) : UP(ee, Pe)
      }
    }, {
      pack(ee, Pe) {
        let {
          target: Ne,
          position: Me
        } = Pe(1);
        Ne[Me] = 193
      }
    }];
    let gP = new AP({
      useRecords: !1
    });
    const GP = gP.pack,
      rP = gP.pack,
      BP = AP,
      {
        NEVER: CP,
        ALWAYS: fP,
        DECIMAL_ROUND: IP,
        DECIMAL_FIT: iP
      } = LP,
      OP = 512,
      cP = 1024,
      aP = 2048;
    const bP = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ee || "object" !== typeof ee) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Ne = new We(Pe);
        let Me;
        const qe = ee => {
          let Pe;
          Me && (ee = Buffer.concat([Me, ee]), Me = void 0);
          try {
            Pe = Ne.unpackMultiple(ee)
          } catch (qe) {
            if (!qe.incomplete) throw qe;
            Me = ee.slice(qe.lastPosition), Pe = qe.values
          }
          return Pe
        };
        return "function" === typeof ee[Symbol.iterator] ? function*() {
          for (const Pe of ee) yield* qe(Pe)
        }() : "function" === typeof ee[Symbol.asyncIterator] ? async function*() {
          for await (const Pe of ee) yield* qe(Pe)
        }(): void 0
      },
      eN = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ee && "object" === typeof ee) {
          if ("function" === typeof ee[Symbol.iterator]) return function*(ee, Pe) {
            const Ne = new AP(Pe);
            for (const Me of ee) yield Ne.pack(Me)
          }(ee, Pe);
          if ("function" === typeof ee.then || "function" === typeof ee[Symbol.asyncIterator]) return async function*(ee, Pe) {
            const Ne = new AP(Pe);
            for await (const Me of ee) yield Ne.pack(Me)
          }(ee, Pe);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      PN = !1,
      NN = !0
  },
  13259: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      $changes: () => he,
      $childType: () => ue,
      $decoder: () => Qe,
      $deleteByIndex: () => Le,
      $encoder: () => se,
      $filter: () => xe,
      $getByIndex: () => Re,
      $numFields: () => ze,
      $refId: () => te,
      $track: () => le,
      $values: () => Fe,
      ArraySchema: () => NM,
      Callbacks: () => Nq,
      ChangeTree: () => DN,
      CollectionSchema: () => yM,
      Decoder: () => IM,
      Encoder: () => rM,
      FieldBuilder: () => lM,
      MapSchema: () => qM,
      Metadata: () => IP,
      OPERATION: () => qe,
      Reflection: () => aM,
      ReflectionField: () => OM,
      ReflectionType: () => cM,
      Root: () => JM,
      Schema: () => kM,
      SetSchema: () => YM,
      StateCallbackStrategy: () => Pq,
      StateView: () => UM,
      StreamSchema: () => tM,
      TypeContext: () => oP,
      createPool: () => qq,
      decode: () => dP,
      decodeKeyValueOperation: () => ON,
      decodeSchemaOperation: () => iN,
      defineCustomTypes: () => ZP,
      defineTypes: () => KM,
      deprecated: () => ZM,
      dumpChanges: () => WM,
      encode: () => PP,
      encodeArray: () => EN,
      encodeIndexedEntry: () => UN,
      encodeKeyValueOperation: () => wN,
      encodeMapEntry: () => nN,
      encodeSchemaOperation: () => AN,
      ZR: () => hM,
      fullStateOnly: () => dM,
      getDecoderStateCallbacks: () => bM,
      getEncodeDescriptor: () => eN,
      getRawChangesCallback: () => eq,
      isBuilder: () => sM,
      patchOnly: () => XM,
      registerType: () => SP,
      schema: () => zM,
      t: () => LM,
      type: () => VM,
      unreliable: () => HM,
      view: () => uM
    });
    const Me = 255;
    var qe;

    function ye(ee) {
      Object.defineProperty(ee, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ee) {
      ee[ee.ADD = 128] = "ADD", ee[ee.REPLACE = 0] = "REPLACE", ee[ee.DELETE = 64] = "DELETE", ee[ee.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ee[ee.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ee[ee.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ee[ee.CLEAR = 10] = "CLEAR", ee[ee.REVERSE = 15] = "REVERSE", ee[ee.MOVE = 32] = "MOVE", ee[ee.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ee[ee.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(qe || (qe = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Ye = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ee = "colyseus.symbolRegistry",
        Pe = Ye[ee] || (Ye[ee] = Object.create(null));
      Symbol.for = function(ee) {
        return Pe[ee] || (Pe[ee] = Symbol(ee))
      }, Symbol.keyFor = function(ee) {
        for (const Ne in Pe)
          if (Pe[Ne] === ee) return Ne
      }
    }
    const te = Symbol.for("$refId"),
      le = "~track",
      se = "~encoder",
      Qe = "~decoder",
      xe = "~filter",
      Re = "~getByIndex",
      Le = "~deleteByIndex",
      me = "~resyncPrune",
      he = Symbol.for("$changes"),
      ue = Symbol.for("$childType"),
      He = Symbol.for("$proxyTarget"),
      Xe = "~onEncodeEnd",
      de = "~reset",
      Ve = "~onDecodeEnd",
      Fe = Symbol.for("$values"),
      Se = "~builder",
      Ze = "~descriptors",
      je = "~__encodeDescriptor",
      Ke = "~encoders",
      ze = "~__numFields",
      We = "~__refTypeFieldIndexes",
      ke = "~__viewFieldIndexes",
      De = "$__fieldIndexesByViewTag",
      Je = "~__unreliableFieldIndexes",
      ve = "~__patchOnlyFieldIndexes",
      pe = "~__fullSyncSkipIndexes",
      Ae = "~__fullStateOnlyFieldIndexes",
      ne = "~__streamFieldIndexes",
      Ue = "~__streamPriorities";
    let we;
    try {
      we = new TextEncoder
    } catch (yq) {}
    const Ee = new ArrayBuffer(8),
      Te = new Int32Array(Ee),
      oe = new Float32Array(Ee),
      ge = new Float64Array(Ee),
      Ge = new BigInt64Array(Ee),
      re = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ee, Pe) {
        for (var Ne = 0, Me = 0, qe = 0, ye = ee.length; qe < ye; qe++)(Ne = ee.charCodeAt(qe)) < 128 ? Me += 1 : Ne < 2048 ? Me += 2 : Ne < 55296 || Ne >= 57344 ? Me += 3 : (qe++, Me += 4);
        return Me
      };

    function Be(ee, Pe, Ne) {
      for (var Me = 0, qe = 0, ye = Pe.length; qe < ye; qe++)(Me = Pe.charCodeAt(qe)) < 128 ? ee[Ne.offset++] = Me : Me < 2048 ? (ee[Ne.offset] = 192 | Me >> 6, ee[Ne.offset + 1] = 128 | 63 & Me, Ne.offset += 2) : Me < 55296 || Me >= 57344 ? (ee[Ne.offset] = 224 | Me >> 12, ee[Ne.offset + 1] = 128 | Me >> 6 & 63, ee[Ne.offset + 2] = 128 | 63 & Me, Ne.offset += 3) : (qe++, Me = 65536 + ((1023 & Me) << 10 | 1023 & Pe.charCodeAt(qe)), ee[Ne.offset] = 240 | Me >> 18, ee[Ne.offset + 1] = 128 | Me >> 12 & 63, ee[Ne.offset + 2] = 128 | Me >> 6 & 63, ee[Ne.offset + 3] = 128 | 63 & Me, Ne.offset += 4)
    }

    function Ce(ee, Pe, Ne) {
      ee[Ne.offset++] = 255 & Pe
    }

    function fe(ee, Pe, Ne) {
      ee[Ne.offset++] = 255 & Pe, ee[Ne.offset++] = Pe >> 8 & 255
    }

    function Ie(ee, Pe, Ne) {
      ee[Ne.offset++] = 255 & Pe, ee[Ne.offset++] = Pe >> 8 & 255
    }

    function ie(ee, Pe, Ne) {
      ee[Ne.offset++] = 255 & Pe, ee[Ne.offset++] = Pe >> 8 & 255, ee[Ne.offset++] = Pe >> 16 & 255, ee[Ne.offset++] = Pe >> 24 & 255
    }

    function Oe(ee, Pe, Ne) {
      const Me = Pe >> 24,
        qe = Pe >> 16,
        ye = Pe >> 8,
        Ye = Pe;
      ee[Ne.offset++] = 255 & Ye, ee[Ne.offset++] = 255 & ye, ee[Ne.offset++] = 255 & qe, ee[Ne.offset++] = 255 & Me
    }

    function ce(ee, Pe, Ne) {
      const Me = Math.floor(Pe / Math.pow(2, 32));
      Oe(ee, Pe >>> 0, Ne), Oe(ee, Me, Ne)
    }

    function ae(ee, Pe, Ne) {
      const Me = Pe / Math.pow(2, 32) | 0;
      Oe(ee, Pe >>> 0, Ne), Oe(ee, Me, Ne)
    }

    function be(ee, Pe, Ne) {
      oe[0] = Pe, ie(ee, Te[0], Ne)
    }

    function eP(ee, Pe, Ne) {
      ge[0] = Pe, ie(ee, Te[0], Ne), ie(ee, Te[1], Ne)
    }
    const PP = {
        int8: Ce,
        uint8: function(ee, Pe, Ne) {
          ee[Ne.offset++] = 255 & Pe
        },
        int16: fe,
        uint16: Ie,
        int32: ie,
        uint32: Oe,
        int64: ce,
        uint64: ae,
        bigint64: function(ee, Pe, Ne) {
          Ge[0] = BigInt.asIntN(64, Pe), ie(ee, Te[0], Ne), ie(ee, Te[1], Ne)
        },
        biguint64: function(ee, Pe, Ne) {
          Ge[0] = BigInt.asIntN(64, Pe), ie(ee, Te[0], Ne), ie(ee, Te[1], Ne)
        },
        float32: be,
        float64: eP,
        boolean: function(ee, Pe, Ne) {
          ee[Ne.offset++] = Pe ? 1 : 0
        },
        string: function(ee, Pe, Ne) {
          Pe || (Pe = "");
          let Me = re(Pe, "utf8"),
            qe = 0;
          if (Me < 32) ee[Ne.offset++] = 160 | Me, qe = 1;
          else if (Me < 256) ee[Ne.offset++] = 217, ee[Ne.offset++] = Me, qe = 2;
          else if (Me < 65536) ee[Ne.offset++] = 218, Ie(ee, Me, Ne), qe = 3;
          else {
            if (!(Me < 4294967296)) throw new Error("String too long");
            ee[Ne.offset++] = 219, Oe(ee, Me, Ne), qe = 5
          }
          return Be(ee, Pe, Ne), qe + Me
        },
        number: function ee(Pe, Ne, Me) {
          return isNaN(Ne) ? ee(Pe, 0, Me) : isFinite(Ne) ? Ne !== (0 | Ne) ? Math.abs(Ne) <= 34028235e31 && (oe[0] = Ne, Math.abs(Math.abs(oe[0]) - Math.abs(Ne)) < 1e-4) ? (Pe[Me.offset++] = 202, be(Pe, Ne, Me), 5) : (Pe[Me.offset++] = 203, eP(Pe, Ne, Me), 9) : Ne >= 0 ? Ne < 128 ? (Pe[Me.offset++] = 255 & Ne, 1) : Ne < 256 ? (Pe[Me.offset++] = 204, Pe[Me.offset++] = 255 & Ne, 2) : Ne < 65536 ? (Pe[Me.offset++] = 205, Ie(Pe, Ne, Me), 3) : Ne < 4294967296 ? (Pe[Me.offset++] = 206, Oe(Pe, Ne, Me), 5) : (Pe[Me.offset++] = 207, ae(Pe, Ne, Me), 9) : Ne >= -32 ? (Pe[Me.offset++] = 224 | Ne + 32, 1) : Ne >= -128 ? (Pe[Me.offset++] = 208, Ce(Pe, Ne, Me), 2) : Ne >= -32768 ? (Pe[Me.offset++] = 209, fe(Pe, Ne, Me), 3) : Ne >= -2147483648 ? (Pe[Me.offset++] = 210, ie(Pe, Ne, Me), 5) : (Pe[Me.offset++] = 211, ce(Pe, Ne, Me), 9) : ee(Pe, Ne > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Me)
        },
        utf8Write: Be,
        utf8Length: re
      },
      NP = new ArrayBuffer(8),
      MP = new Int32Array(NP),
      qP = new Float32Array(NP),
      yP = new Float64Array(NP),
      YP = new BigUint64Array(NP),
      tP = new BigInt64Array(NP);

    function lP(ee, Pe, Ne) {
      Ne > ee.length - Pe.offset && (Ne = ee.length - Pe.offset);
      for (var Me = "", qe = 0, ye = Pe.offset, Ye = Pe.offset + Ne; ye < Ye; ye++) {
        var te = ee[ye];
        if (0 !== (128 & te))
          if (192 !== (224 & te))
            if (224 !== (240 & te)) {
              if (240 !== (248 & te)) {
                console.error("decode.utf8Read(): Invalid byte " + te + " at offset " + ye + ". Skip to end of string: " + (Pe.offset + Ne));
                break
              }(qe = (7 & te) << 18 | (63 & ee[++ye]) << 12 | (63 & ee[++ye]) << 6 | 63 & ee[++ye]) >= 65536 ? (qe -= 65536, Me += String.fromCharCode(55296 + (qe >>> 10), 56320 + (1023 & qe))) : Me += String.fromCharCode(qe)
            } else Me += String.fromCharCode((15 & te) << 12 | (63 & ee[++ye]) << 6 | 63 & ee[++ye]);
        else Me += String.fromCharCode((31 & te) << 6 | 63 & ee[++ye]);
        else Me += String.fromCharCode(te)
      }
      return Pe.offset += Ne, Me
    }

    function sP(ee, Pe) {
      return QP(ee, Pe) << 24 >> 24
    }

    function QP(ee, Pe) {
      return ee[Pe.offset++]
    }

    function xP(ee, Pe) {
      return RP(ee, Pe) << 16 >> 16
    }

    function RP(ee, Pe) {
      return ee[Pe.offset++] | ee[Pe.offset++] << 8
    }

    function LP(ee, Pe) {
      return ee[Pe.offset++] | ee[Pe.offset++] << 8 | ee[Pe.offset++] << 16 | ee[Pe.offset++] << 24
    }

    function mP(ee, Pe) {
      return LP(ee, Pe) >>> 0
    }

    function hP(ee, Pe) {
      return MP[0] = LP(ee, Pe), qP[0]
    }

    function uP(ee, Pe) {
      return MP[0] = LP(ee, Pe), MP[1] = LP(ee, Pe), yP[0]
    }

    function HP(ee, Pe) {
      const Ne = mP(ee, Pe);
      return LP(ee, Pe) * Math.pow(2, 32) + Ne
    }

    function XP(ee, Pe) {
      const Ne = mP(ee, Pe);
      return mP(ee, Pe) * Math.pow(2, 32) + Ne
    }
    const dP = {
        utf8Read: lP,
        int8: sP,
        uint8: QP,
        int16: xP,
        uint16: RP,
        int32: LP,
        uint32: mP,
        float32: hP,
        float64: uP,
        int64: HP,
        uint64: XP,
        bigint64: function(ee, Pe) {
          return MP[0] = LP(ee, Pe), MP[1] = LP(ee, Pe), tP[0]
        },
        biguint64: function(ee, Pe) {
          return MP[0] = LP(ee, Pe), MP[1] = LP(ee, Pe), YP[0]
        },
        boolean: function(ee, Pe) {
          return QP(ee, Pe) > 0
        },
        string: function(ee, Pe) {
          const Ne = ee[Pe.offset++];
          let Me;
          return Ne < 192 ? Me = 31 & Ne : 217 === Ne ? Me = QP(ee, Pe) : 218 === Ne ? Me = RP(ee, Pe) : 219 === Ne && (Me = mP(ee, Pe)), lP(ee, Pe, Me)
        },
        number: function(ee, Pe) {
          const Ne = ee[Pe.offset++];
          return Ne < 128 ? Ne : 202 === Ne ? hP(ee, Pe) : 203 === Ne ? uP(ee, Pe) : 204 === Ne ? QP(ee, Pe) : 205 === Ne ? RP(ee, Pe) : 206 === Ne ? mP(ee, Pe) : 207 === Ne ? XP(ee, Pe) : 208 === Ne ? sP(ee, Pe) : 209 === Ne ? xP(ee, Pe) : 210 === Ne ? LP(ee, Pe) : 211 === Ne ? HP(ee, Pe) : Ne > 223 ? -1 * (255 - Ne + 1) : void 0
        },
        stringCheck: function(ee, Pe) {
          const Ne = ee[Pe.offset];
          return Ne < 192 && Ne > 160 || 217 === Ne || 218 === Ne || 219 === Ne
        }
      },
      VP = {},
      FP = new Map;

    function SP(ee, Pe) {
      Pe.constructor && (Object.prototype.hasOwnProperty.call(Pe, "constructor") && null == Pe.constructor[Symbol.metadata] && ye(Pe.constructor), FP.set(Pe.constructor, ee), VP[ee] = Pe), Pe.encode && (PP[ee] = Pe.encode), Pe.decode && (dP[ee] = Pe.decode)
    }

    function ZP(ee) {
      for (const Pe in ee) SP(Pe, ee[Pe]);
      return ee => VM(ee)
    }
    const jP = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function KP() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function zP(ee) {
      return ee._stream ??= KP()
    }

    function WP(ee, Pe, Ne) {
      0 === Pe.activeViews.size && zP(ee).broadcastPending.add(Ne)
    }

    function kP(ee, Pe, Ne, Me) {
      const ye = ee._stream;
      if (void 0 === ye) return !0;
      let Ye = !1;
      return ye.broadcastPending.delete(Me) ? Ye = !0 : ye.sentBroadcast.delete(Me) && ye.broadcastDeletes.add(Me), Pe.forEachActiveView((ee => {
        const Pe = ye.pendingByView.get(ee.id);
        if (Pe?.has(Me)) return Pe.delete(Me), void(Ye = !0);
        const te = ye.sentByView.get(ee.id);
        if (te?.has(Me)) {
          te.delete(Me);
          let Pe = ee.changes.get(Ne);
          void 0 === Pe && (Pe = new Map, ee.changes.set(Ne, Pe)), Pe.set(Me, qe.DELETE)
        }
      })), Ye
    }

    function DP(ee, Pe) {
      const Ne = ee._stream?.pendingByView;
      if (void 0 === Ne) return !1;
      for (const [Me, qe] of Ne)
        if (qe.size > 0 && void 0 !== Pe.activeViews.get(Me)?.deref()) return !0;
      return !1
    }

    function JP(ee) {
      const Pe = ee._stream;
      return void 0 !== Pe && (Pe.broadcastPending.size > 0 || Pe.broadcastDeletes.size > 0)
    }

    function vP(ee, Pe, Ne) {
      const Me = zP(ee);
      let qe = Me.pendingByView.get(Pe);
      void 0 === qe && (qe = new Set, Me.pendingByView.set(Pe, qe)), qe.add(Ne)
    }

    function pP(ee, Pe) {
      const Ne = ee._stream;
      void 0 !== Ne && (Ne.pendingByView.delete(Pe), Ne.sentByView.delete(Pe), Ne.priorityByView?.delete(Pe))
    }
    const AP = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function nP(ee) {
      if (null == ee || "object" !== typeof ee) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Pe,
        max: Ne
      } = ee;
      if ("number" !== typeof Pe || "number" !== typeof Ne || !(Ne > Pe) || !Number.isFinite(Pe) || !Number.isFinite(Ne)) throw new Error(`t.quantized(): require finite min < max (got min=${Pe}, max=${Ne}).`);
      const Me = ee.bits ?? 16;
      if (8 !== Me && 16 !== Me && 32 !== Me) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Me}).`);
      const qe = ee.mode ?? "clamp";
      if ("clamp" !== qe && "wrap" !== qe) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(qe)}).`);
      const ye = "wrap" === qe,
        Ye = Math.pow(2, Me);
      return {
        min: Pe,
        max: Ne,
        bits: Me,
        wrap: ye,
        wire: AP[Me],
        range: Ne - Pe,
        span: ye ? Ye : Pe === -Ne ? Ye - 2 : Ye - 1
      }
    }

    function UP(ee) {
      return null !== ee && "object" === typeof ee && void 0 !== ee.quantized
    }

    function wP(ee, Pe) {
      if (ee.wrap) {
        if (!Number.isFinite(Pe)) return 0;
        const Ne = ee.range;
        let Me = (Pe - ee.min) % Ne;
        Me < 0 && (Me += Ne);
        const qe = ee.span;
        return Math.floor(Me / Ne * qe + .5) % qe
      }
      if (Pe !== Pe) return 0;
      const Ne = Pe < ee.min ? ee.min : Pe > ee.max ? ee.max : Pe;
      return Math.floor((Ne - ee.min) / ee.range * ee.span + .5)
    }

    function EP(ee, Pe) {
      return ee.min + Pe / ee.span * ee.range
    }

    function TP(ee) {
      const Pe = PP[ee.wire];
      return (Ne, Me, qe) => Pe(Ne, wP(ee, Me), qe)
    }
    class oP {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ee) {
        const Pe = Object.getPrototypeOf(ee);
        if (Pe !== kM) {
          let Ne = oP.inheritedTypes.get(Pe);
          Ne || (Ne = new Set, oP.inheritedTypes.set(Pe, Ne)), Ne.add(ee)
        }
      }
      static cache(ee) {
        let Pe = oP.cachedContexts.get(ee);
        return Pe || (Pe = new oP(ee), oP.cachedContexts.set(ee, Pe)), Pe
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
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ee) && (this.types[Pe] = ee, null == ee[Symbol.metadata] && IP.initialize(ee), this.schemas.set(ee, Pe), !0)
      }
      getTypeId(ee) {
        return this.schemas.get(ee)
      }
      discoverTypes(ee) {
        if (!this.add(ee)) return;
        oP.inheritedTypes.get(ee)?.forEach((ee => {
          this.discoverTypes(ee)
        }));
        let Pe = ee;
        for (;
          (Pe = Object.getPrototypeOf(Pe)) && Pe !== kM && Pe !== Function.prototype;) this.discoverTypes(Pe);
        const Ne = ee[Symbol.metadata];
        (Ne[ke] || Ne[ne]) && (this.hasFilters = !0);
        for (const Me in Ne) {
          const ee = Ne[Me].type;
          if ("string" !== typeof ee && !UP(ee))
            if ("function" === typeof ee) this.discoverTypes(ee);
            else {
              const Pe = Object.values(ee)[0];
              if ("string" === typeof Pe) continue;
              this.discoverTypes(Pe)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function gP(ee) {
      const Pe = rP(ee);
      return Pe ? {
        complexTypeKlass: VP[Pe],
        childType: ee[Pe]
      } : {
        complexTypeKlass: !1,
        childType: ee
      }
    }

    function GP(ee, Pe) {
      const Ne = BP(ee),
        Me = rP(Ne),
        qe = Me && rP(Ne[Me]);
      if (qe) throw new Error(`${Pe?`${Pe}: `:""}@colyseus/schema: nested collections are not supported ("${Me}" of "${qe}"). Collections can only hold primitive types or Schema classes, wrap the inner ${qe} in a Schema class.`);
      return Ne
    }

    function rP(ee) {
      return "object" === typeof ee && null !== ee ? Object.keys(ee).find((ee => void 0 !== VP[ee])) : void 0
    }

    function BP(ee) {
      if ("object" !== typeof ee || null === ee) return ee;
      if (Array.isArray(ee)) return {
        array: BP(ee[0])
      };
      const Pe = function(ee) {
        const Pe = Object.keys(ee),
          Ne = Pe.filter((ee => /\d+/.test(ee)));
        if (Ne.length > 0 && Ne.length === Pe.length / 2 && ee[ee[Ne[0]]] == Ne[0]) return "number";
        if (Pe.length > 0 && Pe.every((Pe => ee[Pe] === Pe))) return "string"
      }(ee);
      if (Pe) return Pe;
      if (UP(ee)) return "string" === typeof ee.quantized.wire ? ee : {
        quantized: nP(ee.quantized)
      };
      if (void 0 !== ee.type) return BP(ee.type);
      const Ne = rP(ee);
      return Ne && (ee[Ne] = BP(ee[Ne])), ee
    }
    const CP = [We, Je, ve, pe, Ae, ne, Ke];

    function fP(ee, Pe, Ne) {
      ee[Pe] || Object.defineProperty(ee, Pe, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ee[Pe].push(Ne)
    }
    const IP = {
        addField(ee, Pe, Ne, Me, qe) {
          if (Pe >= 63) throw new Error(`Can't define field '${Ne}'.\nSchema instances may only have up to 63 fields.`);
          ee[Pe] = Object.assign(ee[Pe] || {}, {
            type: Me,
            index: Pe,
            name: Ne
          }), Object.defineProperty(ee, Ze, {
            value: ee[Ze] || {},
            enumerable: !1,
            configurable: !0
          }), ee[Ze][Ne] = qe || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ee, ze, {
            value: Pe,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ee, Ne, {
            value: Pe,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ee[Pe].type || UP(ee[Pe].type) || (void 0 === ee[We] && Object.defineProperty(ee, We, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ee[We].push(Pe));
          const ye = ee[Pe].type;
          if (ye && "object" === typeof ye && void 0 !== ye.stream) {
            if (void 0 !== ye.array) throw new Error(jP);
            ee[Pe].stream = !0, ee[ne] || Object.defineProperty(ee, ne, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ee[ne].includes(Pe) || ee[ne].push(Pe);
            const qe = Me?.priority;
            "function" === typeof qe && IP.setStreamPriority(ee, Ne, qe)
          }
        },
        setTag(ee, Pe, Ne) {
          const Me = ee[Pe];
          if (ee[Me].tag = Ne, ee[ke] || (Object.defineProperty(ee, ke, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ee, De, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ee[ke].push(Me), Ne < 0) ee[De][Ne] || (ee[De][Ne] = []), ee[De][Ne].push(Me);
          else
            for (let qe = Ne; qe > 0; qe &= qe - 1) {
              const Pe = qe & -qe;
              ee[De][Pe] || (ee[De][Pe] = []), ee[De][Pe].push(Me)
            }
        },
        setUnreliable(ee, Pe) {
          const Ne = ee[Pe];
          if ("string" !== typeof ee[Ne].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Pe}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ee[Ne].unreliable = !0, ee[Je] || Object.defineProperty(ee, Je, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Je].push(Ne)
        },
        setPatchOnly(ee, Pe) {
          const Ne = ee[Pe];
          if (ee[Ne].fullStateOnly) throw new Error(`field "${Pe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[Ne].patchOnly = !0, fP(ee, ve, Ne), fP(ee, pe, Ne)
        },
        setDeprecated(ee, Pe) {
          const Ne = ee[Pe];
          ee[Ne].deprecated = !0, fP(ee, pe, Ne), Object.defineProperty(ee, Ne, {
            value: ee[Ne],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ee, Pe) {
          const Ne = ee[Pe];
          if (ee[Ne].patchOnly) throw new Error(`field "${Pe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ee[Ne].fullStateOnly = !0, fP(ee, Ae, Ne)
        },
        setStream(ee, Pe) {
          const Ne = ee[Pe];
          ee[Ne].stream = !0, ee[ne] || Object.defineProperty(ee, ne, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[ne].push(Ne)
        },
        setStreamPriority(ee, Pe, Ne) {
          const Me = ee[Pe];
          ee[Ue] || Object.defineProperty(ee, Ue, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ee[Ue][Me] = Ne
        },
        getStreamPriority: (ee, Pe) => ee?.[Ue]?.[Pe],
        defineField(ee, Pe, Ne, Me, qe) {
          const ye = GP(qe, `${ee.name}.${Me}`),
            {
              complexTypeKlass: Ye,
              childType: te
            } = gP(ye);
          IP.addField(Pe, Ne, Me, ye, SM(Me, Ne, te, Ye)), Pe[Ze][Me] && Object.defineProperty(ee.prototype, Me, Pe[Ze][Me]), ("string" === typeof ye || UP(ye)) && (Pe[Ke] || Object.defineProperty(Pe, Ke, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Pe[Ke][Ne] = "string" === typeof ye ? PP[ye] : TP(ye.quantized))
        },
        setFields(ee, Pe) {
          const Ne = ee.prototype.constructor;
          oP.register(Ne);
          const Me = Object.getPrototypeOf(Ne),
            qe = Me && Me[Symbol.metadata],
            ye = IP.initialize(Ne);
          Ne[le] || (Ne[le] = kM[le]), Ne[se] || (Ne[se] = kM[se]), Ne[Qe] || (Ne[Qe] = kM[Qe]), Ne.prototype.toJSON || (Ne.prototype.toJSON = kM.prototype.toJSON);
          let Ye = ye[ze] ?? (qe && qe[ze]) ?? -1;
          Ye++, ye[Ke] || Object.defineProperty(ye, Ke, {
            value: qe?.[Ke] ? [...qe[Ke]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const te in Pe) {
            if (void 0 !== ye[te]) throw new Error(`@colyseus/schema: Duplicate '${te}' definition on '${Ne.name||"(anonymous)"}'.`);
            IP.defineField(Ne, ye, Ye, te, Pe[te]), Ye++
          }
          return ee
        },
        isDeprecated: (ee, Pe) => !0 === ee[Pe].deprecated,
        initialize(ee) {
          const Pe = Object.getPrototypeOf(ee),
            Ne = Pe[Symbol.metadata];
          let Me = ee[Symbol.metadata] ?? Object.create(null);
          if (Pe !== kM && Me === Ne && (Me = Object.create(null), Ne)) {
            Object.setPrototypeOf(Me, Ne), Object.defineProperty(Me, ze, {
              value: Ne[ze],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Ne[ke] && (Object.defineProperty(Me, ke, {
              value: [...Ne[ke]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Me, De, {
              value: {
                ...Ne[De]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ee of CP) {
              const Pe = Ne[ee];
              void 0 !== Pe && Object.defineProperty(Me, ee, {
                value: [...Pe],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Me, Ze, {
              value: {
                ...Ne[Ze]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ee, Symbol.metadata, {
            value: Me,
            writable: !1,
            configurable: !0
          }), Me
        },
        isValidInstance: ee => ee.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ee.constructor[Symbol.metadata], ze),
        getFields(ee) {
          const Pe = ee[Symbol.metadata],
            Ne = {};
          for (let Me = 0; Me <= Pe[ze]; Me++) Ne[Pe[Me].name] = Pe[Me].type;
          return Ne
        },
        hasViewTagAtIndex: (ee, Pe) => ee?.[ke]?.includes(Pe),
        hasUnreliableAtIndex: (ee, Pe) => ee?.[Je]?.includes(Pe),
        hasPatchOnlyAtIndex: (ee, Pe) => ee?.[ve]?.includes(Pe),
        hasFullStateOnlyAtIndex: (ee, Pe) => ee?.[Ae]?.includes(Pe),
        hasStreamAtIndex: (ee, Pe) => ee?.[ne]?.includes(Pe)
      },
      iP = (ee, Pe, Ne) => ee(Pe, Ne);
    class OP {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ee) {
        this.ops = new Uint8Array(Math.max(ee + 1, 1))
      }
      record(ee, Pe) {
        const Ne = this.ops[ee];
        0 === Ne ? this.ops[ee] = Pe : (Ne === qe.DELETE || Ne === qe.ADD && Pe === qe.DELETE_AND_ADD) && (this.ops[ee] = qe.DELETE_AND_ADD), ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordDelete(ee, Pe) {
        this.ops[ee] = Pe, ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      recordRaw(ee, Pe) {
        this.record(ee, Pe)
      }
      operationAt(ee) {
        const Pe = this.ops[ee];
        return 0 === Pe ? void 0 : Pe
      }
      setOperationAt(ee, Pe) {
        this.ops[ee] = Pe
      }
      forEach(ee) {
        this.forEachWithCtx(ee, iP)
      }
      forEachWithCtx(ee, Pe) {
        let Ne = this.dirtyLow,
          Me = this.dirtyHigh;
        const qe = this.ops;
        for (; 0 !== Ne;) {
          const Me = Ne & -Ne,
            ye = 31 - Math.clz32(Me);
          Ne ^= Me, Pe(ee, ye, qe[ye])
        }
        for (; 0 !== Me;) {
          const Ne = Me & -Me,
            ye = 31 - Math.clz32(Ne) + 32;
          Me ^= Ne, Pe(ee, ye, qe[ye])
        }
      }
      size() {
        return aP(this.dirtyLow) + aP(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class cP {
      rD = new Map;
      pureOps = [];
      record(ee, Pe) {
        const Ne = this.rD.get(ee);
        void 0 === Ne ? this.rD.set(ee, Pe) : (Ne === qe.DELETE || Ne === qe.ADD && Pe === qe.DELETE_AND_ADD) && this.rD.set(ee, qe.DELETE_AND_ADD)
      }
      recordDelete(ee, Pe) {
        this.rD.set(ee, Pe)
      }
      recordRaw(ee, Pe) {
        this.rD.set(ee, Pe)
      }
      recordPure(ee) {
        this.pureOps.push([this.rD.size, ee])
      }
      operationAt(ee) {
        return this.rD.get(ee)
      }
      setOperationAt(ee, Pe) {
        this.rD.has(ee) && this.rD.set(ee, Pe)
      }
      forEach(ee) {
        this.forEachWithCtx(ee, iP)
      }
      forEachWithCtx(ee, Pe) {
        const Ne = this.pureOps;
        if (Ne.length > 0) {
          let Me = 0,
            qe = 0;
          for (const [ye, Ye] of this.rD) {
            for (; Me < Ne.length && Ne[Me][0] <= qe;) {
              const qe = Ne[Me++][1];
              Pe(ee, -qe, qe)
            }
            Pe(ee, ye, Ye), qe++
          }
          for (; Me < Ne.length;) {
            const qe = Ne[Me++][1];
            Pe(ee, -qe, qe)
          }
        } else
          for (const [Me, qe] of this.rD) Pe(ee, Me, qe)
      }
      size() {
        return this.rD.size + this.pureOps.length
      }
      has() {
        return this.rD.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.rD.clear(), this.pureOps.length = 0
      }
      shift(ee) {
        const Pe = new Map;
        for (const [Ne, Me] of this.rD) Pe.set(Ne + ee, Me);
        this.rD = Pe
      }
    }

    function aP(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }

    function bP(ee) {
      if (void 0 === ee) return 0;
      let Pe = 0;
      for (let Ne = 0, Me = ee.length; Ne < Me; Ne++) {
        const Me = ee[Ne];
        Me < 32 && (Pe |= 1 << Me)
      }
      return Pe
    }

    function eN(ee) {
      const Pe = ee.constructor;
      if (Object.prototype.hasOwnProperty.call(Pe, je)) return Pe[je];
      const Ne = Pe[Symbol.metadata],
        Me = IP.isValidInstance(ee),
        qe = (Ne?.[ke]?.length ?? 0) > 0,
        ye = function(ee) {
          const Pe = [],
            Ne = [],
            Me = [],
            qe = [],
            ye = ee?.[ze];
          if (void 0 === ye) return {
            names: Pe,
            types: Ne,
            tags: Me,
            encoders: qe
          };
          const Ye = ee[Ke];
          for (let te = 0; te <= ye; te++) {
            const ye = ee[te];
            void 0 !== ye ? (Pe[te] = ye.name, Ne[te] = ye.type, Me[te] = ye.tag, qe[te] = Ye?.[te]) : (Pe[te] = void 0, Ne[te] = void 0, Me[te] = void 0, qe[te] = void 0)
          }
          return {
            names: Pe,
            types: Ne,
            tags: Me,
            encoders: qe
          }
        }(Ne),
        Ye = Me && !qe ? void 0 : Pe[xe],
        te = {
          encoder: Pe[se],
          filter: Ye,
          metadata: Ne,
          isSchema: Me,
          filterBitmask: Me ? bP(Ne?.[ke]) : 0,
          hasAnyFullStateOnly: (Ne?.[Ae]?.length ?? 0) > 0,
          hasAnyUnreliable: (Ne?.[Je]?.length ?? 0) > 0,
          hasAnyStream: (Ne?.[ne]?.length ?? 0) > 0,
          hasAnyView: qe,
          fullStateOnlyBitmask: bP(Ne?.[Ae]),
          unreliableBitmask: bP(Ne?.[Je]),
          streamBitmask: bP(Ne?.[ne]),
          names: ye.names,
          types: ye.types,
          tags: ye.tags,
          encoders: ye.encoders
        };
      return Object.defineProperty(Pe, je, {
        value: te,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), te
    }

    function PN(ee, Pe) {
      if (void 0 !== ee.parentRef && Pe(ee.parentRef, ee._parentIndex)) return !0;
      for (let Ne = ee.extraParents; void 0 !== Ne; Ne = Ne.next)
        if (Pe(Ne.ref, Ne.index)) return !0;
      return !1
    }
    const NN = (ee, Pe) => {
        ee.isFieldUnreliable(Pe) ? ee.ensureUnreliableRecorder().record(Pe, qe.ADD) : ee.record(Pe, qe.ADD)
      },
      MN = (ee, Pe) => ee(Pe);

    function qN(ee, Pe, Ne) {
      const Me = ee.refTarget;
      if (void 0 !== Me[ue]) {
        if (ee.isPatchOnly) return;
        if (Array.isArray(Me.items)) {
          const ee = Me.items;
          for (let Me = 0, qe = ee.length; Me < qe; Me++) void 0 !== ee[Me] && Ne(Pe, Me)
        } else if (void 0 !== Me.journal)
          for (const [ee, qe] of Me.journal.keyByIndex) Me.$items.has(qe) && Ne(Pe, ee);
        else if (void 0 !== Me.$items)
          for (const ee of Me.$items.keys()) Ne(Pe, ee)
      } else {
        const qe = ee.metadata;
        if (!qe) return;
        const ye = qe[ze] ?? -1,
          Ye = qe[pe],
          te = ee.encDescriptor.names;
        for (let ee = 0; ee <= ye; ee++) {
          const qe = te[ee];
          if (void 0 === qe) continue;
          if (Ye && Ye.includes(ee)) continue;
          const ye = Me[qe];
          void 0 !== ye && null !== ye && Ne(Pe, ee)
        }
      }
    }

    function yN(ee, Pe, Ne, Me) {
      ! function(ee, Pe, Ne) {
        if (!Pe) return;
        const Me = Pe[he],
          qe = !Me._isSchema;
        let ye;
        qe ? (Pe = Me.parent, Ne = Me.parentIndex, ye = Pe?.[he].metadata) : ye = Me.metadata;
        const Ye = (ye?.[ve]?.includes(Ne) ? jN : 0) | (ye?.[Ae]?.includes(Ne) ? KN : 0),
          te = Me.flags & kN | Ye,
          le = ee.flags;
        ee.flags = le | te;
        te & ~le & KN && (ee.reset(), ee.unreliableRecorder?.reset());
        const se = ee.root?.types;
        if (!se?.hasFilters) return;
        const Qe = ye?.[ke]?.includes(Ne) ?? !1,
          xe = ye?.[ne]?.includes(Ne) ?? !1,
          Re = Me.isFiltered || Qe || xe;
        if (ee.isFiltered = Re, xe && !qe) {
          ee.isStreamCollection = !0;
          const Pe = zP(ee.ref);
          if (void 0 === Pe.priority) {
            const ee = IP.getStreamPriority(ye, Ne);
            void 0 !== ee && (Pe.priority = ee)
          }
          ee.root?.registerStream(ee.ref)
        }
        if (Re) {
          const Pe = tN(ee);
          ee.isVisibilitySharedWithParent = Me.isFiltered && Pe && !xe && (!Qe || qe && ye[Ne].tag !== mM)
        }
      }(ee, Pe, Ne), ee.isFullStateOnly || (ee.has() && ee.root?.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && ee.root?.enqueueUnreliable(ee), ee.has() || ee.unreliableRecorder?.has() || ee.root?.enqueueChangeTree(ee))
    }

    function YN(ee) {
      const Pe = ee.pendingFilterRefresh;
      for (let Ne = 0; Ne < Pe.length; Ne++) {
        const ee = Pe[Ne];
        0 !== (ee.flags & WN) && lN(ee)
      }
      Pe.length = 0
    }

    function tN(ee) {
      return ee._isSchema || "string" !== typeof ee.refTarget[ue]
    }

    function lN(ee) {
      ee.flags &= ~WN;
      const Pe = ee.root;
      if (void 0 === Pe || void 0 === ee.parentRef) return;
      const Ne = tN(ee);
      let Me = LN(ee, ee.parentRef, ee._parentIndex, Ne);
      for (let ye = ee.extraParents; void 0 !== ye && Me !== RN; ye = ye.next) Me |= LN(ee, ye.ref, ye.index, Ne);
      if (0 === Me) return;
      ee.isVisibilitySharedWithParent = 0 !== (Me & xN);
      const qe = 0 === (Me & QN);
      qe !== ee.isFiltered && (ee.isFiltered = qe, qe || ee.isFullStateOnly || (ee.forEachLiveWithCtx(ee, NN), ee.has() && Pe.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && Pe.enqueueUnreliable(ee)), ee.forEachChildWithCtx(ee, mN))
    }
    const sN = 1,
      QN = 2,
      xN = 4,
      RN = sN | QN | xN;

    function LN(ee, Pe, Ne, Me) {
      const qe = Pe[he];
      if (qe.root !== ee.root || ! function(ee, Pe, Ne) {
          const Me = Pe.refTarget;
          if (Pe.isArray) {
            const Pe = Me.items,
              qe = Pe[Ne];
            if (void 0 !== qe && qe[he] === ee) return !0;
            for (let Ne = 0, Me = Pe.length; Ne < Me; Ne++) {
              const Me = Pe[Ne];
              if (void 0 !== Me && Me[he] === ee) return !0
            }
            return !1
          }
          const qe = Pe.getValue(Ne);
          return void 0 !== qe && qe[he] === ee
        }(ee, qe, Ne)) return 0;
      qe.flags & WN && lN(qe);
      let ye = sN;
      if (qe._isSchema) {
        void 0 !== qe.encDescriptor.tags[Ne] || qe.isFieldStream(Ne) || (qe.isFiltered ? Me && (ye |= xN) : ye |= QN)
      } else if (qe.isFiltered) {
        if (Me && !qe.isStreamCollection) {
          const ee = qe.parent?.[he];
          (ee?._isSchema ? ee.encDescriptor.tags[qe.parentIndex] : void 0) !== mM && (ye |= xN)
        }
      } else ye |= QN;
      return ye
    }
    const mN = (ee, Pe, Ne) => {
      lN(Pe)
    };

    function hN(ee, Pe, Ne, Me) {
      if (ee.addParent(Pe, Me), !Ne) return;
      const qe = Ne.add(ee);
      Ne !== ee.root && (ee.root = Ne, yN(ee, Pe, Me));
      const ye = Pe?.[he];
      if (void 0 !== ye && void 0 !== ye.subscribedViews && void 0 !== Pe[ue] && function(ee, Pe, Ne, Me) {
          const qe = ee.subscribedViews;
          if (void 0 === qe) return;
          const ye = ee.isStreamCollection,
            Ye = ye ? ee.ref : void 0,
            te = ye ? void 0 : Ne[he];
          for (let le = 0, se = qe.length; le < se; le++) {
            let ee = qe[le];
            for (; 0 !== ee;) {
              const Ne = ee & -ee;
              ee ^= Ne;
              const se = 32 * le + (31 - Math.clz32(Ne)),
                Qe = Me.activeViews.get(se),
                xe = Qe?.deref();
              void 0 !== xe ? ye ? vP(Ye, se, Pe) : void 0 !== te && xe.markVisible(te) : qe[le] &= ~Ne
            }
          }
        }(ye, Me, ee.ref, Ne), qe) {
        let Pe = dN[VN];
        void 0 === Pe && (Pe = {
          parentRef: void 0,
          root: void 0
        }, dN[VN] = Pe), Pe.parentRef = ee.ref, Pe.root = Ne, VN++, HN(ee, Pe, FN), VN--
      }
    }

    function uN(ee, Pe, Ne) {
      ee(Pe, Ne)
    }

    function HN(ee, Pe, Ne) {
      const Me = ee.refTarget;
      if (Me[ue]) {
        if ("string" !== typeof Me[ue]) {
          const ee = Me.items;
          if (void 0 !== ee)
            for (let Me = 0, qe = ee.length; Me < qe; Me++) {
              const qe = ee[Me];
              qe && Ne(Pe, qe[he], Me)
            } else {
              const ee = Me.$items,
                qe = Me._collectionIndexes;
              for (const Me of ee.keys()) {
                const ye = ee.get(Me);
                ye && Ne(Pe, ye[he], qe?.[Me] ?? Me)
              }
            }
        }
      } else {
        const qe = ee.metadata,
          ye = qe?.[We];
        if (!ye) return;
        const Ye = ee.encDescriptor.names;
        for (let ee = 0, te = ye.length; ee < te; ee++) {
          const qe = ye[ee],
            te = Me[Ye[qe]];
          te && Ne(Pe, te[he], qe)
        }
      }
    }

    function XN(ee, Pe, Ne) {
      Pe.root !== ee ? Pe.setRoot(ee) : ee.add(Pe)
    }
    const dN = [];
    let VN = 0;

    function FN(ee, Pe, Ne) {
      if (Pe.root === ee.root) return ee.root.add(Pe), void ee.root.moveNextToParent(Pe);
      Pe.setParent(ee.parentRef, ee.root, Ne)
    }

    function SN(ee, Pe, Ne) {
      const Me = (3 & Ne) << 3;
      return Ne < 4 ? ee >>> Me & 255 : Pe >>> Me & 255
    }
    const ZN = (ee, Pe, Ne) => ee(Pe, Ne);
    const jN = 16,
      KN = 32,
      zN = 128,
      WN = 256,
      kN = jN | KN;
    class DN {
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
        return 0 !== (this.flags & jN)
      }
      set isPatchOnly(ee) {
        this.flags = ee ? this.flags | jN : this.flags & ~jN
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & KN)
      }
      set isFullStateOnly(ee) {
        this.flags = ee ? this.flags | KN : this.flags & ~KN
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ee) {
        this.flags = ee ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & zN)
      }
      set needsRestage(ee) {
        this.flags = ee ? this.flags | zN : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new OP(this.metadata?.[ze] ?? 0) : new cP), this.unreliableRecorder
      }
      isFieldUnreliable(ee) {
        const Pe = this.encDescriptor;
        return !!Pe.hasAnyUnreliable && (ee < 32 ? 0 !== (Pe.unreliableBitmask & 1 << ee) : IP.hasUnreliableAtIndex(this.metadata, ee))
      }
      isFieldFullStateOnly(ee) {
        if (this.isFullStateOnly) return !0;
        const Pe = this.encDescriptor;
        return !!Pe.hasAnyFullStateOnly && (ee < 32 ? 0 !== (Pe.fullStateOnlyBitmask & 1 << ee) : IP.hasFullStateOnlyAtIndex(this.metadata, ee))
      }
      isFieldStream(ee) {
        const Pe = this.encDescriptor;
        return !!Pe.hasAnyStream && (ee < 32 ? 0 !== (Pe.streamBitmask & 1 << ee) : IP.hasStreamAtIndex(this.metadata, ee))
      }
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        this.ref = ee, this.refTarget = Pe;
        const Ne = eN(ee);
        this.encDescriptor = Ne, this.metadata = Ne.metadata;
        const Me = Ne.isSchema;
        if (this._isSchema = Me, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Me) {
          const ee = this.metadata?.[ze] ?? 0;
          ee > 7 && (this.ops = new Uint8Array(ee + 1))
        } else this.collDirty = new Map
      }
      _opAt(ee) {
        const Pe = this.ops;
        if (void 0 !== Pe) return Pe[ee];
        const Ne = (3 & ee) << 3;
        return ee < 4 ? this.opsLow >>> Ne & 255 : this.opsHigh >>> Ne & 255
      }
      _opPut(ee, Pe) {
        const Ne = this.ops;
        if (void 0 !== Ne) return void(Ne[ee] = Pe);
        const Me = (3 & ee) << 3,
          qe = ~(255 << Me);
        ee < 4 ? this.opsLow = this.opsLow & qe | Pe << Me : this.opsHigh = this.opsHigh & qe | Pe << Me
      }
      _markDirty(ee) {
        ee < 32 ? this.dirtyLow |= 1 << ee : this.dirtyHigh |= 1 << ee - 32
      }
      record(ee, Pe) {
        if (this._isSchema) {
          const Ne = this._opAt(ee);
          0 === Ne ? this._opPut(ee, Pe) : (Ne === qe.DELETE || Ne === qe.ADD && Pe === qe.DELETE_AND_ADD) && this._opPut(ee, qe.DELETE_AND_ADD), this._markDirty(ee)
        } else {
          const Ne = this.collDirty,
            Me = Ne.get(ee);
          let ye;
          ye = void 0 === Me ? Pe : Me === qe.DELETE || Me === qe.ADD && Pe === qe.DELETE_AND_ADD ? qe.DELETE_AND_ADD : Me, Ne.set(ee, ye)
        }
      }
      recordDelete(ee, Pe) {
        this._isSchema ? (this._opPut(ee, Pe), this._markDirty(ee)) : this.collDirty.set(ee, Pe)
      }
      recordRaw(ee, Pe) {
        this._isSchema ? (this._opPut(ee, Pe), this._markDirty(ee)) : this.collDirty.set(ee, Pe)
      }
      recordPure(ee) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ee])
      }
      operationAt(ee) {
        if (this._isSchema) {
          const Pe = this._opAt(ee);
          return 0 === Pe ? void 0 : Pe
        }
        return this.collDirty.get(ee)
      }
      setOperationAt(ee, Pe) {
        if (this._isSchema) this._opPut(ee, Pe);
        else {
          const Ne = this.collDirty;
          Ne.has(ee) && Ne.set(ee, Pe)
        }
      }
      forEach(ee) {
        this.forEachWithCtx(ee, ZN)
      }
      forEachWithCtx(ee, Pe) {
        if (this._isSchema) {
          let Ne = this.dirtyLow,
            Me = this.dirtyHigh;
          const qe = this.ops;
          if (void 0 !== qe) {
            for (; 0 !== Ne;) {
              const Me = Ne & -Ne,
                ye = 31 - Math.clz32(Me);
              Ne ^= Me, Pe(ee, ye, qe[ye])
            }
            for (; 0 !== Me;) {
              const Ne = Me & -Me,
                ye = 31 - Math.clz32(Ne) + 32;
              Me ^= Ne, Pe(ee, ye, qe[ye])
            }
          } else {
            const Me = this.opsLow,
              qe = this.opsHigh;
            for (; 0 !== Ne;) {
              const ye = Ne & -Ne,
                Ye = 31 - Math.clz32(ye);
              Ne ^= ye, Pe(ee, Ye, SN(Me, qe, Ye))
            }
          }
          return
        }
        const Ne = this.collDirty,
          Me = this.collPureOps;
        if (void 0 !== Me && Me.length > 0) {
          let qe = 0,
            ye = 0;
          for (const [Ye, te] of Ne) {
            for (; qe < Me.length && Me[qe][0] <= ye;) {
              const Ne = Me[qe++][1];
              Pe(ee, -Ne, Ne)
            }
            Pe(ee, Ye, te), ye++
          }
          for (; qe < Me.length;) {
            const Ne = Me[qe++][1];
            Pe(ee, -Ne, Ne)
          }
        } else
          for (const [qe, ye] of Ne) Pe(ee, qe, ye)
      }
      size() {
        return this._isSchema ? aP(this.dirtyLow) + aP(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ee, Pe) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Ne = this.collDirty,
          Me = new Map,
          ye = !this.paused && !this.isFullStateOnly;
        if (ee > 0)
          for (const [qe, Ye] of Ne) qe < ee && Me.set(qe, Ye);
        if (ye)
          for (let Ye = 0; Ye < Pe; Ye++) Me.set(ee + Ye, qe.ADD);
        for (const [qe, Ye] of Ne) qe >= ee && Me.set(qe + Pe, Ye);
        this.collDirty = Me, ye && this.root?.enqueueChangeTree(this)
      }
      removeAt(ee, Pe) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Ne = this.collDirty,
          Me = ee + Pe;
        let qe = !1;
        for (const Ye of Ne.keys())
          if (Ye >= Me) {
            qe = !0;
            break
          } if (!qe) {
          for (let Pe = ee; Pe < Me; Pe++) Ne.delete(Pe);
          return
        }
        const ye = new Map;
        for (const [Ye, te] of Ne) Ye < ee ? ye.set(Ye, te) : Ye >= Me && ye.set(Ye - Pe, te);
        this.collDirty = ye
      }
      unshift(ee) {
        this.insertAt(0, ee)
      }
      setRoot(ee) {
        ! function(ee, Pe) {
          ee.root = Pe;
          const Ne = Pe.add(ee);
          yN(ee, ee.parent, ee.parentIndex), Ne && HN(ee, Pe, XN)
        }(this, ee)
      }
      setParent(ee, Pe, Ne) {
        hN(this, ee, Pe, Ne)
      }
      forEachChild(ee) {
        HN(this, ee, uN)
      }
      forEachChildWithCtx(ee, Pe) {
        HN(this, ee, Pe)
      }
      forEachLive(ee) {
        qN(this, ee, MN)
      }
      forEachLiveWithCtx(ee, Pe) {
        qN(this, ee, Pe)
      }
      operation(ee) {
        this.paused || this.isFullStateOnly || (this.recordPure(ee), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ee, Pe, Ne) {
        if (!this.paused && !this.isFieldFullStateOnly(ee)) {
          if (this.isFieldUnreliable(ee) && !this.isNew) {
            const Me = this.ensureUnreliableRecorder();
            return Ne ? Me.recordRaw(ee, Pe) : Me.record(ee, Pe), void this.root?.enqueueUnreliable(this)
          }
          Ne ? this.recordRaw(ee, Pe) : this.record(ee, Pe), this.root?.enqueueChangeTree(this)
        }
      }
      change(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe.ADD;
        this._routeAndRecord(ee, Pe, !1)
      }
      indexedOperation(ee, Pe) {
        this._routeAndRecord(ee, Pe, !0)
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
        const Pe = this.paused;
        this.paused = !0;
        try {
          return ee()
        } finally {
          this.paused = Pe
        }
      }
      markDirty(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe.ADD;
        const Ne = this.paused;
        this.paused = !1;
        try {
          this.change(ee, Pe)
        } finally {
          this.paused = Ne
        }
      }
      getValue(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Re](ee, Pe)
      }
      delete(ee, Pe) {
        if (void 0 === ee) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ee}'`)
          } catch (yq) {
            console.warn(yq)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ee)) return this.getValue(ee);
        const Ne = this.isFieldUnreliable(ee) && !this.isNew;
        Ne ? this.ensureUnreliableRecorder().recordDelete(ee, Pe ?? qe.DELETE) : this.recordDelete(ee, Pe ?? qe.DELETE);
        const Me = this.getValue(ee);
        return Me && Me[he] && this.root?.remove(Me[he]), Ne ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Me
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Xe]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Xe]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Xe]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ee = ee => {
          if (ee < 0) return;
          const Pe = this.getValue(ee);
          Pe && Pe[he] && Pe[he].discardAll()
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
      addParent(ee, Pe) {
        ! function(ee, Pe, Ne) {
          if (ee.parentRef) {
            if (ee.parentRef[he] === Pe[he]) return void(ee._parentIndex = Ne);
            if (PN(ee, ((ee, Ne) => ee[he] === Pe[he]))) return void(ee._parentIndex = Ne)
          }
          void 0 === ee.parentRef ? (ee.parentRef = Pe, ee._parentIndex = Ne) : (ee.extraParents = {
            ref: ee.parentRef,
            index: ee._parentIndex,
            next: ee.extraParents
          }, ee.parentRef = Pe, ee._parentIndex = Ne)
        }(this, ee, Pe)
      }
      setParentIndex(ee, Pe) {
        ! function(ee, Pe, Ne) {
          if (void 0 !== ee.extraParents)
            if (ee.parentRef[he] !== Pe[he]) {
              for (let Me = ee.extraParents; void 0 !== Me; Me = Me.next)
                if (Me.ref[he] === Pe[he]) return void(Me.index = Ne)
            } else ee._parentIndex = Ne;
          else ee._parentIndex = Ne
        }(this, ee, Pe)
      }
      removeParent() {
        return function(ee, Pe) {
          if (ee.parentRef && ee.parentRef[he] === Pe[he]) return ee.extraParents ? (ee.parentRef = ee.extraParents.ref, ee._parentIndex = ee.extraParents.index, ee.extraParents = ee.extraParents.next) : (ee.parentRef = void 0, ee._parentIndex = void 0), !0;
          let Ne = ee.extraParents,
            Me = null;
          for (; Ne;) {
            if (Ne.ref[he] === Pe[he]) return Me ? Me.next = Ne.next : ee.extraParents = Ne.next, !0;
            Me = Ne, Ne = Ne.next
          }
          return void 0 === ee.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ee) {
        return function(ee, Pe) {
          if (void 0 !== ee.parentRef && Pe(ee.parentRef, ee._parentIndex)) return {
            ref: ee.parentRef,
            index: ee._parentIndex
          };
          for (let Ne = ee.extraParents; void 0 !== Ne; Ne = Ne.next)
            if (Pe(Ne.ref, Ne.index)) return {
              ref: Ne.ref,
              index: Ne.index
            }
        }(this, ee)
      }
      hasParent(ee) {
        return PN(this, ee)
      }
      indexInParent(ee) {
        return function(ee, Pe) {
          if (ee.parentRef && ee.parentRef[he] === Pe[he]) return ee._parentIndex;
          for (let Ne = ee.extraParents; void 0 !== Ne; Ne = Ne.next)
            if (Ne.ref[he] === Pe[he]) return Ne.index
        }(this, ee)
      }
      getAllParents() {
        return function(ee) {
          const Pe = [];
          ee.parentRef && Pe.push({
            ref: ee.parentRef,
            index: ee._parentIndex
          });
          let Ne = ee.extraParents;
          for (; Ne;) Pe.push({
            ref: Ne.ref,
            index: Ne.index
          }), Ne = Ne.next;
          return Pe
        }(this)
      }
    }
    class JN {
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
        const Pe = this.ref;
        if (Pe[ue]) {
          if ("string" !== typeof Pe[ue])
            for (const [Ne, Me] of Pe.entries()) Me && ee(Me[he], Pe._collectionIndexes?.[Ne] ?? Ne);
          return
        }
        const Ne = Pe.constructor,
          Me = Ne?.[Symbol.metadata];
        if (!Me) return;
        const qe = Me[We] ?? [];
        for (let ye = 0; ye < qe.length; ye++) {
          const Ne = qe[ye],
            Ye = Pe[Me[Ne].name];
          Ye && ee(Ye[he], Ne)
        }
      }
      forEachChildWithCtx(ee, Pe) {
        this.forEachChild(((Ne, Me) => Pe(ee, Ne, Me)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function vN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      var Ne;
      Object.defineProperty(ee, he, {
        value: (Ne = Pe, new JN(Ne)),
        enumerable: !1,
        writable: !0
      })
    }

    function pN(ee, Pe, Ne, Me, ye, Ye, le) {
      void 0 !== le ? le(Pe, Me, Ye) : "string" === typeof Ne ? PP[Ne]?.(Pe, Me, Ye) : null != Ne[Symbol.metadata] ? (PP.number(Pe, Me[te], Ye), (ye & qe.ADD) === qe.ADD && ee.tryEncodeTypeId(Pe, Ne, Me.constructor, Ye)) : PP.number(Pe, Me[te], Ye)
    }
    const AN = function(ee, Pe, Ne, Me, ye, Ye, te, le) {
        if (Pe[Ye.offset++] = 255 & (Me | ye), ye === qe.DELETE) return;
        const se = Ne.encDescriptor,
          Qe = Ne.ref,
          xe = Qe[Fe][Me] ?? Qe[se.names[Me]];
        pN(ee, Pe, se.types[Me], xe, ye, Ye, se.encoders[Me])
      },
      nN = function(ee, Pe, Ne, Me, ye, Ye) {
        if (Pe[Ye.offset++] = 255 & ye, PP.number(Pe, Me, Ye), ye === qe.DELETE) return;
        const te = Ne.ref;
        if ((ye & qe.ADD) === qe.ADD) {
          const ee = te.$indexes.get(Me);
          PP.string(Pe, ee, Ye)
        }
        pN(ee, Pe, te[ue], te[Re](Me), ye, Ye)
      },
      UN = function(ee, Pe, Ne, Me, ye, Ye) {
        if (Pe[Ye.offset++] = 255 & ye, PP.number(Pe, Me, Ye), ye === qe.DELETE) return;
        const te = Ne.ref;
        pN(ee, Pe, te[ue], te[Re](Me), ye, Ye)
      },
      wN = function(ee, Pe, Ne, Me, ye, Ye) {
        const te = Ne.ref;
        (ye & qe.ADD) === qe.ADD && "function" === typeof te.set ? nN(ee, Pe, Ne, Me, ye, Ye) : UN(ee, Pe, Ne, Me, ye, Ye)
      },
      EN = function(ee, Pe, Ne, Me, ye, Ye, le, se) {
        const Qe = Ne.refTarget,
          xe = Qe[ue],
          Le = "string" !== typeof xe;
        let me;
        if (se && Ne.isFiltered && Le) {
          const ee = Qe.tmpItems[Me];
          if (!ee) return;
          if (me = ee[te], ye === qe.DELETE) ye = qe.DELETE_BY_REFID;
          else if ((ye & qe.ADD) === qe.ADD) ye = qe.ADD_BY_REFID;
          else if ((ye & qe.MOVE) === qe.MOVE) return
        } else if (ye === qe.DELETE && Le) {
          const ee = Qe.tmpItems[Me];
          if (!ee) return;
          me = ee[te], ye = qe.DELETE_BY_REFID
        } else me = Me;
        if (Pe[Ye.offset++] = 255 & ye, PP.number(Pe, me, Ye), ye === qe.DELETE || ye === qe.DELETE_BY_REFID) return;
        pN(ee, Pe, xe, Qe[Re](Me, le), ye, Ye)
      };

    function TN(ee, Pe, Ne, Me, ye, Ye, le) {
      const se = ee.resyncVisited;
      let Qe = se.get(ee.currentRefId);
      if (void 0 === Qe && se.set(ee.currentRefId, Qe = new Set), Qe.add(Me), void 0 !== ye && Ne === qe.ADD && ye !== Ye) {
        const Ne = ye[te];
        void 0 !== Ne && (ee.root.removeRef(Ne), le?.push({
          ref: Pe,
          refId: ee.currentRefId,
          op: qe.DELETE,
          dynamicIndex: Me,
          value: void 0,
          previousValue: ye
        }))
      }
    }

    function oN(ee, Pe, Ne, Me) {
      const qe = Pe[te];
      if (void 0 === qe || Ne.has(qe)) return;
      Ne.add(qe);
      const ye = Pe.constructor[Symbol.metadata],
        Ye = ye?.[We];
      if (void 0 === Ye) return;
      const le = ye[ve];
      for (let te = 0; te < Ye.length; te++) {
        const qe = Ye[te];
        if (void 0 !== le && le.includes(qe)) continue;
        const se = ye[qe],
          Qe = Pe[se.name];
        Qe && (kM.is(se.type) ? oN(ee, Qe, Ne, Me) : gN(ee, Qe, Ne, Me))
      }
    }

    function gN(ee, Pe, Ne, Me) {
      const ye = Pe[He] ?? Pe,
        Ye = ye[te];
      if (void 0 === Ye || Ne.has(Ye)) return;
      Ne.add(Ye);
      const le = ee.resyncVisited.get(Ye);
      if (void 0 === le) return;
      const se = ee.root;
      ye[me](le, ((ee, Ne) => {
        Me?.push({
          ref: Pe,
          refId: Ye,
          op: qe.DELETE,
          dynamicIndex: Ne,
          value: void 0,
          previousValue: ee
        });
        const ye = ee?.[te];
        void 0 !== ye && se.removeRef(ye)
      }), (Pe => {
        kM.isSchema(Pe) && oN(ee, Pe, Ne, Me)
      }))
    }
    const GN = 1,
      rN = 2,
      BN = 3,
      CN = 4,
      fN = 5;

    function IN(ee, Pe, Ne, Me, ye, Ye, le, se, Qe) {
      const xe = ee.root;
      let Re;
      if ((Pe & qe.DELETE) === qe.DELETE) {
        const ee = ye?.[te];
        void 0 !== ee && xe.removeRef(ee), Pe !== qe.DELETE_AND_ADD && Ne[Le](Me), Re = void 0
      }
      if (Pe === qe.DELETE);
      else if ("string" === typeof Ye) Re = dP[Ye](le, se);
      else if (UP(Ye)) Re = function(ee, Pe, Ne) {
        return EP(ee, (0, dP[ee.wire])(Pe, Ne))
      }(Ye.quantized, le, se);
      else if (kM.is(Ye)) {
        const Ne = dP.number(le, se);
        if (Re = xe.refs.get(Ne), (Pe & qe.ADD) === qe.ADD) {
          const Me = ee.getInstanceType(le, se, Ye);
          Re || (Re = ee.createInstanceOfType(Me)), xe.addRef(Ne, Re, Re !== ye || Pe === qe.DELETE_AND_ADD && Re === ye)
        }
      } else {
        const Ne = (me = Object.keys(Ye)[0], VP[me]),
          Me = dP.number(le, se);
        null !== ee.resyncVisited && function(ee, Pe) {
          const Ne = ee.resyncVisited;
          Ne.has(Pe) || Ne.set(Pe, new Set)
        }(ee, Me);
        const Le = xe.refs.has(Me) ? ye || xe.refs.get(Me) : Ne.constructor.initializeForDecoder();
        if (Re = Le.clone(!0), Re[ue] = Object.values(Ye)[0], ye) {
          let ee = ye[te];
          if (void 0 !== ee && Me !== ee) {
            (Pe & qe.DELETE) !== qe.DELETE && xe.removeRef(ee);
            const Ne = ye.entries();
            let Me;
            for (;
              (Me = Ne.next()) && !Me.done;) {
              const [Pe, Ne] = Me.value;
              "object" === typeof Ne && (ee = Ne[te]), Qe?.push({
                ref: ye,
                refId: ee,
                op: qe.DELETE,
                field: Pe,
                value: void 0,
                previousValue: Ne
              })
            }
          }
        }
        xe.addRef(Me, Re, Le !== ye || Pe === qe.DELETE_AND_ADD && Le === ye)
      }
      var me;
      return Re
    }
    const iN = function(ee, Pe, Ne, Me, qe) {
        const ye = Pe[Ne.offset++],
          Ye = Me.constructor[Symbol.metadata],
          te = ye >> 6 << 6,
          le = ye % (te || 255),
          se = Ye[le];
        if (void 0 === se) return console.warn("@colyseus/schema: field not defined at", {
          index: le,
          ref: Me.constructor.name,
          metadata: Ye
        }), -1;
        const Qe = !0 === se.deprecated,
          xe = Qe ? void 0 : Me[Re](le),
          Le = IN(ee, te, Me, le, xe, se.type, Pe, Ne, qe);
        Qe || (null !== Le && void 0 !== Le && (Me[se.name] = Le), xe !== Le && qe?.push({
          ref: Me,
          refId: ee.currentRefId,
          op: te,
          field: se.name,
          value: Le,
          previousValue: xe
        }))
      },
      ON = function(ee, Pe, Ne, Me, ye) {
        const Ye = Me[He] ?? Me,
          te = Pe[Ne.offset++];
        if (te === qe.CLEAR) return ee.removeChildRefs(Ye, ye), void Ye.clear();
        const le = dP.number(Pe, Ne),
          se = Ye[ue],
          Qe = Ye.constructor.COLLECTION_KIND;
        let xe;
        (te & qe.ADD) === qe.ADD ? Qe === GN ? (xe = dP.string(Pe, Ne), Ye.setIndex(le, xe)) : xe = le : xe = Ye.getIndex(le);
        const Le = Ye[Re](le),
          me = IN(ee, te, Me, le, Le, se, Pe, Ne, ye);
        if (null !== ee.resyncVisited && TN(ee, Me, te, xe, Le, me, ye), null !== me && void 0 !== me) switch (Qe) {
          case GN:
            Ye.$items.set(xe, me);
            break;
          case rN:
            Ye.$setAt(le, me, null !== ee.resyncVisited && te === qe.ADD ? qe.REPLACE : te);
            break;
          case BN:
          case CN:
          case fN:
            Ye.$items.has(le) || (Ye.$items.set(le, me), "number" === typeof Ye.$refId && le >= Ye.$refId && (Ye.$refId = le + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Ye.constructor?.name} \u2014 item at index ${le} was not stored.`)
        }
        Le !== me && ye?.push({
          ref: Me,
          refId: ee.currentRefId,
          op: te,
          dynamicIndex: xe,
          value: me,
          previousValue: Le
        })
      },
      cN = function(ee, Pe, Ne, Me, ye) {
        const Ye = Me[He] ?? Me;
        let te, le = Pe[Ne.offset++];
        if (le === qe.CLEAR) return ee.removeChildRefs(Ye, ye), void Ye.clear();
        if (le === qe.REVERSE) return void Ye.items.reverse();
        if (le === qe.DELETE_BY_REFID) {
          const le = dP.number(Pe, Ne),
            se = ee.root.refs.get(le);
          if (void 0 === se) return;
          if (ee.root.removeRef(le), te = Ye.findIndex((ee => ee === se)), -1 === te) return;
          return Ye[Le](te), void ye?.push({
            ref: Me,
            refId: ee.currentRefId,
            op: qe.DELETE,
            dynamicIndex: te,
            value: void 0,
            previousValue: se
          })
        }
        if (le === qe.ADD_BY_REFID) {
          const Me = dP.number(Pe, Ne),
            qe = ee.root.refs.get(Me);
          qe && (te = Ye.findIndex((ee => ee === qe))), -1 !== te && void 0 !== te || (te = Ye.length)
        } else te = dP.number(Pe, Ne);
        const se = Ye[ue];
        let Qe = te;
        const xe = Ye.items[te],
          Re = IN(ee, le, Me, te, xe, se, Pe, Ne, ye);
        null !== ee.resyncVisited && TN(ee, Me, le, te, xe, Re, ye), null !== Re && void 0 !== Re && Re !== xe && Ye.$setAt(te, Re, null !== ee.resyncVisited && le === qe.ADD ? qe.REPLACE : le), xe !== Re && ye?.push({
          ref: Me,
          refId: ee.currentRefId,
          op: le,
          dynamicIndex: Qe,
          value: Re,
          previousValue: xe
        })
      };
    class aN extends Error {}

    function bN(ee, Pe, Ne, Me) {
      if (!(ee instanceof Pe)) throw new aN(`a '${Pe.name}' was expected, but '${ee&&ee.constructor.name}' was provided in ${Ne.constructor.name}#${Me}`)
    }
    const eM = (ee, Pe) => {
        const Ne = ee.toString(),
          Me = Pe.toString();
        return Ne < Me ? -1 : Ne > Me ? 1 : 0
      },
      PM = {
        get: (ee, Pe) => "symbol" === typeof Pe || isNaN(Pe) ? Reflect.get(ee, Pe) : ee.items[Pe],
        set: (ee, Pe, Ne) => {
          if ("symbol" !== typeof Pe && !isNaN(Pe)) {
            if (void 0 === Ne || null === Ne) ee.$deleteAt(Pe);
            else {
              let Me;
              if (Ne[he]) {
                bN(Ne, ee[ue], ee, Pe);
                const ye = ee.items[Pe];
                ee.isMovingItems ? (Me = ee.$wireIndex(Number(Pe)), void 0 !== ye ? Ne[he].isNew ? ee[he].indexedOperation(Me, qe.MOVE_AND_ADD) : (ee[he].getChange(Me) & qe.DELETE) === qe.DELETE ? ee[he].indexedOperation(Me, qe.DELETE_AND_MOVE) : ee[he].indexedOperation(Me, qe.MOVE) : Ne[he].isNew && ee[he].indexedOperation(Me, qe.ADD), Ne[he].setParent(ee, ee[he].root, Me)) : Me = ee.$changeAt(Number(Pe), Ne), void 0 !== ye && ye[he].root?.remove(ye[he])
              } else Me = ee.$changeAt(Number(Pe), Ne);
              ee.items[Pe] = Ne, void 0 !== Me && (ee.tmpItems[Me] = Ne)
            }
            return !0
          }
          return Reflect.set(ee, Pe, Ne)
        },
        deleteProperty: (ee, Pe) => ("number" === typeof Pe ? ee.$deleteAt(Pe) : delete ee[Pe], !0),
        has: (ee, Pe) => "symbol" === typeof Pe || isNaN(Number(Pe)) ? Reflect.has(ee, Pe) : Reflect.has(ee.items, Pe)
      };
    class NM {
      [he];
      [te];
      [He];
      [ue];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[se] = EN;
      static[Qe] = cN;
      static COLLECTION_KIND = rN;
      static[xe](ee, Pe, Ne) {
        if (!Ne) return !0;
        const Me = ee[He] ?? ee;
        return "string" === typeof Me[ue] || Ne.isChangeTreeVisible(Me.tmpItems[Pe]?.[he])
      }
      static is(ee) {
        return Array.isArray(ee) || void 0 !== ee.array
      }
      static from(ee) {
        return new NM(...Array.from(ee))
      }
      constructor() {
        this[ue] = void 0, this[He] = this;
        const ee = new Proxy(this, PM);
        return Object.defineProperty(this, he, {
          value: new DN(ee, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ee
      }
      static initializeForDecoder() {
        const ee = Object.create(NM.prototype);
        ee.items = [], ee.isMovingItems = !1, ee._needsCompaction = !1, ee[ue] = void 0, ee[He] = ee;
        const Pe = new Proxy(ee, PM);
        return vN(ee, Pe), Pe
      }
      set length(ee) {
        0 === ee ? this.clear() : ee < this.items.length ? this.splice(ee, this.length - ee) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[he].pause()
      }
      resumeTracking() {
        this[he].resume()
      }
      untracked(ee) {
        return this[he].untracked(ee)
      }
      get isTrackingPaused() {
        return this[he].paused
      }
      push() {
        const ee = this[He],
          Pe = ee.items,
          Ne = ee.tmpItems,
          Me = ee[he],
          ye = ee[ue];
        let Ye = Ne.length;
        for (let te = 0, le = arguments.length; te < le; te++, Ye++) {
          const le = te < 0 || arguments.length <= te ? void 0 : arguments[te];
          if (void 0 === le || null === le) return;
          "object" === typeof le && ye && bN(le, ye, ee, te), Me.indexedOperation(Ye, qe.ADD), Pe.push(le), Ne.push(le), le[he]?.setParent(this, Me.root, Ye)
        }
        return Ye
      }
      pop() {
        const ee = this[He],
          Pe = ee.tmpItems,
          Ne = ee.deletedIndexes;
        let Me = -1;
        for (let ye = Pe.length - 1; ye >= 0; ye--)
          if (!0 !== Ne[ye]) {
            Me = ye;
            break
          } if (Me < 0) return;
        const qe = ee.$isUnsentAdd(Me);
        return ee[he].delete(Me), qe ? ee.$cancelAdd(Me) : Ne[Me] = !0, ee.items.pop()
      }
      at(ee) {
        return ee < 0 && (ee += this.length), this.items[ee]
      }
      $wireIndex(ee) {
        const Pe = this.deletedIndexes;
        if (0 === Pe.length) return ee;
        const Ne = this.tmpItems;
        let Me = 0;
        for (let qe = 0; qe < Ne.length; qe++)
          if (!0 !== Pe[qe]) {
            if (Me === ee) return qe;
            Me++
          } return Ne.length + (ee - Me)
      }
      $isUnsentAdd(ee) {
        const Pe = this[he];
        return 0 === (576 & Pe.flags) && !Pe.paused && "string" !== typeof this[ue] && Pe.operationAt(ee) === qe.ADD
      }
      $cancelAdd(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ne = this[he],
          Me = this.tmpItems[ee];
        this.tmpItems.splice(ee, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ee, 1), Ne.removeAt(ee, 1);
        const qe = Me?.[he];
        void 0 !== qe && void 0 === qe.root && qe.removeParent(this), Pe && this.$reindexChildren(ee)
      }
      $reindexChildren(ee, Pe) {
        if (!this[he].hasFilteredFields) return;
        if ("string" === typeof this[ue]) return;
        const Ne = this.tmpItems,
          Me = Ne.length;
        if (void 0 !== Pe)
          for (; ee < Me && Ne[ee] === Pe[ee];) ee++;
        for (let qe = ee; qe < Me; qe++) Ne[qe]?.[he]?.setParentIndex(this, qe)
      }
      $changeAt(ee, Pe) {
        if (void 0 === Pe || null === Pe) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ee] === Pe) return;
        const Ne = void 0 !== this.items[ee] ? "object" === typeof Pe ? qe.DELETE_AND_ADD : qe.REPLACE : qe.ADD,
          Me = this.$wireIndex(ee),
          ye = this[he];
        return ye.change(Me, Ne), Pe[he]?.setParent(this, ye.root, Me), Me
      }
      $deleteAt(ee, Pe) {
        this[he].delete(this.$wireIndex(ee), Pe)
      }
      $setAt(ee, Pe, Ne) {
        Ne === qe.ADD && void 0 !== this.items[ee] ? this.items.splice(ee, 0, Pe) : Ne === qe.DELETE_AND_MOVE ? (this.items.splice(ee, 1), this.items[ee] = Pe) : (ee > this.items.length && (this._needsCompaction = !0), this.items[ee] = Pe)
      }
      clear() {
        const ee = this[He];
        if (0 === ee.items.length) return;
        const Pe = ee[he];
        Pe.forEachChild(((ee, Ne) => {
          Pe.root?.remove(ee)
        })), Pe.discard(), Pe.operation(qe.CLEAR), ee.items.length = 0, ee.tmpItems.length = 0
      } [de]() {
        const ee = this[He] ?? this,
          Pe = ee[he];
        if (Pe.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Ne = ee.items;
        for (let Me = 0; Me < Ne.length; Me++) Ne[Me]?.[de]?.();
        ee.items.length = 0, ee.tmpItems.length = 0, ee.deletedIndexes.length = 0, Pe.recycle(), ee[te] = void 0
      }
      concat() {
        return new NM(...this.items.concat(...arguments))
      }
      join(ee) {
        return this.items.join(ee)
      }
      reverse() {
        const ee = this[He],
          Pe = ee[he];
        if (Pe.has() || ee.deletedIndexes.length > 0) {
          const Pe = ee.items.slice().reverse();
          return this.clear(), this.push(...Pe), this
        }
        return Pe.operation(qe.REVERSE), ee.items.reverse(), ee.tmpItems.reverse(), ee.$reindexChildren(0), this
      }
      shift() {
        const ee = this[He],
          Pe = ee.items;
        if (0 === Pe.length) return;
        const Ne = ee[he],
          Me = ee.deletedIndexes;
        let ye = 0;
        for (; !0 === Me[ye];) ye++;
        const Ye = ee.$isUnsentAdd(ye);
        return Ne.delete(ye, qe.DELETE), Ye ? ee.$cancelAdd(ye) : Me[ye] = !0, Pe.shift()
      }
      slice(ee, Pe) {
        const Ne = new NM;
        return Ne.push(...this.items.slice(ee, Pe)), Ne
      }
      sort() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eM;
        const Pe = this[He];
        Pe.isMovingItems = !0;
        const Ne = Pe[he];
        return Pe.items.sort(ee).forEach(((ee, Pe) => Ne.change(Pe, qe.REPLACE))), Pe.tmpItems.sort(ee), Pe.$reindexChildren(0), Pe.isMovingItems = !1, this
      }
      splice(ee, Pe) {
        const Ne = this[He],
          Me = Ne[he],
          ye = Ne.items,
          Ye = Ne.tmpItems,
          te = Ne.deletedIndexes,
          le = ye.length,
          se = Ye.length;
        for (var Qe = arguments.length, xe = new Array(Qe > 2 ? Qe - 2 : 0), Re = 2; Re < Qe; Re++) xe[Re - 2] = arguments[Re];
        const Le = xe.length,
          me = [];
        for (let qe = 0; qe < se; qe++) !0 !== te[qe] && me.push(qe);
        let ue;
        if (le > ee) {
          void 0 === Pe && (Pe = le - ee);
          for (let ye = ee; ye < ee + Pe; ye++) {
            const ee = me[ye],
              Pe = Ne.$isUnsentAdd(ee);
            Me.delete(ee, qe.DELETE), Pe ? (ue ??= []).push(ee) : te[ee] = !0
          }
        } else Pe = 0;
        if (Le > 0) {
          const ye = me[ee] ?? le,
            se = Math.min(Le, Pe);
          for (let ee = 0; ee < se; ee++) {
            const Pe = ye + ee;
            let Ne;
            const le = void 0 !== ue ? ue.indexOf(Pe) : -1; - 1 !== le ? (ue.splice(le, 1), Ne = qe.ADD) : Ne = te[Pe] ? qe.DELETE_AND_ADD : qe.ADD, Me.indexedOperation(Pe, Ne), Ye[Pe] = xe[ee], te[Pe] = !1, xe[ee][he]?.setParent(this, Me.root, Pe)
          }
          const Qe = Le - se;
          if (Qe > 0) {
            const ee = ye + se;
            Me.insertAt(ee, Qe);
            for (let Pe = 0; Pe < Qe; Pe++) xe[se + Pe][he]?.setParent(this, Me.root, ee + Pe);
            te.length > 0 && te.splice(ee, 0, ...new Array(Qe).fill(!1)), Ye.splice(ee, 0, ...xe.slice(se)), Ne.$reindexChildren(ee + Qe)
          }
        }
        if (void 0 !== ue && ue.length > 0) {
          for (let ee = ue.length - 1; ee >= 0; ee--) Ne.$cancelAdd(ue[ee], !1);
          Ne.$reindexChildren(ue[0])
        }
        return Me.root?.enqueueChangeTree(Me), ye.splice(ee, Pe, ...xe)
      }
      unshift() {
        const ee = this[He],
          Pe = ee[he];
        Pe.unshift(arguments.length);
        for (let Me = 0; Me < arguments.length; Me++)(Me < 0 || arguments.length <= Me ? void 0 : arguments[Me])?.[he]?.setParent(this, Pe.root, Me);
        const Ne = ee.deletedIndexes;
        return Ne.length > 0 && Ne.unshift(...new Array(arguments.length).fill(!1)), ee.tmpItems.unshift(...arguments), ee.$reindexChildren(arguments.length), ee.items.unshift(...arguments)
      }
      indexOf(ee, Pe) {
        return this.items.indexOf(ee, Pe)
      }
      lastIndexOf(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ee, Pe)
      }
      every(ee, Pe) {
        return this.items.every(ee, Pe)
      }
      some(ee, Pe) {
        return this.items.some(ee, Pe)
      }
      forEach(ee, Pe) {
        return this.items.forEach(ee, Pe)
      }
      map(ee, Pe) {
        return this.items.map(ee, Pe)
      }
      filter(ee, Pe) {
        return this.items.filter(ee, Pe)
      }
      reduce(ee, Pe) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ee, Pe) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ee, Pe) {
        return this.items.find(ee, Pe)
      }
      findIndex(ee, Pe) {
        return this.items.findIndex(ee, Pe)
      }
      fill(ee, Pe, Ne) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ee, Pe, Ne) {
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
        return NM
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
      includes(ee, Pe) {
        return this.items.includes(ee, Pe)
      }
      flatMap(ee, Pe) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ee) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ee, Pe) {
        const Ne = this.items.slice();
        return ee < 0 && (ee += this.length), Ne[ee] = Pe, new NM(...Ne)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ee) {
        return this.items.slice().sort(ee)
      }
      toSpliced(ee, Pe) {
        for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
        const ye = this.items.slice();
        return ye.splice.apply(ye, arguments), ye
      }
      shuffle() {
        return this.move((ee => {
          let Pe = this.items.length;
          for (; 0 != Pe;) {
            let ee = Math.floor(Math.random() * Pe);
            Pe--, [this[Pe], this[ee]] = [this[ee], this[Pe]]
          }
        }))
      }
      move(ee) {
        return this.isMovingItems = !0, ee(this), this.isMovingItems = !1, this
      } [Re](ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this[He] ?? this;
        return Pe || Ne.deletedIndexes[ee] ? Ne.items[ee] : Ne.tmpItems[ee] || Ne.items[ee]
      } [Le](ee) {
        const Pe = this[He] ?? this;
        Pe.items[ee] = void 0, Pe._needsCompaction = !0
      } [Xe]() {
        const ee = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ee), this.deletedIndexes.length = 0)
      } [Ve]() {
        const ee = this[He] ?? this;
        ee._needsCompaction && (ee._needsCompaction = !1, ee.items = ee.items.filter((ee => void 0 !== ee)))
      } [me](ee, Pe, Ne) {
        const Me = this[He] ?? this,
          qe = Me.items;
        let ye = !1;
        for (let Ye = 0; Ye < qe.length; Ye++) {
          const te = qe[Ye];
          ee.has(Ye) ? Ne(te) : (ye = !0, Pe(te, Ye), Me[Le](Ye))
        }
        ye && Me[Ve]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ee => "function" === typeof ee.toJSON ? ee.toJSON() : ee))
      }
      clone(ee) {
        let Pe;
        return ee ? (Pe = new NM, Pe.push(...this.items)) : Pe = new NM(...this.map((ee => ee[he] ? ee.clone() : ee))), Pe
      }
    }
    SP("array", {
      constructor: NM
    });
    class MM {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ee) {
        const Pe = this.indexByKey[ee];
        return void 0 === Pe ? void 0 : Pe
      }
      assign(ee) {
        const Pe = this.nextIndex++;
        return this.indexByKey[ee] = Pe, this.keyByIndex.set(Pe, ee), Pe
      }
      snapshot(ee, Pe) {
        (this.snapshots ??= new Map).set(ee, Pe)
      }
      forgetSnapshot(ee) {
        this.snapshots?.delete(ee)
      }
      snapshotAt(ee) {
        return this.snapshots?.get(ee)
      }
      setIndex(ee, Pe) {
        this.keyByIndex.set(ee, Pe), this.indexByKey[Pe] = ee
      }
      keyOf(ee) {
        return this.keyByIndex.get(ee)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ee] of this.snapshots) {
            const Pe = this.keyByIndex.get(ee);
            void 0 !== Pe && (delete this.indexByKey[Pe], this.keyByIndex.delete(ee))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class qM {
      [he];
      [te];
      childType;
      [ue];
      $items = new Map;
      journal = new MM;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= KP()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= KP()).priority = ee
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[se] = nN;
      static[Qe] = ON;
      static COLLECTION_KIND = GN;
      static[xe](ee, Pe, Ne) {
        if (!Ne || "string" === typeof ee[ue]) return !0;
        const Me = ee[Re](Pe) ?? ee.journal.snapshotAt(Pe);
        return Ne.isChangeTreeVisible(Me[he])
      }
      static is(ee) {
        return void 0 !== ee.map
      }
      constructor(ee) {
        if (Object.defineProperty(this, he, {
            value: new DN(this),
            enumerable: !1,
            writable: !0
          }), this[ue] = void 0, ee)
          if (ee instanceof Map || ee instanceof qM) ee.forEach(((ee, Pe) => this.set(Pe, ee)));
          else
            for (const Pe in ee) this.set(Pe, ee[Pe])
      }
      static initializeForDecoder() {
        const ee = Object.create(qM.prototype);
        return ee.$items = new Map, ee.journal = new MM, ee[ue] = void 0, vN(ee), ee
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return qM
      }
      set(ee, Pe) {
        if (void 0 === Pe || null === Pe) throw new Error(`MapSchema#set('${ee}', ${Pe}): trying to set ${Pe} value on '${ee}'.`);
        "object" === typeof Pe && this[ue] && bN(Pe, this[ue], this, ee), ee = ee.toString();
        const Ne = this[he],
          Me = void 0 !== Pe[he],
          ye = this.journal;
        let Ye, te = ye.indexOf(ee);
        if (void 0 !== te) {
          Ye = qe.REPLACE;
          const Ne = this.$items.get(ee);
          if (Ne === Pe) return;
          Me && (Ye = qe.DELETE_AND_ADD, void 0 !== Ne && Ne[he].root?.remove(Ne[he])), void 0 !== ye.snapshotAt(te) && ye.forgetSnapshot(te)
        } else te = ye.assign(ee), Ye = qe.ADD;
        return this.$items.set(ee, Pe), Ye === qe.ADD && Ne.isStreamCollection ? void 0 !== Ne.root && WP(this, Ne.root, te) : Ne.change(te, Ye), Me && Pe[he].setParent(this, Ne.root, te), this
      }
      get(ee) {
        return this.$items.get(ee)
      }
      getOrInsert(ee, Pe) {
        return this.$items.has(ee) ? this.$items.get(ee) : (this.set(ee, Pe), Pe)
      }
      getOrInsertComputed(ee, Pe) {
        if (this.$items.has(ee)) return this.$items.get(ee);
        const Ne = Pe(ee);
        return this.set(ee, Ne), Ne
      }
      delete(ee) {
        if (!this.$items.has(ee)) return !1;
        const Pe = this.journal.indexOf(ee),
          Ne = this.$items.get(ee),
          Me = this[he];
        if (Me.isStreamCollection) {
          const qe = Me.root;
          let ye = !1;
          return void 0 !== qe && (ye = kP(this, qe, this[te], Pe)), void 0 !== Ne?.[he] && qe?.remove(Ne[he]), this.$items.delete(ee), ye || this.journal.snapshot(Pe, Ne), !0
        }
        return this.journal.snapshot(Pe, Ne), Me.delete(Pe), this.$items.delete(ee)
      }
      clear() {
        const ee = this[he];
        ee.discard(), ee.forEachChild(((Pe, Ne) => {
          ee.root?.remove(Pe)
        })), this.journal.reset(), this.$items.clear(), ee.operation(qe.CLEAR)
      } [de]() {
        const ee = this[he];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[de]?.())), this.$items.clear(), this.journal.reset(), ee.recycle(), this[te] = void 0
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
        this[he].pause()
      }
      resumeTracking() {
        this[he].resume()
      }
      untracked(ee) {
        return this[he].untracked(ee)
      }
      get isTrackingPaused() {
        return this[he].paused
      }
      setIndex(ee, Pe) {
        this.journal.setIndex(ee, Pe)
      }
      getIndex(ee) {
        return this.journal.keyOf(ee)
      } [Re](ee) {
        const Pe = this.journal.keyOf(ee);
        return void 0 !== Pe ? this.$items.get(Pe) : void 0
      } [Le](ee) {
        const Pe = this.journal.keyOf(ee);
        void 0 !== Pe && (this.$items.delete(Pe), this.journal.keyByIndex.delete(ee))
      } [me](ee, Pe, Ne) {
        let Me = null;
        if (this.$items.forEach(((qe, ye) => {
            ee.has(ye) ? Ne(qe) : ((Me ??= new Set).add(ye), Pe(qe, ye))
          })), null !== Me) {
          Me.forEach((ee => {
            this.$items.delete(ee), delete this.journal.indexByKey[ee]
          }));
          const ee = [];
          this.journal.keyByIndex.forEach(((Pe, Ne) => {
            Me.has(Pe) && ee.push(Ne)
          }));
          for (let Pe = 0; Pe < ee.length; Pe++) this.journal.keyByIndex.delete(ee[Pe])
        }
      } [Xe]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ee) {
        pP(this, ee)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ee => {
          let [Pe, Ne] = ee;
          return [Pe, "function" === typeof Ne.toJSON ? Ne.toJSON() : Ne]
        })))
      }
      clone(ee) {
        let Pe;
        return ee ? Pe = Object.assign(new qM, this) : (Pe = new qM, this.forEach(((ee, Ne) => {
          ee[he] ? Pe.set(Ne, ee.clone()) : Pe.set(Ne, ee)
        }))), Pe
      }
    }
    SP("map", {
      constructor: qM
    });
    class yM {
      [he];
      [te];
      [ue];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= KP()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= KP()).priority = ee
      }
      static[se] = UN;
      static[Qe] = ON;
      static COLLECTION_KIND = CN;
      static[xe](ee, Pe, Ne) {
        return !Ne || "string" === typeof ee[ue] || Ne.isChangeTreeVisible((ee[Re](Pe) ?? ee.deletedItems[Pe])[he])
      }
      static is(ee) {
        return void 0 !== ee.collection
      }
      constructor(ee) {
        Object.defineProperty(this, he, {
          value: new DN(this),
          enumerable: !1,
          writable: !0
        }), this[ue] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(yM.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[ue] = void 0, vN(ee), ee
      }
      add(ee) {
        const Pe = this.$refId++,
          Ne = this[he];
        return this.$items.set(Pe, ee), Ne.isStreamCollection ? void 0 !== Ne.root && WP(this, Ne.root, Pe) : Ne.change(Pe), void 0 !== ee[he] && ee[he].setParent(this, Ne.root, Pe), Pe
      }
      at(ee) {
        const Pe = Array.from(this.$items.keys())[ee];
        return this.$items.get(Pe)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Pe = this.$items.entries();
        let Ne, Me;
        for (;
          (Me = Pe.next()) && !Me.done;)
          if (ee === Me.value[1]) {
            Ne = Me.value[0];
            break
          } if (void 0 === Ne) return !1;
        const qe = this[he];
        if (qe.isStreamCollection) {
          const ee = qe.root,
            Pe = this.$items.get(Ne);
          return void 0 !== ee && kP(this, ee, this[te], Ne), void 0 !== Pe?.[he] && ee?.remove(Pe[he]), this.deletedItems[Ne] = Pe, this.$items.delete(Ne)
        }
        return this.deletedItems[Ne] = qe.delete(Ne), this.$items.delete(Ne)
      }
      clear() {
        const ee = this[he];
        ee.discard(), ee.forEachChild(((Pe, Ne) => {
          ee.root?.remove(Pe)
        })), this.$items.clear(), ee.operation(qe.CLEAR)
      } [de]() {
        const ee = this[he];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[de]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[te] = void 0
      }
      has(ee) {
        return Array.from(this.$items.values()).some((Pe => Pe === ee))
      }
      forEach(ee) {
        this.$items.forEach(((Pe, Ne, Me) => ee(Pe, Ne, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[he].pause()
      }
      resumeTracking() {
        this[he].resume()
      }
      untracked(ee) {
        return this[he].untracked(ee)
      }
      get isTrackingPaused() {
        return this[he].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Pe) {}
      getIndex(ee) {
        return ee
      } [Re](ee) {
        return this.$items.get(ee)
      } [Le](ee) {
        this.$items.delete(ee)
      } [me](ee, Pe, Ne) {
        let Me = null;
        if (this.$items.forEach(((qe, ye) => {
            ee.has(ye) ? Ne(qe) : ((Me ??= []).push(ye), Pe(qe, ye))
          })), null !== Me)
          for (let qe = 0; qe < Me.length; qe++) this[Le](Me[qe])
      } [Xe]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        pP(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Pe, Ne) => {
          ee.push("function" === typeof Pe.toJSON ? Pe.toJSON() : Pe)
        })), ee
      }
      clone(ee) {
        let Pe;
        return ee ? Pe = Object.assign(new yM, this) : (Pe = new yM, this.forEach((ee => {
          ee[he] ? Pe.add(ee.clone()) : Pe.add(ee)
        }))), Pe
      }
    }
    SP("collection", {
      constructor: yM
    });
    class YM {
      [he];
      [te];
      [ue];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= KP()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= KP()).priority = ee
      }
      static[se] = UN;
      static[Qe] = ON;
      static COLLECTION_KIND = BN;
      static[xe](ee, Pe, Ne) {
        return !Ne || "string" === typeof ee[ue] || Ne.isVisible((ee[Re](Pe) ?? ee.deletedItems[Pe])[he])
      }
      static is(ee) {
        return void 0 !== ee.set
      }
      constructor(ee) {
        Object.defineProperty(this, he, {
          value: new DN(this),
          enumerable: !1,
          writable: !0
        }), this[ue] = void 0, ee && ee.forEach((ee => this.add(ee)))
      }
      static initializeForDecoder() {
        const ee = Object.create(YM.prototype);
        return ee.$items = new Map, ee.deletedItems = {}, ee.$refId = 0, ee[ue] = void 0, vN(ee), ee
      }
      add(ee) {
        if (this.has(ee)) return !1;
        const Pe = this.$refId++,
          Ne = this[he];
        return this.$items.set(Pe, ee), Ne.isStreamCollection ? void 0 !== Ne.root && WP(this, Ne.root, Pe) : Ne.change(Pe, qe.ADD), void 0 !== ee[he] && ee[he].setParent(this, Ne.root, Pe), Pe
      }
      entries() {
        return this.$items.entries()
      }
      delete(ee) {
        const Pe = this.$items.entries();
        let Ne, Me;
        for (;
          (Me = Pe.next()) && !Me.done;)
          if (ee === Me.value[1]) {
            Ne = Me.value[0];
            break
          } if (void 0 === Ne) return !1;
        const qe = this[he];
        if (qe.isStreamCollection) {
          const ee = qe.root,
            Pe = this.$items.get(Ne);
          return void 0 !== ee && kP(this, ee, this[te], Ne), void 0 !== Pe?.[he] && ee?.remove(Pe[he]), this.deletedItems[Ne] = Pe, this.$items.delete(Ne)
        }
        return this.deletedItems[Ne] = qe.delete(Ne), this.$items.delete(Ne)
      }
      clear() {
        const ee = this[he];
        ee.discard(), this.$items.clear(), ee.operation(qe.CLEAR)
      } [de]() {
        const ee = this[he];
        if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ee => ee?.[de]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[te] = void 0
      }
      has(ee) {
        const Pe = this.$items.values();
        let Ne, Me = !1;
        for (;
          (Ne = Pe.next()) && !Ne.done;)
          if (ee === Ne.value) {
            Me = !0;
            break
          } return Me
      }
      forEach(ee) {
        this.$items.forEach(((Pe, Ne, Me) => ee(Pe, Ne, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[he].pause()
      }
      resumeTracking() {
        this[he].resume()
      }
      untracked(ee) {
        return this[he].untracked(ee)
      }
      get isTrackingPaused() {
        return this[he].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ee, Pe) {}
      getIndex(ee) {
        return ee
      } [Re](ee) {
        return this.$items.get(ee)
      } [Le](ee) {
        this.$items.delete(ee)
      } [me](ee, Pe, Ne) {
        let Me = null;
        if (this.$items.forEach(((qe, ye) => {
            ee.has(ye) ? Ne(qe) : ((Me ??= []).push(ye), Pe(qe, ye))
          })), null !== Me)
          for (let qe = 0; qe < Me.length; qe++) this[Le](Me[qe])
      } [Xe]() {
        for (const ee in this.deletedItems) delete this.deletedItems[ee]
      }
      _dropView(ee) {
        pP(this, ee)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach(((Pe, Ne) => {
          ee.push("function" === typeof Pe.toJSON ? Pe.toJSON() : Pe)
        })), ee
      }
      clone(ee) {
        let Pe;
        return ee ? Pe = Object.assign(new YM, this) : (Pe = new YM, this.forEach((ee => {
          ee[he] ? Pe.add(ee.clone()) : Pe.add(ee)
        }))), Pe
      }
    }
    SP("set", {
      constructor: YM
    });
    class tM {
      [he];
      [te];
      [ue];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ee) {
        (this._stream ??= KP()).maxPerTick = ee
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ee) {
        (this._stream ??= KP()).priority = ee
      }
      static $isStream = !0;
      static[se] = UN;
      static[Qe] = ON;
      static COLLECTION_KIND = fN;
      static[xe](ee, Pe, Ne) {
        if (!Ne) return !0;
        const Me = ee[Re](Pe);
        return void 0 !== Me && Ne.isVisible(Me[he])
      }
      static is(ee) {
        return ee && void 0 !== ee.stream
      }
      constructor() {
        Object.defineProperty(this, he, {
          value: new DN(this),
          enumerable: !1,
          writable: !0
        }), this[ue] = void 0
      }
      static initializeForDecoder() {
        const ee = Object.create(tM.prototype);
        return ee.$items = new Map, ee.$nextPosition = 0, ee._itemIndex = new Map, ee[ue] = void 0, vN(ee), ee
      }
      add(ee) {
        if (this._itemIndex.has(ee)) return -1;
        const Pe = this.$nextPosition++;
        this.$items.set(Pe, ee), this._itemIndex.set(ee, Pe);
        const Ne = this[he].root;
        return void 0 !== ee[he] && ee[he].setParent(this, Ne, Pe), void 0 !== Ne && WP(this, Ne, Pe), Pe
      }
      remove(ee) {
        const Pe = this._itemIndex.get(ee);
        if (void 0 === Pe) return !1;
        this._itemIndex.delete(ee), this.$items.delete(Pe);
        const Ne = this[he].root;
        return void 0 !== Ne && (kP(this, Ne, this[te], Pe), void 0 !== ee[he] && Ne.remove(ee[he])), !0
      }
      has(ee) {
        return this._itemIndex.has(ee)
      }
      clear() {
        const ee = this[he].root;
        if (void 0 !== ee) {
          ! function(ee, Pe, Ne) {
            const Me = ee._stream;
            if (void 0 !== Me) {
              Me.broadcastPending.clear();
              for (const ee of Me.sentBroadcast) Me.broadcastDeletes.add(ee);
              Me.sentBroadcast.clear(), Pe.forEachActiveView((ee => {
                Me.pendingByView.get(ee.id)?.clear();
                const Pe = Me.sentByView.get(ee.id);
                if (void 0 !== Pe && Pe.size > 0) {
                  let Me = ee.changes.get(Ne);
                  void 0 === Me && (Me = new Map, ee.changes.set(Ne, Me));
                  for (const ee of Pe) Me.set(ee, qe.DELETE);
                  Pe.clear()
                }
              }))
            }
          }(this, ee, this[te]);
          for (const Pe of this.$items.values()) void 0 !== Pe[he] && ee.remove(Pe[he])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ee) {
        for (const [Pe, Ne] of this.$items) ee(Ne, Pe, this)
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
      setIndex(ee, Pe) {}
      getIndex(ee) {
        return ee
      } [Re](ee) {
        return this.$items.get(ee)
      } [Le](ee) {
        const Pe = this.$items.get(ee);
        void 0 !== Pe && (this._itemIndex.delete(Pe), this.$items.delete(ee))
      } [me]() {} [Xe]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ee = [];
        return this.forEach((Pe => {
          ee.push("function" === typeof Pe?.toJSON ? Pe.toJSON() : Pe)
        })), ee
      }
      clone(ee) {
        if (ee) {
          return Object.assign(new tM, this)
        }
        const Pe = new tM;
        return Pe.maxPerTick = this.maxPerTick, this.forEach((ee => {
          Pe.add("function" === typeof ee?.clone ? ee.clone() : ee)
        })), Pe
      }
      _dropView(ee) {
        pP(this, ee)
      }
      _unregister() {}
    }
    SP("stream", {
      constructor: tM
    });
    class lM {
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
        if (ee && "object" === typeof ee && void 0 !== ee.array) throw new Error(jP);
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

    function sM(ee) {
      return null != ee && !0 === ee[Se]
    }

    function QM(ee) {
      return () => new lM(ee)
    }

    function xM(ee) {
      if (sM(ee)) {
        const Pe = ee._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Pe?`use the type name instead: t.array("${Pe}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ee
    }

    function RM(ee) {
      return new lM({
        quantized: nP(ee)
      })
    }
    const LM = Object.freeze({
        string: QM("string"),
        number: QM("number"),
        boolean: QM("boolean"),
        int8: QM("int8"),
        uint8: QM("uint8"),
        int16: QM("int16"),
        uint16: QM("uint16"),
        int32: QM("int32"),
        uint32: QM("uint32"),
        int64: QM("int64"),
        uint64: QM("uint64"),
        float32: QM("float32"),
        float64: QM("float64"),
        bigint64: QM("bigint64"),
        biguint64: QM("biguint64"),
        ref: ee => new lM(ee),
        array: ee => new lM({
          array: xM(ee)
        }),
        map: ee => new lM({
          map: xM(ee)
        }),
        set: ee => new lM({
          set: xM(ee)
        }),
        collection: ee => new lM({
          collection: xM(ee)
        }),
        stream: ee => {
          const Pe = new lM({
            stream: xM(ee)
          });
          return Pe._stream = !0, Pe
        },
        quantized: RM,
        angle: ee => RM({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ee?.bits ?? 16
        })
      }),
      mM = -1;

    function hM(ee) {
      return oP.register(ee), ee
    }

    function uM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mM;
      return function(Pe, Ne) {
        const Me = IP.initialize(Pe.constructor);
        IP.setTag(Me, Ne, ee)
      }
    }

    function HM(ee, Pe) {
      const Ne = IP.initialize(ee.constructor);
      IP.setUnreliable(Ne, Pe)
    }

    function XM(ee, Pe) {
      const Ne = IP.initialize(ee.constructor);
      IP.setPatchOnly(Ne, Pe)
    }

    function dM(ee, Pe) {
      const Ne = IP.initialize(ee.constructor);
      IP.setFullStateOnly(Ne, Pe)
    }

    function VM(ee, Pe) {
      return function(Ne, Me) {
        const qe = Ne.constructor;
        if (!ee) throw new Error(`${qe.name}: @type() reference provided for "${Me}" is undefined. Make sure you don't have any circular dependencies.`);
        ee = GP(ee, `${qe.name}.${Me}`), oP.register(qe);
        const ye = Object.getPrototypeOf(qe)[Symbol.metadata],
          Ye = IP.initialize(qe);
        let te = Ye[Me];
        if (void 0 !== Ye[te]) {
          if (Ye[te].deprecated) return;
          if (void 0 !== Ye[te].type) {
            const ee = new Error(`@colyseus/schema: Duplicate '${Me}' definition on '${qe.name}'.\nCheck @type() annotation`);
            throw new Error(`${ee.message} ${ee.stack.split("\n")[4].trim()}`)
          }
        } else te = Ye[ze] ?? (ye && ye[ze]) ?? -1, te++;
        if (Pe && Pe.manual) IP.addField(Ye, te, Me, ee, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Pe,
            childType: Ne
          } = gP(ee);
          IP.addField(Ye, te, Me, ee, SM(Me, te, Ne, Pe))
        }
        Ye[Ze][Me] && Object.defineProperty(Ne, Me, Ye[Ze][Me]), ("string" === typeof ee || UP(ee)) && (Ye[Ke] || Object.defineProperty(Ye, Ke, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Ye[Ke][te] = "string" === typeof ee ? PP[ee] : TP(ee.quantized))
      }
    }
    const FM = {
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

    function SM(ee, Pe, Ne, Me) {
      let ye;
      return ye = Me ? function(ee, Pe, Ne, Me) {
        const ye = Me.constructor === NM,
          Ye = Me.constructor === qM;
        return function(ee) {
          const Me = this[Fe],
            te = Me[Pe];
          if (ee !== te) {
            if (void 0 !== ee && null !== ee) {
              if (!ye || ee instanceof NM)
                if (!Ye || ee instanceof qM) ee[ue] = Ne;
                else {
                  const Pe = new qM;
                  if (Pe[ue] = Ne, ee instanceof Map) ee.forEach(((ee, Ne) => Pe.set(Ne, ee)));
                  else
                    for (const Ne in ee) Pe.set(Ne, ee[Ne]);
                  ee = Pe
                }
              else {
                const Pe = new NM;
                Pe[ue] = Ne, Pe.push(...ee), ee = Pe
              }
              const Me = this[he],
                se = this.constructor;
              void 0 !== te && null !== te && te[he] ? (Me.root?.remove(te[he]), se[le](Me, Pe, qe.DELETE_AND_ADD)) : se[le](Me, Pe, qe.ADD), ee[he]?.setParent(this, Me.root, Pe)
            } else void 0 !== te && null !== te && this[he].delete(Pe);
            Me[Pe] = ee
          }
        }
      }(0, Pe, Ne, Me) : "string" === typeof Ne ? function(ee, Pe, Ne) {
        const Me = FM[Ne],
          ye = "string" === Ne,
          Ye = "boolean" === Ne;
        return function(Ne) {
          const te = this[Fe],
            se = te[Pe];
          if (Ne !== se) {
            if (void 0 !== Ne && null !== Ne) {
              if (!Ye && void 0 !== Me && typeof Ne !== Me && (!ye || null !== Ne)) {
                const Pe = Ne && Ne.constructor ? ` (${Ne.constructor.name})` : "";
                throw new aN(`a '${Me}' was expected, but '${JSON.stringify(Ne)}'${Pe} was provided in ${this.constructor.name}#${ee}`)
              }
              this.constructor[le](this[he], Pe, qe.ADD)
            } else void 0 !== se && null !== se && this[he].delete(Pe);
            te[Pe] = Ne
          }
        }
      }(ee, Pe, Ne) : UP(Ne) ? function(ee, Pe, Ne) {
        return function(Me) {
          const ye = this[Fe],
            Ye = ye[Pe];
          if (void 0 !== Me && null !== Me) {
            if ("number" !== typeof Me) throw new aN(`a 'number' was expected, but '${JSON.stringify(Me)}' was provided in ${this.constructor.name}#${ee}`);
            if ((Me = EP(Ne, wP(Ne, Me))) === Ye) return;
            this.constructor[le](this[he], Pe, qe.ADD)
          } else {
            if (Me === Ye) return;
            void 0 !== Ye && null !== Ye && this[he].delete(Pe)
          }
          ye[Pe] = Me
        }
      }(ee, Pe, Ne.quantized) : function(ee, Pe, Ne) {
        return function(Me) {
          const ye = this[Fe],
            Ye = ye[Pe];
          if (Me !== Ye) {
            if (void 0 !== Me && null !== Me) {
              bN(Me, Ne, this, ee);
              const ye = this[he],
                te = this.constructor;
              void 0 !== Ye && null !== Ye && Ye[he] ? (ye.root?.remove(Ye[he]), te[le](ye, Pe, qe.DELETE_AND_ADD)) : te[le](ye, Pe, qe.ADD), Me[he]?.setParent(this, ye.root, Pe)
            } else void 0 !== Ye && null !== Ye && this[he].delete(Pe);
            ye[Pe] = Me
          }
        }
      }(ee, Pe, Ne), {
        get: function() {
          return this[Fe][Pe]
        },
        set: ye,
        enumerable: !0,
        configurable: !0
      }
    }

    function ZM() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Pe, Ne) {
        const Me = IP.initialize(Pe.constructor);
        IP.setDeprecated(Me, Ne), ee && (Me[Ze] ??= {}, Me[Ze][Ne] = {
          get: function() {
            throw new Error(`${Ne} is deprecated.`)
          },
          set: function(ee) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Pe, Ne, Me[Ze][Ne]))
      }
    }
    let jM = !1;

    function KM(ee, Pe, Ne) {
      jM || (jM = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Me in Pe) VM(Pe[Me], Ne)(ee.prototype, Me);
      return ee
    }

    function zM(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kM;
      if (null == ee || "object" !== typeof ee) throw new Error(`schema(): first argument must be a fields object (got ${typeof ee}).`);
      const Me = {},
        qe = {},
        ye = {},
        Ye = {},
        te = (ee, Pe) => {
          if (Pe.hasDefault)((ee, Pe) => {
            "function" === typeof Pe ? Ye[ee] = Pe : Pe && "function" === typeof Pe.clone ? Ye[ee] = () => Pe.clone() : ye[ee] = Pe
          })(ee, Pe.default);
          else if (!Pe.optional) {
            const Ne = function(ee) {
              if (ee && "object" === typeof ee) {
                if (void 0 !== ee.array) return () => new NM;
                if (void 0 !== ee.map) return () => new qM;
                if (void 0 !== ee.set) return () => new YM;
                if (void 0 !== ee.collection) return () => new yM;
                if (void 0 !== ee.stream) return () => new tM
              } else if ("function" === typeof ee && kM.is(ee) && (!ee.prototype.initialize || 0 === ee.prototype.initialize.length)) return () => new ee
            }(Pe.type);
            Ne && (Ye[ee] = Ne)
          }
        },
        le = {},
        se = [],
        Qe = [],
        xe = {},
        Re = [],
        Le = [],
        me = {},
        he = [];
      for (const Fe in ee) {
        const Ne = ee[Fe],
          ye = `schema(${Pe?`'${Pe}'`:""}): field '${Fe}'`;
        if (sM(Ne)) {
          const ee = Ne.toDefinition();
          if (ee.noSync) {
            if (void 0 !== ee.view || ee.unreliable || ee.patchOnly || ee.fullStateOnly || ee.stream) throw new Error(`${ye} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            te(Fe, ee);
            continue
          }
          if (ee.patchOnly && ee.fullStateOnly) throw new Error(`${ye} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Pe = GP(ee.type, ye);
          if ("function" === typeof Pe && !kM.is(Pe)) throw new Error(`${ye} is a synced ref to non-Schema class '${Pe.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Me[Fe] = Pe, void 0 !== ee.view && (le[Fe] = ee.view), ee.unreliable && se.push(Fe), ee.patchOnly && Qe.push(Fe), ee.deprecated && (xe[Fe] = ee.deprecatedThrows), ee.fullStateOnly && Re.push(Fe), ee.stream && Le.push(Fe), void 0 !== ee.streamPriority && (me[Fe] = ee.streamPriority), ee.optional && he.push(Fe), te(Fe, ee)
        } else {
          if ("function" !== typeof Ne) throw new Error(`${ye} must be a t.* builder, Schema subclass, or method (got ${typeof Ne}).`);
          kM.is(Ne) ? (Me[Fe] = Ne, Ne.prototype.initialize && 0 !== Ne.prototype.initialize.length || (Ye[Fe] = () => new Ne)) : qe[Fe] = Ne
        }
      }
      const ue = ee => {
          for (const Pe in ye) ee[Pe] = ye[Pe];
          for (const Pe in Ye) ee[Pe] = Ye[Pe]()
        },
        He = () => {
          const ee = {};
          return ue(ee), ee
        },
        Xe = "function" === typeof qe.initialize,
        de = qe.initialize ?? Ne._initialize,
        Ve = class extends Ne {
          constructor() {
            for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
            const qe = Pe[0];
            void 0 === qe ? (super(), ue(this)) : super(Object.assign(He(), Xe ? (ee => {
              const Pe = Object.keys(Me),
                Ne = {};
              for (const Me in ee) Pe.includes(Me) || (Ne[Me] = ee[Me]);
              return Ne
            })(qe) : qe)), de && new.target === Ve && de.apply(this, Pe)
          }
        };
      Pe && Object.defineProperty(Ve, "name", {
        value: Pe
      }), IP.setFields(Ve, Me), Ve._getDefaultValues = He, Ve._initialize = de, Object.assign(Ve.prototype, qe);
      for (const Fe in le) uM(le[Fe])(Ve.prototype, Fe);
      for (const Fe of se) HM(Ve.prototype, Fe);
      for (const Fe of Qe) XM(Ve.prototype, Fe);
      for (const Fe in xe) ZM(xe[Fe])(Ve.prototype, Fe);
      if (Re.length > 0 || Le.length > 0) {
        const ee = Ve[Symbol.metadata];
        for (const Pe of Re) IP.setFullStateOnly(ee, Pe);
        for (const Pe of Le) IP.setStream(ee, Pe);
        for (const Pe in me) IP.setStreamPriority(ee, Pe, me[Pe])
      }
      if (he.length > 0) {
        const ee = Ve[Symbol.metadata];
        for (const Pe of he) ee[ee[Pe]].optional = !0
      }
      return Ve.extend = (ee, Pe) => zM(ee, Pe, Ve), Ve
    }

    function WM(ee) {
      const Pe = ee[he].root,
        Ne = {
          ops: {},
          refs: []
        };
      let Me = Pe.changes.next;
      for (; Me;) {
        const ee = Me.changeTree;
        void 0 !== ee ? (Ne.refs.push(`refId#${ee.ref[te]}`), ee.forEach(((ee, Pe) => {
          if (ee < 0 || !Pe) return;
          const Me = qe[Pe];
          Ne.ops[Me] || (Ne.ops[Me] = 0), Ne.ops[Me]++
        })), Me = Me.next) : Me = Me.next
      }
      return Ne
    }
    class kM {
      static[se] = AN;
      static[Qe] = iN;
      [te];
      [Fe];
      static initialize(ee) {
        Object.defineProperty(ee, he, {
          value: new DN(ee),
          enumerable: !1,
          writable: !0
        }), ee[Fe] = []
      }
      static initializeForDecoder() {
        const ee = Object.create(this.prototype);
        return vN(ee), ee[Fe] = [], ee
      }
      static reset(ee) {
        const Pe = ee?.[he];
        if (void 0 === Pe || "function" !== typeof Pe.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Pe.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ee.constructor.name}) with multiple parents.`);
        ee[de]()
      } [de]() {
        const ee = this.constructor[Symbol.metadata],
          Pe = ee?.[We] ?? [],
          Ne = this[Fe];
        for (let Me = 0; Me < Pe.length; Me++) {
          const ee = Ne[Pe[Me]];
          ee?.[de]?.()
        }
        this[he].recycle(), this[te] = void 0
      }
      static is(ee) {
        const Pe = ee[Symbol.metadata];
        return "object" === typeof Pe && null !== Pe
      }
      static isSchema(ee) {
        return "function" === typeof ee?.assign
      }
      static[le](ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qe.ADD;
        ee.change(Pe, Ne)
      }
      static[xe](ee, Pe, Ne) {
        const Me = ee.constructor[Symbol.metadata],
          qe = Me[Pe]?.tag;
        return void 0 === Ne ? void 0 === qe : void 0 === qe || (qe === mM ? Ne.isChangeTreeVisible(ee[he]) : Ne.hasTagOnTree(ee[he], qe))
      }
      constructor(ee) {
        kM.initialize(this), ee && kM.assignProps(this, ee)
      }
      assign(ee) {
        return kM.assignProps(this, ee), this
      }
      static assignProps(ee, Pe) {
        const Ne = ee.constructor[Symbol.metadata];
        if (Ne && void 0 !== Ne[ze])
          for (let qe = 0; qe <= Ne[ze]; qe++) {
            const Me = Ne[qe];
            if (!Me) continue;
            const ye = Pe[Me.name];
            void 0 !== ye && (ee[Me.name] = ye)
          }
        const Me = Object.keys(Pe);
        for (let qe = 0; qe < Me.length; qe++) {
          const ye = Me[qe];
          Ne && void 0 !== Ne[ye] || (ee[ye] = Pe[ye])
        }
      }
      restore(ee) {
        const Pe = this.constructor[Symbol.metadata];
        for (const Ne in Pe) {
          const Me = Pe[Ne],
            qe = Me.name,
            ye = Me.type,
            Ye = ee[qe];
          if (void 0 !== Ye && null !== Ye)
            if ("string" === typeof ye) this[qe] = Ye;
            else if (kM.is(ye)) {
            const ee = new ye;
            ee.restore(Ye), this[qe] = ee
          } else if ("object" === typeof ye) {
            const ee = Object.keys(ye)[0],
              Pe = ye[ee];
            if ("map" === ee) {
              const ee = this[qe];
              for (const Ne in Ye)
                if (kM.is(Pe)) {
                  const Me = new Pe;
                  Me.restore(Ye[Ne]), ee.set(Ne, Me)
                } else ee.set(Ne, Ye[Ne])
            } else if ("array" === ee) {
              const ee = this[qe];
              for (let Ne = 0; Ne < Ye.length; Ne++)
                if (kM.is(Pe)) {
                  const Me = new Pe;
                  Me.restore(Ye[Ne]), ee.push(Me)
                } else ee.push(Ye[Ne])
            }
          }
        }
        return this
      }
      setDirty(ee, Pe) {
        const Ne = this.constructor[Symbol.metadata];
        this[he].change(Ne[Ne[ee]].index, Pe)
      }
      pauseTracking() {
        this[he].pause()
      }
      resumeTracking() {
        this[he].resume()
      }
      untracked(ee) {
        return this[he].untracked(ee)
      }
      get isTrackingPaused() {
        return this[he].paused
      }
      clone() {
        const ee = Object.create(this.constructor.prototype);
        kM.initialize(ee);
        const Pe = this.constructor[Symbol.metadata];
        for (const Ne in Pe) {
          const Me = Pe[Ne].name;
          "object" === typeof this[Me] && "function" === typeof this[Me]?.clone ? ee[Me] = this[Me].clone() : ee[Me] = this[Me]
        }
        return ee
      }
      toJSON() {
        const ee = {},
          Pe = this.constructor[Symbol.metadata];
        for (const Ne in Pe) {
          const Me = Pe[Ne],
            qe = Me.name;
          Me.deprecated || null === this[qe] || "undefined" === typeof this[qe] || (ee[qe] = "function" === typeof this[qe].toJSON ? this[qe].toJSON() : this[qe])
        }
        return ee
      }
      discardAllChanges() {
        this[he].discardAll()
      } [Re](ee) {
        return this[this.constructor[Symbol.metadata][ee].name]
      } [Le](ee) {
        this[this.constructor[Symbol.metadata][ee].name] = void 0
      }
      static debugRefIds(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 ? arguments[3] : void 0,
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const ye = Pe ? ` - ${JSON.stringify(ee.toJSON())}` : "",
          Ye = ee[he],
          le = ee[te],
          se = Me ? Me.root.refCount[le] : Ye.refCount,
          Qe = se > 1 ? ` [\xd7${se}]` : "";
        let xe = `${function(ee){return new Array(ee).fill(0).map(((Pe,Ne)=>Ne===ee-1?"\u2514\u2500 ":"   ")).join("")}(Ne)}${qe}${ee.constructor.name} (refId: ${le})${Qe}${ye}\n`;
        return Ye.forEachChild(((qe, ye) => {
          let Ye = ye;
          "number" === typeof ye && ee.$indexes && (Ye = ee.$indexes.get(ye) ?? ye);
          const te = void 0 !== ee.forEach && void 0 !== Ye ? `["${Ye}"]: ` : "";
          xe += this.debugRefIds(qe.ref, Pe, Ne + 1, Me, te)
        })), xe
      }
      static debugRefIdEncodingOrder(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Ne = [],
          Me = ee[he];
        if ("changes" === Pe) {
          let ee = Me.root.changes?.next;
          for (; ee;) ee.changeTree && Ne.push(ee.changeTree.ref[te]), ee = ee.next;
          return Ne
        }
        const qe = "allFilteredChanges" === Pe,
          ye = new Set,
          Ye = ee => {
            ye.has(ee) || (ye.add(ee), ee.isFiltered === qe && Ne.push(ee.ref[te]), ee.forEachChild(((ee, Pe) => Ye(ee))))
          };
        return Ye(Me), Ne
      }
      static debugRefIdsFromDecoder(ee) {
        return this.debugRefIds(ee.state, !1, 0, ee)
      }
      static debugChanges(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = ee[he],
          Me = Pe ? "allChanges" : "changes";
        let ye = `${ee.constructor.name} (${ee[te]}) -> .${Me}:\n`;
        return Pe ? Ne.forEachLive((ee => {
          ye += `- [${ee}]: ADD (${JSON.stringify(Ne.getValue(Number(ee),!0))})\n`
        })) : Ne.forEach(((ee, Pe) => {
          ee < 0 || !Pe || (ye += `- [${ee}]: ${qe[Pe]} (${JSON.stringify(Ne.getValue(Number(ee),!1))})\n`)
        })), ye
      }
    }
    ye(kM);
    const DM = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class JM {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ee = {};
        for (const Pe in this.changeTrees) ee[Pe] = this.changeTrees[Pe].refCount;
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
        this.types.hasFilters && (ee.flags & WN || (ee.flags |= WN, this.pendingFilterRefresh.push(ee)))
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
        const Pe = ee.id;
        for (const Ne of this.streamTrees) Ne._dropView(Pe)
      }
      forEachActiveView(ee) {
        for (const [Pe, Ne] of this.activeViews) {
          const Me = Ne.deref();
          if (void 0 !== Me) ee(Me);
          else {
            this.activeViews.delete(Pe);
            for (const ee of this.streamTrees) ee._dropView(Pe)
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
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ee, this.nextUniqueId = Pe
      }
      add(ee) {
        const Pe = ee.ref;
        void 0 === Pe[te] && (DM.value = this.nextUniqueId++, Object.defineProperty(Pe, te, DM));
        const Ne = Pe[te],
          Me = void 0 === this.changeTrees[Ne];
        Me && (this.changeTrees[Ne] = ee), ee.needsRestage && (ee.needsRestage = !1, ee.forEachLiveWithCtx(ee, NN));
        const qe = Me ? 0 : ee.refCount;
        return ee.refCount = qe + 1, qe > 0 && this.enqueueFilterRefresh(ee), Me
      }
      remove(ee) {
        const Pe = ee.refCount - 1;
        if (Pe <= 0) {
          if (ee.root = void 0, delete this.changeTrees[ee.ref[te]], ee.isStreamCollection) {
            const Pe = ee.ref;
            Pe._unregister?.(), this.unregisterStream(Pe)
          }
          this.removeFromQueue(ee), this.removeFromUnreliableQueue(ee), ee.refCount = 0, ee.needsRestage = !0, ee.forEachChild(((Pe, Ne) => {
            Pe.removeParent(ee.ref) && (void 0 === Pe.parentRef || Pe.refCount > 0 ? this.remove(Pe) : this.moveNextToParent(Pe))
          }))
        } else ee.refCount = Pe, this.enqueueFilterRefresh(ee), this.recursivelyMoveNextToParent(ee);
        return Pe
      }
      recursivelyMoveNextToParent(ee) {
        this.moveNextToParent(ee), ee.forEachChild(((ee, Pe) => this.recursivelyMoveNextToParent(ee)))
      }
      moveNextToParent(ee) {
        ee.changesNode && this._moveNextToParentInList(this.changes, ee, ee.changesNode, "changesNode"), ee.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ee, ee.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ee, Pe, Ne, Me) {
        const qe = Pe.parent;
        if (!qe || !qe[he]) return;
        const ye = qe[he][Me];
        ye && ye !== Ne && (Ne.position > ye.position || (Ne.prev ? Ne.prev.next = Ne.next : ee.next = Ne.next, Ne.next ? Ne.next.prev = Ne.prev : ee.tail = Ne.prev, Ne.prev = ee.tail, Ne.next = void 0, ee.tail.next = Ne, ee.tail = Ne, Ne.position = ee.nextPosition++))
      }
      enqueueChangeTree(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.changesNode) || (ee.changesNode = this._appendToList(this.changes, ee))
      }
      enqueueUnreliable(ee) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.unreliableChangesNode) || (ee.unreliableChangesNode = this._appendToList(this.unreliableChanges, ee))
      }
      _appendToList(ee, Pe) {
        const Ne = this._nodePool;
        let Me;
        return Ne.length > 0 ? (Me = Ne.pop(), Me.changeTree = Pe, Me.next = void 0, Me.prev = void 0) : Me = {
          changeTree: Pe,
          next: void 0,
          prev: void 0,
          position: 0
        }, ee.next ? (Me.prev = ee.tail, ee.tail.next = Me, ee.tail = Me) : (ee.nextPosition = 0, ee.next = Me, ee.tail = Me), Me.position = ee.nextPosition++, Me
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
      _removeNode(ee, Pe, Ne, Me) {
        return !(!Ne || Ne.changeTree !== Pe) && (Ne.prev ? Ne.prev.next = Ne.next : ee.next = Ne.next, Ne.next ? Ne.next.prev = Ne.prev : ee.tail = Ne.prev, Pe[Me] = void 0, this.releaseNode(Ne), !0)
      }
    }

    function vM(ee, Pe) {
      if (-1 === Pe || Pe >= ee.length) return !1;
      const Ne = ee.length - 1;
      for (let Me = Pe; Me < Ne; Me++) ee[Me] = ee[Me + 1];
      return ee.length = Ne, !0
    }

    function pM(ee, Pe, Ne) {
      const Me = ~Ne,
        qe = ee.changeTrees;
      for (const ye in qe) {
        const ee = qe[ye],
          Ne = ee.visibleViews;
        void 0 !== Ne && Pe < Ne.length && (Ne[Pe] &= Me);
        const Ye = ee.subscribedViews;
        void 0 !== Ye && Pe < Ye.length && (Ye[Pe] &= Me);
        const te = ee.tagViews;
        void 0 !== te && te.forEach((ee => {
          Pe < ee.length && (ee[Pe] &= Me)
        }))
      }
    }
    const AM = new FinalizationRegistry((ee => {
      let {
        root: Pe,
        id: Ne,
        slot: Me,
        bit: qe
      } = ee;
      pM(Pe, Me, qe), Pe.activeViews.delete(Ne);
      for (const ye of Pe.streamTrees) ye._dropView(Ne);
      Pe.releaseViewId(Ne)
    }));

    function nM(ee) {
      if (void 0 === ee) return "undefined";
      if (null === ee) return "null";
      const Pe = typeof ee;
      return "string" === Pe ? JSON.stringify(ee.length > 30 ? `${ee.slice(0,30)}\u2026` : ee) : "object" !== Pe && "function" !== Pe ? `${Pe} ${String(ee)}` : Array.isArray(ee) ? `Array(${ee.length})` : ee.constructor?.name ?? "Object"
    }
    class UM {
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
        void 0 === this._root && (this._root = ee, this.id = ee.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ee.registerView(this), AM.register(this, {
          root: ee,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), pM(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), AM.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ee) {
        const Pe = ee.visibleViews,
          Ne = this._slot;
        return void 0 !== Pe && Ne < Pe.length && 0 !== (Pe[Ne] & this._bit)
      }
      markVisible(ee) {
        const Pe = this._slot;
        let Ne = ee.visibleViews;
        for (void 0 === Ne && (Ne = ee.visibleViews = []); Ne.length <= Pe;) Ne.push(0);
        Ne[Pe] |= this._bit
      }
      unmarkVisible(ee) {
        const Pe = ee.visibleViews;
        if (void 0 === Pe) return;
        const Ne = this._slot;
        Ne < Pe.length && (Pe[Ne] &= ~this._bit)
      }
      isSubscribed(ee) {
        const Pe = ee.subscribedViews,
          Ne = this._slot;
        return void 0 !== Pe && Ne < Pe.length && 0 !== (Pe[Ne] & this._bit)
      }
      _setSubscribed(ee) {
        const Pe = this._slot;
        let Ne = ee.subscribedViews;
        for (void 0 === Ne && (Ne = ee.subscribedViews = []); Ne.length <= Pe;) Ne.push(0);
        Ne[Pe] |= this._bit
      }
      _clearSubscribed(ee) {
        const Pe = ee.subscribedViews;
        if (void 0 === Pe) return;
        const Ne = this._slot;
        Ne < Pe.length && (Pe[Ne] &= ~this._bit)
      }
      hasTagOnTree(ee, Pe) {
        const Ne = ee.tagViews;
        if (void 0 === Ne) return !1;
        const Me = this._slot,
          qe = this._bit;
        for (let ye = Pe; 0 !== ye; ye &= ye - 1) {
          const ee = Ne.get(ye & -ye);
          if (void 0 !== ee && Me < ee.length && 0 !== (ee[Me] & qe)) return !0
        }
        return !1
      }
      addTag(ee, Pe) {
        if (Pe === mM) return;
        let Ne = ee.tagViews;
        void 0 === Ne && (Ne = ee.tagViews = new Map);
        const Me = this._slot,
          qe = this._bit;
        for (let ye = Pe; ye > 0; ye &= ye - 1) {
          const ee = ye & -ye;
          let Pe = Ne.get(ee);
          for (void 0 === Pe && (Pe = [], Ne.set(ee, Pe)); Pe.length <= Me;) Pe.push(0);
          Pe[Me] |= qe
        }
      }
      removeTag(ee, Pe) {
        if (Pe === mM) return;
        const Ne = ee.tagViews;
        if (void 0 === Ne) return;
        const Me = this._slot,
          qe = ~this._bit;
        for (let ye = Pe; ye > 0; ye &= ye - 1) {
          const ee = Ne.get(ye & -ye);
          void 0 !== ee && Me < ee.length && (ee[Me] &= qe)
        }
      }
      removeAllTagsOnTree(ee) {
        const Pe = ee.tagViews;
        if (void 0 === Pe) return;
        const Ne = this._slot,
          Me = ~this._bit;
        Pe.forEach((ee => {
          Ne < ee.length && (ee[Ne] &= Me)
        }))
      }
      add(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mM,
          Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ee, Pe, Ne, !1)
      }
      _addImmediate(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mM;
        this._add(ee, Pe, !0, !0)
      }
      _add(ee, Pe, Ne, Me) {
        const ye = ee?.[he];
        if (!ye) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${nM(ee)}`), !1;
        const Ye = ye.parent;
        if (!Ye && 0 !== ee[te]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${ye.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== ye.root && this._bindRoot(ye.root);
        const le = Ye?.[he];
        if (!Me && le?.isStreamCollection) return vP(Ye, this.id, ye.parentIndex), !0;
        const se = ee.constructor[Symbol.metadata],
          Qe = this.isVisible(ye);
        if (!this.iterable || !Ne || Qe && -1 !== this.items.indexOf(ee) || this.items.push(ee), this.markVisible(ye), Ne && Ye && this.addParentOf(ye, Pe), !Me && ye.isStreamCollection) return !0;
        if (Pe === mM && ye.isNew) return this._markSubtreeVisible(ye, Pe), !1;
        let xe = this.changes.get(ee[te]);
        void 0 === xe && (xe = new Map, this.changes.set(ee[te], xe));
        let Re = !1;
        const Le = ye.encDescriptor.tags;
        if (ye.forEachChild(((ee, Ne) => {
            const Me = Le[Ne];
            if (void 0 !== Me) {
              if (!(Me === mM || Pe !== mM && 0 !== (Me & Pe))) return
            }
            this.add(ee.ref, Pe, !1) && (Re = !0)
          })), Pe !== mM) {
          this.addTag(ye, Pe);
          const ee = se?.[De];
          if (void 0 !== ee)
            for (let Ne = Pe; Ne > 0; Ne &= Ne - 1) ee[Ne & -Ne]?.forEach((ee => {
              ye.getChange(ee) !== qe.DELETE && xe.set(ee, qe.ADD)
            }))
        }
        if ((Pe === mM || !Qe) && (!ye.isNew || Re))
          if (ye.isArray && "string" !== typeof ye.refTarget[ue]) ye.refTarget.items.length > 0 && (xe.set(-1, qe.ADD), Re = !0);
          else {
            const ee = ye.encDescriptor.tags;
            ye.forEachLive((Ne => {
              const Me = ee[Ne];
              (void 0 === Me || Me === mM || Pe !== mM && 0 !== (Me & Pe)) && (xe.set(Ne, qe.ADD), Re = !0)
            }))
          } return Re
      }
      _markSubtreeVisible(ee, Pe) {
        const Ne = ee.encDescriptor.tags;
        ee.forEachChild(((ee, Me) => {
          const qe = Ne[Me];
          if (void 0 !== qe) {
            if (!(qe === mM || Pe !== mM && 0 !== (qe & Pe))) return
          }
          ee.isNew ? (this.markVisible(ee), this._markSubtreeVisible(ee, Pe)) : this._add(ee.ref, Pe, !1, !1)
        }))
      }
      addParentOf(ee, Pe) {
        const Ne = ee.parent[he],
          Me = ee.parentIndex;
        this.isVisible(Ne) || this.markVisible(Ne);
        const ye = Ne.parent?.[he];
        if (ye && this.addParentOf(Ne, Pe), Ne.hasFilteredFields && Ne.getChange(Me) !== qe.DELETE) {
          let ye = this.changes.get(Ne.ref[te]);
          void 0 === ye && (ye = new Map, this.changes.set(Ne.ref[te], ye));
          const Ye = Ne.encDescriptor.tags[Me];
          void 0 !== Ye && Ye !== mM && 0 !== (Ye & Pe) && this.addTag(Ne, Pe), ye.set(Ne.isArray ? ee : Me, qe.ADD)
        }
      }
      _touchAncestorsOf(ee) {
        let Pe = ee.parent?.[he];
        if (void 0 === Pe) return;
        const Ne = [];
        for (; void 0 !== Pe;) {
          if (Pe.hasFilteredFields) {
            const ee = Pe.ref[te];
            if (this.changes.has(ee)) break;
            Ne.push(Pe)
          }
          Pe = Pe.parent?.[he]
        }
        for (let Me = Ne.length - 1; Me >= 0; Me--) this.changes.set(Ne[Me].ref[te], new Map)
      }
      remove(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mM,
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = ee?.[he];
        if (!Me) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${nM(ee)}`), this;
        const ye = Me.parent?.[he];
        if (ye?.isStreamCollection) return this.unmarkVisible(Me), this.iterable && !Ne && vM(this.items, this.items.indexOf(ee)),
          function(ee, Pe, Ne, Me, ye) {
            const Ye = ee._stream;
            if (void 0 === Ye) return !1;
            const te = Ye.pendingByView.get(Pe);
            if (te?.has(Me)) return te.delete(Me), !1;
            const le = Ye.sentByView.get(Pe);
            if (le?.has(Me)) {
              le.delete(Me);
              let ee = ye.get(Ne);
              return void 0 === ee && (ee = new Map, ye.set(Ne, ee)), ee.set(Me, qe.DELETE), !0
            }
          }(Me.parent, this.id, Me.parent[te], Me.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Me), this;
        if (Me.isStreamCollection) {
          this.unmarkVisible(Me), this.iterable && !Ne && vM(this.items, this.items.indexOf(ee));
          const Pe = Me.ref,
            ye = Pe._stream;
          if (void 0 !== ye) {
            ye.pendingByView.get(this.id)?.clear();
            const ee = ye.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              const Ne = Pe[te];
              let Me = this.changes.get(Ne);
              void 0 === Me && (Me = new Map, this.changes.set(Ne, Me));
              for (const Pe of ee) Me.set(Pe, qe.DELETE);
              ee.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Me), this.iterable && !Ne && vM(this.items, this.items.indexOf(ee));
        const Ye = Me.ref,
          le = Ye.constructor[Symbol.metadata],
          se = Ye[te];
        this._touchAncestorsOf(Me);
        let Qe = this.changes.get(se);
        if (void 0 === Qe && (Qe = new Map, this.changes.set(se, Qe)), Pe === mM) {
          const ee = Me.parent;
          if (ee && !IP.isValidInstance(ee) && Me.isFiltered) {
            const Pe = ye.isArray ? Me : Me.parentIndex,
              Ne = ee[te];
            let Ye = this.changes.get(Ne);
            void 0 === Ye ? (Ye = new Map, this.changes.set(Ne, Ye)) : Ye.get(Pe) === qe.ADD && this._dropPendingEntries(Me), Ye.set(Pe, qe.DELETE), this._recursiveDeleteVisibleChangeTree(Me)
          } else le?.[ke]?.forEach((ee => this._removeViewField(Me, Qe, ee)))
        } else {
          const ee = le?.[De];
          if (void 0 !== ee)
            for (let Ne = Pe; Ne > 0; Ne &= Ne - 1) ee[Ne & -Ne]?.forEach((ee => this._removeViewField(Me, Qe, ee)))
        }
        return void 0 === Pe ? this.removeAllTagsOnTree(Me) : this.removeTag(Me, Pe), this
      }
      has(ee) {
        return this.isVisible(ee[he])
      }
      hasTag(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mM;
        return this.hasTagOnTree(ee[he], Pe)
      }
      subscribe(ee, Pe) {
        const Ne = ee?.[he];
        if (!Ne) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${nM(ee)}`), this;
        if (void 0 === this._root && void 0 !== Ne.root && this._bindRoot(Ne.root), void 0 !== Pe)
          if (Ne.isStreamCollection) {
            const Ne = zP(ee);
            null === Pe ? Ne.priorityByView?.delete(this.id) : (Ne.priorityByView ??= new Map).set(this.id, Pe)
          } else {
            const Pe = ee?.constructor?.name ?? "collection",
              Me = Ne.parent;
            if (void 0 === Me) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Pe} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ee = Me?.constructor?.[Symbol.metadata]?.[Ne.parentIndex]?.name,
                qe = ee ? `${Me.constructor.name}#${ee}` : Pe;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${qe} is a ${Pe}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Ne)) return this;
        const Me = void 0 !== Ne.parent && !this.isVisible(Ne);
        if (Me ? (this.addParentOf(Ne, mM), this._add(ee, mM, !1, !1)) : this.markVisible(Ne), this._setSubscribed(Ne), Ne.isStreamCollection) {
          const Pe = ee;
          Ne.forEachChild(((ee, Ne) => {
            vP(Pe, this.id, Ne)
          }))
        } else Me || Ne.forEachChild((ee => {
          this.markVisible(ee)
        }));
        return this
      }
      unsubscribe(ee) {
        const Pe = ee?.[he];
        if (!Pe) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${nM(ee)}`), this;
        if (!this.isSubscribed(Pe)) return this;
        this._clearSubscribed(Pe);
        const Ne = Pe.ref[te];
        if (Pe.isStreamCollection) {
          const Pe = ee._stream;
          if (void 0 !== Pe) {
            Pe.pendingByView.get(this.id)?.clear();
            const ee = Pe.sentByView.get(this.id);
            if (void 0 !== ee && ee.size > 0) {
              let Pe = this.changes.get(Ne);
              void 0 === Pe && (Pe = new Map, this.changes.set(Ne, Pe));
              for (const Ne of ee) Pe.set(Ne, qe.DELETE);
              ee.clear()
            }
          }
        } else {
          const ee = Pe.isArray;
          let Me = this.changes.get(Ne);
          Pe.forEachChild(((Pe, ye) => {
            void 0 === Me && (Me = new Map, this.changes.set(Ne, Me)), Me.set(ee ? Pe : ye, qe.DELETE), this.unmarkVisible(Pe)
          }))
        }
        return this.unmarkVisible(Pe), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ee = 0, Pe = this.items.length; ee < Pe; ee++) this.remove(this.items[ee], mM, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ee) {
        let Pe = this.isVisible(ee);
        if (!Pe && ee.isVisibilitySharedWithParent)
          if (this.isVisible(ee.parent[he])) this.markVisible(ee), Pe = !0;
          else
            for (let Ne = ee.extraParents; void 0 !== Ne; Ne = Ne.next) {
              const Me = Ne.ref[he];
              if (Me.isFiltered && this.isVisible(Me)) {
                this.markVisible(ee), Pe = !0;
                break
              }
            }
        return Pe
      }
      _recursiveDeleteVisibleChangeTree(ee) {
        ee.forEachChild((ee => {
          this.unmarkVisible(ee), this._recursiveDeleteVisibleChangeTree(ee)
        }))
      }
      _dropPendingEntries(ee) {
        this.changes.delete(ee.ref[te]), ee.forEachChild((ee => this._dropPendingEntries(ee)))
      }
      _removeViewField(ee, Pe, Ne) {
        const Me = Pe.get(Ne) === qe.ADD;
        Pe.set(Ne, qe.DELETE);
        const ye = ee.ref[ee.encDescriptor.names[Ne]],
          Ye = ye?.[he];
        Ye && (this.unmarkVisible(Ye), this._recursiveDeleteVisibleChangeTree(Ye), Me && this._dropPendingEntries(Ye))
      }
    }

    function wM(ee) {
      ee.structSwitchEmitted || (ee.shouldEmitSwitch && (ee.buffer[ee.it.offset++] = 255, PP.number(ee.buffer, ee.ref[te], ee.it)), ee.structSwitchEmitted = !0)
    }

    function EM(ee, Pe) {
      gM(ee, Pe, qe.ADD)
    }

    function TM(ee, Pe) {
      if (Pe._fullSyncGen === ee.gen) return;
      Pe._fullSyncGen = ee.gen;
      if (!ee.hasView || ee.view.isChangeTreeVisible(Pe)) {
        const Ne = Pe.encDescriptor;
        ee.changeTree = Pe, ee.ref = Pe.ref, ee.encoder = Ne.encoder, ee.filter = Ne.filter, ee.metadata = Ne.metadata, ee.treeIsFiltered = Pe.isFiltered, ee.isSchema = Ne.isSchema, ee.filterBitmask = Ne.filterBitmask, ee.tags = Ne.tags, ee.structSwitchEmitted = !1, ee.shouldEmitSwitch = ee.hasView || ee.it.offset > ee.initialOffset || Pe !== ee.rootChangeTree, Pe.isArray && Pe.collDirty.size > 0 && (Pe.flags |= 512), qN(Pe, ee, EM)
      }
      HN(Pe, ee, oM)
    }

    function oM(ee, Pe, Ne) {
      TM(ee, Pe)
    }

    function gM(ee, Pe, Ne) {
      if (Pe < 0) {
        if (ee.treeIsFiltered !== ee.emitFiltered) return;
        return wM(ee), void(ee.buffer[ee.it.offset++] = 255 & Math.abs(Pe))
      }
      if ((ee.isSchema ? ee.treeIsFiltered || (Pe < 32 ? 0 !== (ee.filterBitmask & 1 << Pe) : void 0 !== ee.tags[Pe]) : ee.treeIsFiltered) !== ee.emitFiltered) return;
      const Me = ee.isEncodeAll ? qe.ADD : Ne;
      void 0 !== Me && (void 0 === ee.filter || ee.filter(ee.ref, Pe, ee.view)) && (wM(ee), ee.encoder(ee.self, ee.buffer, ee.changeTree, Pe, Me, ee.it, ee.isEncodeAll, ee.hasView, ee.metadata))
    }

    function GM(ee, Pe) {
      const Ne = new Uint8Array(ee.length + Pe.length);
      return Ne.set(ee, 0), Ne.set(Pe, ee.length), Ne
    }
    class rM {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(rM.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ee, Pe) {
        this.context = oP.cache(ee.constructor), this.root = Pe ?? new JM(this.context), this.setState(ee)
      }
      setState(ee) {
        this.state = ee, this.state[he].setRoot(this.root)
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
          Pe = arguments.length > 1 ? arguments[1] : void 0,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Pe, Ne, Me, !1)
      }
      encodeUnreliable() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Pe = arguments.length > 1 ? arguments[1] : void 0,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee.offset;
        return this._encodeChannel(ee, Pe, Ne, Me, !0)
      }
      _encodeChannel(ee, Pe, Ne, Me, qe) {
        this.root.pendingFilterRefresh.length > 0 && YN(this.root);
        const ye = void 0 !== Pe,
          Ye = this.state[he],
          te = this._encodeCtx;
        te.self = this, te.buffer = Ne, te.it = ee, te.view = Pe, te.isEncodeAll = !1, te.hasView = ye, te.emitFiltered = ye;
        let le = qe ? this.root.unreliableChanges : this.root.changes;
        for (; le = le.next;) {
          const Ne = le.changeTree;
          if (ye && !Pe.isChangeTreeVisible(Ne)) continue;
          const se = qe ? Ne.unreliableRecorder : Ne;
          if (!se || !se.has()) continue;
          const Qe = Ne.encDescriptor;
          te.changeTree = Ne, te.ref = Ne.ref, te.encoder = Qe.encoder, te.filter = Qe.filter, te.metadata = Qe.metadata, te.treeIsFiltered = Ne.isFiltered, te.isSchema = Qe.isSchema, te.filterBitmask = Qe.filterBitmask, te.tags = Qe.tags, te.structSwitchEmitted = !1, te.isRootTree = Ne === Ye, te.shouldEmitSwitch = ye || ee.offset > Me || !te.isRootTree, se.forEachWithCtx(te, gM)
        }
        return qe || ye || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Ne, ee), ee.offset > Ne.byteLength ? (Ne = this._resizeBuffer(Ne, ee.offset), ee.offset = Me, this._encodeChannel(ee, Pe, Ne, Me, qe)) : Ne.subarray(0, ee.offset)
      }
      encodeFullSync(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.offset;
        this.root.pendingFilterRefresh.length > 0 && YN(this.root);
        const ye = void 0 !== Me,
          Ye = this.state[he],
          te = this._encodeCtx;
        return te.self = this, te.buffer = Pe, te.it = ee, te.view = Me, te.isEncodeAll = !0, te.hasView = ye, te.emitFiltered = Ne, te.gen = ++this._fullSyncGen, te.initialOffset = qe, te.rootChangeTree = Ye, TM(te, Ye), ee.offset > Pe.byteLength ? (Pe = this._resizeBuffer(Pe, ee.offset), ee.offset = qe, this.encodeFullSync(ee, Pe, Ne, Me, qe)) : Pe.subarray(0, ee.offset)
      }
      _resizeBuffer(ee, Pe) {
        const Ne = Math.ceil(Pe / rM.BUFFER_SIZE) * rM.BUFFER_SIZE,
          Me = new Uint8Array(Ne);
        return Me.set(ee), ee === this.sharedBuffer && (this.sharedBuffer = Me), Me
      }
      encodeAll() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ee, Pe, !1)
      }
      encodeAllView(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const qe = Ne.offset;
        return Me = this.encodeFullSync(Ne, Me, !0, ee, qe), GM(Me.subarray(0, Pe), Me.subarray(qe, Ne.offset))
      }
      ensureCapacity(ee, Pe) {
        if (Pe + rM.BUFFER_SIZE <= ee.byteLength) return ee;
        const Ne = Math.ceil((Pe + rM.BUFFER_SIZE) / rM.BUFFER_SIZE) * rM.BUFFER_SIZE,
          Me = new Uint8Array(Ne);
        return Me.set(ee.subarray(0, Pe)), ee === this.sharedBuffer && (this.sharedBuffer = Me), Me
      }
      encodeView(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          ye = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ye = Ne.offset;
        this._emitStreamPriority(ee);
        for (const le of ee.changes.keys()) {
          const Pe = ee.changes.get(le),
            ye = this.root.changeTrees[le];
          if (void 0 === ye) {
            ee.changes.delete(le);
            continue
          }
          if (0 === Pe.size) continue;
          const Ye = ye.encDescriptor,
            se = Ye.encoder,
            Qe = Ye.metadata,
            xe = ye.ref,
            Le = ye.refTarget;
          Me = this.ensureCapacity(Me, Ne.offset), Me[Ne.offset++] = 255, PP.number(Me, xe[te], Ne);
          for (const [le, me] of Pe) {
            let Pe;
            if (-1 === le) {
              const ee = Le.tmpItems,
                Pe = Le.deletedIndexes;
              for (let Ye = 0; Ye < ee.length; Ye++) void 0 !== ee[Ye] && !0 !== Pe[Ye] && se(this, Me, ye, Ye, qe.ADD, Ne, !1, !0, Qe);
              continue
            }
            if ("number" === typeof le) Pe = le;
            else {
              const Ne = le.indexInParent(xe);
              if (void 0 === Ne) continue;
              if (Pe = Ne, me === qe.ADD && ye.getChange(Pe) === qe.DELETE) {
                ee.changes.delete(le.ref[te]);
                continue
              }
            }
            se(this, Me, ye, Pe, void 0 !== Le[Re](Pe) && me || qe.DELETE, Ne, !1, !0, Qe)
          }
        }
        return ee.changes.clear(), Me = this.encode(Ne, ee, Me), ye ? GM(Me.subarray(0, Pe), Me.subarray(Ye, Ne.offset)) : Me.subarray(Ye, Ne.offset)
      }
      encodeUnreliableView(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const qe = Ne.offset;
        return Me = this.encodeUnreliable(Ne, ee, Me, qe), GM(Me.subarray(0, Pe), Me.subarray(qe, Ne.offset))
      }
      _emitStreamBroadcast(ee, Pe) {
        const Ne = this.root.streamTrees;
        for (const Me of Ne) {
          const Ne = Me,
            ye = Ne[he],
            Ye = Ne[te];
          if (void 0 === Ye) continue;
          const le = Ne._stream,
            se = le.broadcastDeletes,
            Qe = le.broadcastPending,
            xe = le.sentBroadcast,
            Le = se.size > 0,
            me = Qe.size > 0,
            ue = ye.encDescriptor,
            He = ue.encoder,
            Xe = ue.metadata;
          if (Le || me) {
            if (ee[Pe.offset++] = 255, PP.number(ee, Ye, Pe), Le) {
              for (const Ne of se) He(this, ee, ye, Ne, qe.DELETE, Pe, !1, !1, Xe);
              se.clear()
            }
            const Me = le.maxPerTick,
              me = [];
            let ue = 0;
            const de = [];
            for (const Ye of Qe) {
              if (ue >= Me) break;
              const te = Ne[Re](Ye);
              void 0 !== te ? (He(this, ee, ye, Ye, qe.ADD, Pe, !1, !1, Xe), xe.add(Ye), me.push(te), de.push(Ye), ue++) : de.push(Ye)
            }
            for (const ee of de) Qe.delete(ee);
            for (const Ne of me) {
              const Me = Ne[he];
              if (void 0 === Me) continue;
              const ye = Ne[te];
              if (void 0 === ye) continue;
              ee[Pe.offset++] = 255, PP.number(ee, ye, Pe);
              const Ye = Me.encDescriptor,
                le = Ye.encoder,
                se = Ye.metadata;
              Me.forEachLive((Ne => {
                IP.hasUnreliableAtIndex(se, Ne) || le(this, ee, Me, Ne, qe.ADD, Pe, !1, !1, se)
              }))
            }
          }
          for (const Me of xe) {
            const qe = Ne[Re](Me);
            if (void 0 === qe) continue;
            const ye = qe[he];
            if (void 0 === ye || !ye.has()) continue;
            const Ye = qe[te];
            if (void 0 === Ye) continue;
            ee[Pe.offset++] = 255, PP.number(ee, Ye, Pe);
            const le = ye.encDescriptor,
              se = le.encoder,
              Qe = le.metadata;
            ye.forEach(((Ne, Me) => {
              Ne < 0 || IP.hasUnreliableAtIndex(Qe, Ne) || se(this, ee, ye, Ne, Me, Pe, !1, !1, Qe)
            }))
          }
        }
      }
      _emitStreamPriority(ee) {
        const Pe = this.root.streamTrees;
        if (0 === Pe.size) return;
        const Ne = ee.id;
        for (const Me of Pe) {
          const Pe = Me,
            ye = Pe._stream,
            Ye = ye.pendingByView.get(Ne);
          if (void 0 === Ye || 0 === Ye.size) continue;
          const le = ye.priorityByView?.get(Ne),
            se = void 0 !== le,
            Qe = ye.priority,
            xe = ye.maxPerTick,
            Le = [],
            me = [];
          if (se || void 0 !== Qe) {
            const Ne = [],
              Me = [];
            let qe = 0;
            for (const ye of Ye) {
              const Ye = Pe[Re](ye);
              if (void 0 === Ye) {
                me.push(ye);
                continue
              }
              const te = se ? le(Ye) : Qe(ee, Ye);
              if (qe < xe) {
                let ee = qe++;
                for (; ee > 0 && Me[ee - 1] < te;) Me[ee] = Me[ee - 1], Ne[ee] = Ne[ee - 1], ee--;
                Me[ee] = te, Ne[ee] = ye
              } else if (te > Me[xe - 1]) {
                let ee = xe - 1;
                for (; ee > 0 && Me[ee - 1] < te;) Me[ee] = Me[ee - 1], Ne[ee] = Ne[ee - 1], ee--;
                Me[ee] = te, Ne[ee] = ye
              }
            }
            for (let ee = 0; ee < qe; ee++) Le.push(Ne[ee])
          } else
            for (const ee of Ye) {
              if (Le.length >= xe) break;
              Le.push(ee)
            }
          for (const ee of me) Ye.delete(ee);
          const ue = Le.length;
          let He = ye.sentByView.get(Ne);
          void 0 === He && (He = new Set, ye.sentByView.set(Ne, He));
          for (let Ne = 0; Ne < ue; Ne++) {
            const Me = Le[Ne],
              ye = Pe[Re](Me);
            if (void 0 === ye) {
              Ye.delete(Me);
              continue
            }
            ee._addImmediate(ye);
            const le = ye[he];
            if (void 0 !== le) {
              const Pe = ye[te];
              let Ne = ee.changes.get(Pe);
              void 0 === Ne && (Ne = new Map, ee.changes.set(Pe, Ne));
              const Me = le.metadata;
              le.forEachLive((ee => {
                IP.hasUnreliableAtIndex(Me, ee) || Ne.set(ee, qe.ADD)
              }))
            }
            Ye.delete(Me), He.add(Me)
          }
        }
      }
      discardChanges() {
        const ee = this.root.changes;
        let Pe = ee.next;
        const Ne = this.root;
        for (; Pe;) {
          const ee = Pe.next;
          Pe.changeTree.endEncode(), Ne.releaseNode(Pe), Pe = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      discardUnreliableChanges() {
        const ee = this.root.unreliableChanges;
        let Pe = ee.next;
        const Ne = this.root;
        for (; Pe;) {
          const ee = Pe.next;
          Pe.changeTree.endEncodeUnreliable(), Ne.releaseNode(Pe), Pe = ee
        }
        ee.next = void 0, ee.tail = void 0
      }
      tryEncodeTypeId(ee, Pe, Ne, Me) {
        const qe = this.context.getTypeId(Pe),
          ye = this.context.getTypeId(Ne);
        void 0 !== ye ? qe !== ye && (ee[Me.offset++] = 213, PP.number(ee, ye, Me)) : console.warn(`@colyseus/schema WARNING: Class "${Ne.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const Pe = 0 === ee.activeViews.size;
        for (const Ne of ee.streamTrees)
          if (Pe ? JP(Ne) : DP(Ne, ee)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class BM extends Error {
      constructor(ee) {
        super(ee), this.name = "DecodingWarning"
      }
    }
    const CM = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class fM {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ee, Pe), void 0 === Pe[te] ? (CM.value = ee, Object.defineProperty(Pe, te, CM)) : Pe[te] !== ee && (Pe[te] = ee), Ne && (this.refCount[ee] = (this.refCount[ee] || 0) + 1), this.deletedRefs.has(ee) && this.deletedRefs.delete(ee)
      }
      removeRef(ee) {
        const Pe = this.refCount[ee];
        if (void 0 !== Pe)
          if (0 !== Pe)(this.refCount[ee] = Pe - 1) <= 0 && this.deletedRefs.add(ee);
          else try {
            const Pe = this.refs.get(ee);
            throw new BM(`trying to remove refId '${ee}' with 0 refCount (${Pe.constructor.name}: ${JSON.stringify(Pe)})`)
          } catch (yq) {
            console.warn(yq)
          } else try {
            throw new BM("trying to remove refId that doesn't exist: " + ee)
          } catch (yq) {
            console.warn(yq)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ee => {
          if (this.refCount[ee] > 0) return;
          const Pe = this.refs.get(ee),
            Ne = Pe.constructor[Symbol.metadata];
          if (null != Ne)
            for (const Me in Ne) {
              const ee = Pe[Ne[Me].name];
              if ("object" === typeof ee && ee) {
                const Pe = ee[te];
                void 0 === Pe || this.deletedRefs.has(Pe) || this.removeRef(Pe)
              }
            } else "function" === typeof Pe[ue] && Array.from(Pe.values()).forEach((ee => {
              const Pe = ee[te];
              void 0 === Pe || this.deletedRefs.has(Pe) || this.removeRef(Pe)
            }));
          this.refs.delete(ee), delete this.refCount[ee], delete this.callbacks[ee]
        })), this.deletedRefs.clear()
      }
      addCallback(ee, Pe, Ne) {
        if (void 0 === ee) {
          const ee = "number" === typeof Pe ? qe[Pe] : Pe;
          throw new Error(`Can't addCallback on '${ee}' (refId is undefined)`)
        }
        return this.callbacks[ee] || (this.callbacks[ee] = {}), this.callbacks[ee][Pe] || (this.callbacks[ee][Pe] = []), this.callbacks[ee][Pe].push(Ne), () => this.removeCallback(ee, Pe, Ne)
      }
      removeCallback(ee, Pe, Ne) {
        const Me = this.callbacks?.[ee]?.[Pe]?.indexOf(Ne);
        void 0 !== Me && -1 !== Me && vM(this.callbacks[ee][Pe], Me)
      }
    }
    class IM {
      context;
      state;
      root;
      currentRefId = 0;
      Bp;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ee, Pe) {
        this.setState(ee), this.context = Pe || new oP(ee.constructor)
      }
      setState(ee) {
        this.state = ee, this.root = new fM, this.root.addRef(0, ee)
      }
      decode(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const qe = void 0 !== this.Bp ? [] : null,
          ye = this.root,
          Ye = ee.byteLength;
        let te = Ne.constructor[Qe];
        for (this.currentRefId = 0; Pe.offset < Ye;) {
          if (ee[Pe.offset] == Me) {
            Pe.offset++, Ne[Ve]?.();
            const Me = dP.number(ee, Pe),
              qe = ye.refs.get(Me);
            qe ? (Ne = qe, te = Ne.constructor[Qe], this.currentRefId = Me) : (console.error(`"refId" not found: ${Me}`, {
              previousRef: Ne,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ee, Pe, Ye));
            continue
          } - 1 !== te(this, ee, Pe, Ne, qe) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ee, Pe, Ye))
        }
        return Ne[Ve]?.(), null !== this.resyncVisited && function(ee, Pe) {
          ee.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : oN(ee, ee.state, new Set, Pe)
        }(this, qe), null !== qe && this.Bp?.(qe), ye.garbageCollectDeletedRefs(), qe
      }
      decodeResync(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ee, Pe)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ee, Pe, Ne) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const qe = {
          offset: Pe.offset
        };
        for (; Pe.offset < Ne && (ee[Pe.offset] !== Me || (qe.offset = Pe.offset + 1, !this.root.refs.has(dP.number(ee, qe))));) Pe.offset++
      }
      getInstanceType(ee, Pe, Ne) {
        let Me;
        if (213 === ee[Pe.offset]) {
          Pe.offset++;
          const Ne = dP.number(ee, Pe);
          Me = this.context.get(Ne)
        }
        return Me || Ne
      }
      createInstanceOfType(ee) {
        return ee.initializeForDecoder()
      }
      removeChildRefs(ee, Pe) {
        const Ne = "string" !== typeof ee[ue],
          Me = ee[te];
        ee.forEach(((ye, Ye) => {
          Pe?.push({
            ref: ee,
            refId: Me,
            op: qe.DELETE,
            field: Ye,
            value: void 0,
            previousValue: ye
          }), Ne && this.root.removeRef(ye[te])
        }))
      }
    }
    const iM = zM({
        min: LM.float64(),
        max: LM.float64(),
        bits: LM.uint8(),
        mode: LM.uint8()
      }, "QuantizedDescriptor"),
      OM = zM({
        name: LM.string(),
        type: LM.string(),
        referencedType: LM.number(),
        childPrimitive: LM.string(),
        quantized: LM.ref(iM).optional()
      }, "ReflectionField"),
      cM = zM({
        id: LM.number(),
        extendsId: LM.number(),
        fields: LM.array(OM)
      }, "ReflectionType"),
      aM = zM({
        types: LM.array(cM),
        rootType: LM.number()
      }, "Reflection");

    function bM(ee) {
      const Pe = ee.root,
        Ne = Pe.callbacks,
        Me = new WeakMap;
      let ye;

      function Ye(ee, Ne) {
        let se = Ne.instance?.constructor[Symbol.metadata] || ee,
          Qe = Ne.instance && "function" === typeof Ne.instance.forEach || ee && !kM.is(ee);
        if (se && !Qe) {
          const ee = function(ee, qe, Ye, le) {
            return le && void 0 !== Ne.instance[qe] && !Me.has(ye) && Ye(Ne.instance[qe], void 0), Pe.addCallback(ee[te], qe, Ye)
          };
          return new Proxy({
            listen: function(Pe, qe) {
              let Ye = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Ne.instance) return ee(Ne.instance, Pe, qe, Ye);
              {
                let te = () => {};
                return Ne.onInstanceAvailable(((Ne, le) => {
                  te = ee(Ne, Pe, qe, Ye && le && !Me.has(ye))
                })), () => te()
              }
            },
            onChange: function(ee) {
              return Pe.addCallback(Ne.instance[te], qe.REPLACE, ee)
            },
            bindTo: function(ee, Me) {
              return Me || (Me = Object.keys(se).map((ee => se[ee].name))), Pe.addCallback(Ne.instance[te], qe.REPLACE, (() => {
                Me.forEach((Pe => ee[Pe] = Ne.instance[Pe]))
              }))
            }
          }, {
            get(ee, Pe) {
              const Me = se[se[Pe]];
              if (Me) {
                const ee = Ne.instance?.[Pe],
                  qe = Me => {
                    const qe = le(Ne.instance).listen(Pe, ((ee, Pe) => {
                      Me(ee, !1), qe?.()
                    }), !1);
                    void 0 !== ee?.[te] && Me(ee, !0)
                  };
                return Ye(Me.type, {
                  instance: void 0 !== ee?.[te] && ee,
                  parentInstance: Ne.instance,
                  onInstanceAvailable: qe
                })
              }
              return ee[Pe]
            },
            has: (ee, Pe) => void 0 !== se[Pe],
            set(ee, Pe, Ne) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Pe) {
              throw new Error("not allowed")
            }
          })
        } {
          const ee = function(ee, Ne, Ye) {
              return Ye && ee.forEach(((ee, Pe) => Ne(ee, Pe))), Pe.addCallback(ee[te], qe.ADD, ((ee, Pe) => {
                Me.set(Ne, !0), ye = Ne, Ne(ee, Pe), Me.delete(Ne), ye = void 0
              }))
            },
            Ye = function(ee, Ne) {
              return Pe.addCallback(ee[te], qe.DELETE, Ne)
            },
            le = function(ee, Ne) {
              return Pe.addCallback(ee[te], qe.REPLACE, Ne)
            };
          return new Proxy({
            dW: function(Pe) {
              let qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Ne.instance) return ee(Ne.instance, Pe, qe && !Me.has(ye));
              if (Ne.onInstanceAvailable) {
                let Ye = () => {};
                return Ne.onInstanceAvailable(((Ne, te) => {
                  Ye = ee(Ne, Pe, qe && te && !Me.has(ye))
                })), () => Ye()
              }
            },
            RJ: function(ee) {
              if (Ne.instance) return Ye(Ne.instance, ee);
              if (Ne.onInstanceAvailable) {
                let Pe = () => {};
                return Ne.onInstanceAvailable((Ne => {
                  Pe = Ye(Ne, ee)
                })), () => Pe()
              }
            },
            onChange: function(ee) {
              if (Ne.instance) return le(Ne.instance, ee);
              if (Ne.onInstanceAvailable) {
                let Pe = () => {};
                return Ne.onInstanceAvailable((Ne => {
                  Pe = le(Ne, ee)
                })), () => Pe()
              }
            }
          }, {
            get(ee, Pe) {
              if (!ee[Pe]) throw new Error(`Can't access '${Pe}' through callback proxy. access the instance directly.`);
              return ee[Pe]
            },
            has: (ee, Pe) => void 0 !== ee[Pe],
            set(ee, Pe, Ne) {
              throw new Error("not allowed")
            },
            deleteProperty(ee, Pe) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function le(ee) {
        return Ye(void 0, {
          instance: ee
        })
      }
      return ee.Bp = function(ee) {
        const Pe = new Set;
        for (let Me = 0, ye = ee.length; Me < ye; Me++) {
          const ye = ee[Me],
            Ye = ye.refId,
            le = ye.ref,
            se = Ne[Ye];
          if (se) {
            if ((ye.op & qe.DELETE) === qe.DELETE && kM.isSchema(ye.previousValue)) {
              const ee = Ne[ye.previousValue[te]]?.[qe.DELETE];
              for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe]()
            }
            if (kM.isSchema(le)) {
              if (!Pe.has(Ye)) {
                const ee = se?.[qe.REPLACE];
                for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe]()
              }
              if (se.hasOwnProperty(ye.field)) {
                const ee = se[ye.field];
                for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.previousValue)
              }
            } else {
              if ((ye.op & qe.DELETE) === qe.DELETE) {
                if (void 0 !== ye.previousValue) {
                  const ee = se[qe.DELETE];
                  for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.previousValue, ye.dynamicIndex ?? ye.field)
                }
                if ((ye.op & qe.ADD) === qe.ADD) {
                  const ee = se[qe.ADD];
                  for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.dynamicIndex ?? ye.field)
                }
              } else if ((ye.op & qe.ADD) === qe.ADD && ye.previousValue !== ye.value) {
                const ee = se[qe.ADD];
                for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.dynamicIndex ?? ye.field)
              }
              if (ye.value !== ye.previousValue && (void 0 !== ye.value || void 0 !== ye.previousValue)) {
                const ee = se[qe.REPLACE];
                for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.dynamicIndex ?? ye.field)
              }
            }
            Pe.add(Ye)
          }
        }
      }, le
    }

    function eq(ee, Pe) {
      ee.Bp = Pe
    }
    aM.encode = function(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Ne = ee.context,
        Me = new aM,
        qe = new rM(Me),
        ye = Ne.schemas.get(ee.state.constructor);
      ye > 0 && (Me.rootType = ye);
      const Ye = new Set,
        te = {},
        le = ee => {
          if (void 0 === ee.extendsId || Ye.has(ee.extendsId)) {
            Ye.add(ee.id), Me.types.push(ee);
            const Pe = te[ee.id];
            void 0 !== Pe && (delete te[ee.id], Pe.forEach((ee => le(ee))))
          } else void 0 === te[ee.extendsId] && (te[ee.extendsId] = []), te[ee.extendsId].push(ee)
        };
      Ne.schemas.forEach(((ee, Pe) => {
        const Me = new cM;
        Me.id = Number(ee);
        const qe = Object.getPrototypeOf(Pe);
        qe !== kM && (Me.extendsId = Ne.schemas.get(qe));
        const ye = Pe[Symbol.metadata];
        if (ye !== qe[Symbol.metadata]) {
          const ee = ye[ze] ?? -1;
          for (let Pe = 0; Pe <= ee; Pe++) {
            const ee = ye[Pe];
            if (void 0 === ee) continue;
            const qe = ee.name;
            if (!Object.prototype.hasOwnProperty.call(ye, qe)) continue;
            const Ye = new OM;
            let te;
            if (Ye.name = qe, "string" === typeof ee.type) te = ee.type;
            else if (UP(ee.type)) {
              const Pe = ee.type.quantized;
              te = "quantized";
              const Ne = new iM;
              Ne.min = Pe.min, Ne.max = Pe.max, Ne.bits = Pe.bits, Ne.mode = Pe.wrap ? 1 : 0, Ye.quantized = Ne
            } else {
              let Pe;
              kM.is(ee.type) ? (te = "ref", Pe = ee.type) : (te = Object.keys(ee.type)[0], "string" === typeof ee.type[te] ? Ye.childPrimitive = ee.type[te] : Pe = ee.type[te]), Ye.referencedType = Pe ? Ne.getTypeId(Pe) : -1
            }
            Ye.type = te, Me.fields.push(Ye)
          }
        }
        le(Me)
      }));
      for (const se in te) te[se].forEach((ee => Me.types.push(ee)));
      return qe.encodeAll(Pe).slice(0, Pe.offset)
    }, aM.decode = function(ee, Pe) {
      const Ne = new aM;
      new IM(Ne).decode(ee, Pe);
      const Me = new oP;
      Ne.types.forEach((ee => {
        const Pe = Me.get(ee.extendsId) ?? kM,
          Ne = class extends Pe {};
        oP.register(Ne), Me.add(Ne, ee.id)
      }), {});
      Ne.types.forEach((ee => {
        const Pe = Me.get(ee.id),
          qe = IP.initialize(Pe),
          ye = [];
        let Ye = ee;
        do {
          ye.push(Ye), Ye = Ne.types.find((ee => ee.id === Ye.extendsId))
        } while (Ye);
        let te = 0;
        ye.reverse().forEach((ee => {
          ((ee, Pe, Ne) => {
            Pe.fields.forEach(((Pe, qe) => {
              const ye = Ne + qe;
              if (void 0 !== Pe.quantized) {
                const Ne = Pe.quantized;
                IP.addField(ee, ye, Pe.name, {
                  quantized: nP({
                    min: Ne.min,
                    max: Ne.max,
                    bits: Ne.bits,
                    mode: 1 === Ne.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Pe.referencedType) {
                const Ne = Pe.type,
                  qe = Me.get(Pe.referencedType) ?? Pe.childPrimitive;
                "ref" === Ne ? IP.addField(ee, ye, Pe.name, qe) : IP.addField(ee, ye, Pe.name, {
                  [Ne]: qe
                })
              } else IP.addField(ee, ye, Pe.name, Pe.type)
            }))
          })(qe, ee, te), te += ee.fields.length
        }))
      }));
      const qe = new(Me.get(Ne.rootType || 0));
      return new IM(qe, Me)
    }, aM.makeEncodable = function(ee) {
      const Pe = ee[Symbol.metadata];
      if (!Pe) return ee;
      const Ne = Pe[ze];
      if (void 0 === Ne) return ee;
      for (let Me = 0; Me <= Ne; Me++) {
        const Ne = Pe[Me];
        Ne && IP.defineField(ee, Pe, Me, Ne.name, Ne.type)
      }
      return Object.prototype.hasOwnProperty.call(ee, je) && delete ee[je], ee
    };
    class Pq {
      ox;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ee) {
        this.ox = ee, this.ox.Bp = this.Bp.bind(this)
      }
      get callbacks() {
        return this.ox.root.callbacks
      }
      get state() {
        return this.ox.state
      }
      addCallback(ee, Pe, Ne) {
        return this.ox.root.addCallback(ee, Pe, Ne)
      }
      addCallbackOrWaitCollectionAvailable(ee, Pe, Ne, Me) {
        let ye = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ye = () => {};
        const le = () => Ye(),
          se = ee[Pe];
        if (se && void 0 !== se[te]) return ye = ye && !1 === this.isTriggering, Ne === qe.ADD && ye && se.forEach(((ee, Pe) => {
          Me(ee, Pe)
        })), this.addCallback(se[te], Ne, Me);
        {
          let qe;
          return qe = this.addCallback(ee[te], Pe, ((ee, Pe) => {
            null !== ee && void 0 !== ee && (qe(), Ye = this.addCallback(ee[te], Ne, Me))
          })), Ye = qe, le
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ee, Pe, Ne) {
        let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Me = Me && !1 === this.isTriggering;
        const qe = ee[Pe];
        return Me && null !== qe && void 0 !== qe && Ne(qe, void 0), this.addCallback(ee[te], Pe, Ne)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ee = arguments.length <= 0 ? void 0 : arguments[0],
            Pe = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ee[te], qe.REPLACE, Pe)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qe.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qe.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      dW() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qe.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qe.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      RJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], qe.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], qe.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ee, Pe, Ne) {
        let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ye = ee.constructor[Symbol.metadata];
        Ne || (Ne = Object.keys(ye).filter((ee => !isNaN(Number(ee)))).map((ee => ye[ee].name)));
        const Ye = () => {
          for (const Me of Ne) {
            const Ne = ee[Me];
            void 0 !== Ne && (Pe[Me] = Ne)
          }
        };
        return Me && Ye(), this.addCallback(ee[te], qe.REPLACE, Ye)
      }
      Bp(ee) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Pe = 0, Ne = ee.length; Pe < Ne; Pe++) {
          const Ne = ee[Pe],
            Me = Ne.refId,
            ye = Ne.ref,
            Ye = this.callbacks[Me];
          if (Ye) {
            if ((Ne.op & qe.DELETE) === qe.DELETE && kM.isSchema(Ne.previousValue)) {
              const ee = Ne.previousValue[te],
                Pe = this.callbacks[ee]?.[qe.DELETE];
              if (Pe)
                for (let Ne = Pe.length - 1; Ne >= 0; Ne--) try {
                  Pe[Ne]()
                } catch (yq) {
                  console.error(yq)
                }
            }
            if (kM.isSchema(ye)) {
              if (!this.uniqueRefIds.has(Me)) {
                const ee = Ye[qe.REPLACE];
                if (ee)
                  for (let Pe = ee.length - 1; Pe >= 0; Pe--) try {
                    ee[Pe]()
                  } catch (yq) {
                    console.error(yq)
                  }
              }
              const ee = Ye[Ne.field];
              if (ee)
                for (let Pe = ee.length - 1; Pe >= 0; Pe--) try {
                  ee[Pe](Ne.value, Ne.previousValue)
                } catch (yq) {
                  console.error(yq)
                }
            } else {
              const ee = Ne.dynamicIndex ?? Ne.field;
              if ((Ne.op & qe.DELETE) === qe.DELETE) {
                if (void 0 !== Ne.previousValue) {
                  const Pe = Ye[qe.DELETE];
                  if (Pe)
                    for (let Me = Pe.length - 1; Me >= 0; Me--) try {
                      Pe[Me](Ne.previousValue, ee)
                    } catch (yq) {
                      console.error(yq)
                    }
                }
                if ((Ne.op & qe.ADD) === qe.ADD) {
                  const Pe = Ye[qe.ADD];
                  if (Pe)
                    for (let Me = Pe.length - 1; Me >= 0; Me--) try {
                      Pe[Me](Ne.value, ee)
                    } catch (yq) {
                      console.error(yq)
                    }
                }
              } else if ((Ne.op & qe.ADD) === qe.ADD && Ne.previousValue !== Ne.value) {
                const Pe = Ye[qe.ADD];
                if (Pe)
                  for (let Me = Pe.length - 1; Me >= 0; Me--) try {
                    Pe[Me](Ne.value, ee)
                  } catch (yq) {
                    console.error(yq)
                  }
              }
              if (Ne.value !== Ne.previousValue) {
                const Pe = Ye[qe.REPLACE];
                if (Pe)
                  for (let Me = Pe.length - 1; Me >= 0; Me--) try {
                    Pe[Me](ee, Ne.value)
                  } catch (yq) {
                    console.error(yq)
                  }
              }
            }
            this.uniqueRefIds.add(Me)
          }
        }
        this.isTriggering = !1
      }
    }
    const Nq = {
      get(ee) {
        if (ee instanceof IM) return new Pq(ee);
        if ("ox" in ee.UH) return new Pq(ee.UH.ox);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ee) {
        if (ee instanceof IM) return bM(ee);
        if ("ox" in ee.UH) return bM(ee.UH.ox);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ee, Pe) => eq(ee, Pe)
    };
    class Mq {
      _free = [];
      _factory;
      _maxSize;
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ee, this._maxSize = Pe.maxSize ?? 1 / 0;
        const Ne = Pe.preallocate ?? 0;
        for (let Me = 0; Me < Ne; Me++) this._free.push(ee())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ee) {
        kM.reset(ee), this._free.length < this._maxSize && this._free.push(ee)
      }
      get size() {
        return this._free.length
      }
    }

    function qq(ee) {
      return new Mq((() => new ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    SP("map", {
      constructor: qM
    }), SP("array", {
      constructor: NM
    }), SP("set", {
      constructor: YM
    }), SP("collection", {
      constructor: yM
    })
  },
  13237: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      __addDisposableResource: () => Ue,
      __assign: () => ye,
      __asyncDelegator: () => Ke,
      __asyncGenerator: () => je,
      __asyncValues: () => ze,
      __await: () => Ze,
      __awaiter: () => me,
      __classPrivateFieldGet: () => pe,
      __classPrivateFieldIn: () => ne,
      __classPrivateFieldSet: () => Ae,
      __createBinding: () => ue,
      __decorate: () => te,
      __disposeResources: () => Ee,
      __esDecorate: () => se,
      __exportStar: () => He,
      __extends: () => qe,
      __generator: () => he,
      __importDefault: () => ve,
      __importStar: () => Je,
      __makeTemplateObject: () => We,
      __metadata: () => Le,
      __param: () => le,
      __propKey: () => xe,
      __read: () => de,
      __rest: () => Ye,
      __rewriteRelativeImportExtension: () => Te,
      __runInitializers: () => Qe,
      __setFunctionName: () => Re,
      __spread: () => Ve,
      __spreadArray: () => Se,
      __spreadArrays: () => Fe,
      __values: () => Xe,
      default: () => oe
    });
    var Me = function(ee, Pe) {
      return Me = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ee, Pe) {
        ee.__proto__ = Pe
      } || function(ee, Pe) {
        for (var Ne in Pe) Object.prototype.hasOwnProperty.call(Pe, Ne) && (ee[Ne] = Pe[Ne])
      }, Me(ee, Pe)
    };

    function qe(ee, Pe) {
      if ("function" !== typeof Pe && null !== Pe) throw new TypeError("Class extends value " + String(Pe) + " is not a constructor or null");

      function Ne() {
        this.constructor = ee
      }
      Me(ee, Pe), ee.prototype = null === Pe ? Object.create(Pe) : (Ne.prototype = Pe.prototype, new Ne)
    }
    var ye = function() {
      return ye = Object.assign || function(ee) {
        for (var Pe, Ne = 1, Me = arguments.length; Ne < Me; Ne++)
          for (var qe in Pe = arguments[Ne]) Object.prototype.hasOwnProperty.call(Pe, qe) && (ee[qe] = Pe[qe]);
        return ee
      }, ye.apply(this, arguments)
    };

    function Ye(ee, Pe) {
      var Ne = {};
      for (var Me in ee) Object.prototype.hasOwnProperty.call(ee, Me) && Pe.indexOf(Me) < 0 && (Ne[Me] = ee[Me]);
      if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
        var qe = 0;
        for (Me = Object.getOwnPropertySymbols(ee); qe < Me.length; qe++) Pe.indexOf(Me[qe]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, Me[qe]) && (Ne[Me[qe]] = ee[Me[qe]])
      }
      return Ne
    }

    function te(ee, Pe, Ne, Me) {
      var qe, ye = arguments.length,
        Ye = ye < 3 ? Pe : null === Me ? Me = Object.getOwnPropertyDescriptor(Pe, Ne) : Me;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ye = Reflect.decorate(ee, Pe, Ne, Me);
      else
        for (var te = ee.length - 1; te >= 0; te--)(qe = ee[te]) && (Ye = (ye < 3 ? qe(Ye) : ye > 3 ? qe(Pe, Ne, Ye) : qe(Pe, Ne)) || Ye);
      return ye > 3 && Ye && Object.defineProperty(Pe, Ne, Ye), Ye
    }

    function le(ee, Pe) {
      return function(Ne, Me) {
        Pe(Ne, Me, ee)
      }
    }

    function se(ee, Pe, Ne, Me, qe, ye) {
      function Ye(ee) {
        if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
        return ee
      }
      for (var te, le = Me.kind, se = "getter" === le ? "get" : "setter" === le ? "set" : "value", Qe = !Pe && ee ? Me.static ? ee : ee.prototype : null, xe = Pe || (Qe ? Object.getOwnPropertyDescriptor(Qe, Me.name) : {}), Re = !1, Le = Ne.length - 1; Le >= 0; Le--) {
        var me = {};
        for (var he in Me) me[he] = "access" === he ? {} : Me[he];
        for (var he in Me.access) me.access[he] = Me.access[he];
        me.addInitializer = function(ee) {
          if (Re) throw new TypeError("Cannot add initializers after decoration has completed");
          ye.push(Ye(ee || null))
        };
        var ue = (0, Ne[Le])("accessor" === le ? {
          get: xe.get,
          set: xe.set
        } : xe[se], me);
        if ("accessor" === le) {
          if (void 0 === ue) continue;
          if (null === ue || "object" !== typeof ue) throw new TypeError("Object expected");
          (te = Ye(ue.get)) && (xe.get = te), (te = Ye(ue.set)) && (xe.set = te), (te = Ye(ue.init)) && qe.unshift(te)
        } else(te = Ye(ue)) && ("field" === le ? qe.unshift(te) : xe[se] = te)
      }
      Qe && Object.defineProperty(Qe, Me.name, xe), Re = !0
    }

    function Qe(ee, Pe, Ne) {
      for (var Me = arguments.length > 2, qe = 0; qe < Pe.length; qe++) Ne = Me ? Pe[qe].call(ee, Ne) : Pe[qe].call(ee);
      return Me ? Ne : void 0
    }

    function xe(ee) {
      return "symbol" === typeof ee ? ee : "".concat(ee)
    }

    function Re(ee, Pe, Ne) {
      return "symbol" === typeof Pe && (Pe = Pe.description ? "[".concat(Pe.description, "]") : ""), Object.defineProperty(ee, "name", {
        configurable: !0,
        value: Ne ? "".concat(Ne, " ", Pe) : Pe
      })
    }

    function Le(ee, Pe) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ee, Pe)
    }

    function me(ee, Pe, Ne, Me) {
      return new(Ne || (Ne = Promise))((function(qe, ye) {
        function Ye(ee) {
          try {
            le(Me.next(ee))
          } catch (Pe) {
            ye(Pe)
          }
        }

        function te(ee) {
          try {
            le(Me.throw(ee))
          } catch (Pe) {
            ye(Pe)
          }
        }

        function le(ee) {
          var Pe;
          ee.done ? qe(ee.value) : (Pe = ee.value, Pe instanceof Ne ? Pe : new Ne((function(ee) {
            ee(Pe)
          }))).then(Ye, te)
        }
        le((Me = Me.apply(ee, Pe || [])).next())
      }))
    }

    function he(ee, Pe) {
      var Ne, Me, qe, ye = {
          label: 0,
          sent: function() {
            if (1 & qe[0]) throw qe[1];
            return qe[1]
          },
          trys: [],
          ops: []
        },
        Ye = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Ye.next = te(0), Ye.throw = te(1), Ye.return = te(2), "function" === typeof Symbol && (Ye[Symbol.iterator] = function() {
        return this
      }), Ye;

      function te(te) {
        return function(le) {
          return function(te) {
            if (Ne) throw new TypeError("Generator is already executing.");
            for (; Ye && (Ye = 0, te[0] && (ye = 0)), ye;) try {
              if (Ne = 1, Me && (qe = 2 & te[0] ? Me.return : te[0] ? Me.throw || ((qe = Me.return) && qe.call(Me), 0) : Me.next) && !(qe = qe.call(Me, te[1])).done) return qe;
              switch (Me = 0, qe && (te = [2 & te[0], qe.value]), te[0]) {
                case 0:
                case 1:
                  qe = te;
                  break;
                case 4:
                  return ye.label++, {
                    value: te[1],
                    done: !1
                  };
                case 5:
                  ye.label++, Me = te[1], te = [0];
                  continue;
                case 7:
                  te = ye.ops.pop(), ye.trys.pop();
                  continue;
                default:
                  if (!(qe = (qe = ye.trys).length > 0 && qe[qe.length - 1]) && (6 === te[0] || 2 === te[0])) {
                    ye = 0;
                    continue
                  }
                  if (3 === te[0] && (!qe || te[1] > qe[0] && te[1] < qe[3])) {
                    ye.label = te[1];
                    break
                  }
                  if (6 === te[0] && ye.label < qe[1]) {
                    ye.label = qe[1], qe = te;
                    break
                  }
                  if (qe && ye.label < qe[2]) {
                    ye.label = qe[2], ye.ops.push(te);
                    break
                  }
                  qe[2] && ye.ops.pop(), ye.trys.pop();
                  continue
              }
              te = Pe.call(ee, ye)
            } catch (le) {
              te = [6, le], Me = 0
            } finally {
              Ne = qe = 0
            }
            if (5 & te[0]) throw te[1];
            return {
              value: te[0] ? te[1] : void 0,
              done: !0
            }
          }([te, le])
        }
      }
    }
    var ue = Object.create ? function(ee, Pe, Ne, Me) {
      void 0 === Me && (Me = Ne);
      var qe = Object.getOwnPropertyDescriptor(Pe, Ne);
      qe && !("get" in qe ? !Pe.__esModule : qe.writable || qe.configurable) || (qe = {
        enumerable: !0,
        get: function() {
          return Pe[Ne]
        }
      }), Object.defineProperty(ee, Me, qe)
    } : function(ee, Pe, Ne, Me) {
      void 0 === Me && (Me = Ne), ee[Me] = Pe[Ne]
    };

    function He(ee, Pe) {
      for (var Ne in ee) "default" === Ne || Object.prototype.hasOwnProperty.call(Pe, Ne) || ue(Pe, ee, Ne)
    }

    function Xe(ee) {
      var Pe = "function" === typeof Symbol && Symbol.iterator,
        Ne = Pe && ee[Pe],
        Me = 0;
      if (Ne) return Ne.call(ee);
      if (ee && "number" === typeof ee.length) return {
        next: function() {
          return ee && Me >= ee.length && (ee = void 0), {
            value: ee && ee[Me++],
            done: !ee
          }
        }
      };
      throw new TypeError(Pe ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function de(ee, Pe) {
      var Ne = "function" === typeof Symbol && ee[Symbol.iterator];
      if (!Ne) return ee;
      var Me, qe, ye = Ne.call(ee),
        Ye = [];
      try {
        for (;
          (void 0 === Pe || Pe-- > 0) && !(Me = ye.next()).done;) Ye.push(Me.value)
      } catch (te) {
        qe = {
          error: te
        }
      } finally {
        try {
          Me && !Me.done && (Ne = ye.return) && Ne.call(ye)
        } finally {
          if (qe) throw qe.error
        }
      }
      return Ye
    }

    function Ve() {
      for (var ee = [], Pe = 0; Pe < arguments.length; Pe++) ee = ee.concat(de(arguments[Pe]));
      return ee
    }

    function Fe() {
      for (var ee = 0, Pe = 0, Ne = arguments.length; Pe < Ne; Pe++) ee += arguments[Pe].length;
      var Me = Array(ee),
        qe = 0;
      for (Pe = 0; Pe < Ne; Pe++)
        for (var ye = arguments[Pe], Ye = 0, te = ye.length; Ye < te; Ye++, qe++) Me[qe] = ye[Ye];
      return Me
    }

    function Se(ee, Pe, Ne) {
      if (Ne || 2 === arguments.length)
        for (var Me, qe = 0, ye = Pe.length; qe < ye; qe++) !Me && qe in Pe || (Me || (Me = Array.prototype.slice.call(Pe, 0, qe)), Me[qe] = Pe[qe]);
      return ee.concat(Me || Array.prototype.slice.call(Pe))
    }

    function Ze(ee) {
      return this instanceof Ze ? (this.v = ee, this) : new Ze(ee)
    }

    function je(ee, Pe, Ne) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Me, qe = Ne.apply(ee, Pe || []),
        ye = [];
      return Me = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ye("next"), Ye("throw"), Ye("return", (function(ee) {
        return function(Pe) {
          return Promise.resolve(Pe).then(ee, se)
        }
      })), Me[Symbol.asyncIterator] = function() {
        return this
      }, Me;

      function Ye(ee, Pe) {
        qe[ee] && (Me[ee] = function(Pe) {
          return new Promise((function(Ne, Me) {
            ye.push([ee, Pe, Ne, Me]) > 1 || te(ee, Pe)
          }))
        }, Pe && (Me[ee] = Pe(Me[ee])))
      }

      function te(ee, Pe) {
        try {
          (Ne = qe[ee](Pe)).value instanceof Ze ? Promise.resolve(Ne.value.v).then(le, se) : Qe(ye[0][2], Ne)
        } catch (Me) {
          Qe(ye[0][3], Me)
        }
        var Ne
      }

      function le(ee) {
        te("next", ee)
      }

      function se(ee) {
        te("throw", ee)
      }

      function Qe(ee, Pe) {
        ee(Pe), ye.shift(), ye.length && te(ye[0][0], ye[0][1])
      }
    }

    function Ke(ee) {
      var Pe, Ne;
      return Pe = {}, Me("next"), Me("throw", (function(ee) {
        throw ee
      })), Me("return"), Pe[Symbol.iterator] = function() {
        return this
      }, Pe;

      function Me(Me, qe) {
        Pe[Me] = ee[Me] ? function(Pe) {
          return (Ne = !Ne) ? {
            value: Ze(ee[Me](Pe)),
            done: !1
          } : qe ? qe(Pe) : Pe
        } : qe
      }
    }

    function ze(ee) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Pe, Ne = ee[Symbol.asyncIterator];
      return Ne ? Ne.call(ee) : (ee = Xe(ee), Pe = {}, Me("next"), Me("throw"), Me("return"), Pe[Symbol.asyncIterator] = function() {
        return this
      }, Pe);

      function Me(Ne) {
        Pe[Ne] = ee[Ne] && function(Pe) {
          return new Promise((function(Me, qe) {
            (function(ee, Pe, Ne, Me) {
              Promise.resolve(Me).then((function(Pe) {
                ee({
                  value: Pe,
                  done: Ne
                })
              }), Pe)
            })(Me, qe, (Pe = ee[Ne](Pe)).done, Pe.value)
          }))
        }
      }
    }

    function We(ee, Pe) {
      return Object.defineProperty ? Object.defineProperty(ee, "raw", {
        value: Pe
      }) : ee.raw = Pe, ee
    }
    var ke = Object.create ? function(ee, Pe) {
        Object.defineProperty(ee, "default", {
          enumerable: !0,
          value: Pe
        })
      } : function(ee, Pe) {
        ee.default = Pe
      },
      De = function(ee) {
        return De = Object.getOwnPropertyNames || function(ee) {
          var Pe = [];
          for (var Ne in ee) Object.prototype.hasOwnProperty.call(ee, Ne) && (Pe[Pe.length] = Ne);
          return Pe
        }, De(ee)
      };

    function Je(ee) {
      if (ee && ee.__esModule) return ee;
      var Pe = {};
      if (null != ee)
        for (var Ne = De(ee), Me = 0; Me < Ne.length; Me++) "default" !== Ne[Me] && ue(Pe, ee, Ne[Me]);
      return ke(Pe, ee), Pe
    }

    function ve(ee) {
      return ee && ee.__esModule ? ee : {
        default: ee
      }
    }

    function pe(ee, Pe, Ne, Me) {
      if ("a" === Ne && !Me) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Pe ? ee !== Pe || !Me : !Pe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Ne ? Me : "a" === Ne ? Me.call(ee) : Me ? Me.value : Pe.get(ee)
    }

    function Ae(ee, Pe, Ne, Me, qe) {
      if ("m" === Me) throw new TypeError("Private method is not writable");
      if ("a" === Me && !qe) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Pe ? ee !== Pe || !qe : !Pe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Me ? qe.call(ee, Ne) : qe ? qe.value = Ne : Pe.set(ee, Ne), Ne
    }

    function ne(ee, Pe) {
      if (null === Pe || "object" !== typeof Pe && "function" !== typeof Pe) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ee ? Pe === ee : ee.has(Pe)
    }

    function Ue(ee, Pe, Ne) {
      if (null !== Pe && void 0 !== Pe) {
        if ("object" !== typeof Pe && "function" !== typeof Pe) throw new TypeError("Object expected.");
        var Me, qe;
        if (Ne) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Me = Pe[Symbol.asyncDispose]
        }
        if (void 0 === Me) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Me = Pe[Symbol.dispose], Ne && (qe = Me)
        }
        if ("function" !== typeof Me) throw new TypeError("Object not disposable.");
        qe && (Me = function() {
          try {
            qe.call(this)
          } catch (ee) {
            return Promise.reject(ee)
          }
        }), ee.stack.push({
          value: Pe,
          dispose: Me,
          async: Ne
        })
      } else Ne && ee.stack.push({
        async: !0
      });
      return Pe
    }
    var we = "function" === typeof SuppressedError ? SuppressedError : function(ee, Pe, Ne) {
      var Me = new Error(Ne);
      return Me.name = "SuppressedError", Me.error = ee, Me.suppressed = Pe, Me
    };

    function Ee(ee) {
      function Pe(Pe) {
        ee.error = ee.hasError ? new we(Pe, ee.error, "An error was suppressed during disposal.") : Pe, ee.hasError = !0
      }
      var Ne, Me = 0;
      return function qe() {
        for (; Ne = ee.stack.pop();) try {
          if (!Ne.async && 1 === Me) return Me = 0, ee.stack.push(Ne), Promise.resolve().then(qe);
          if (Ne.dispose) {
            var ye = Ne.dispose.call(Ne.value);
            if (Ne.async) return Me |= 2, Promise.resolve(ye).then(qe, (function(ee) {
              return Pe(ee), qe()
            }))
          } else Me |= 1
        } catch (Ye) {
          Pe(Ye)
        }
        if (1 === Me) return ee.hasError ? Promise.reject(ee.error) : Promise.resolve();
        if (ee.hasError) throw ee.error
      }()
    }

    function Te(ee, Pe) {
      return "string" === typeof ee && /^\.\.?\//.test(ee) ? ee.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ee, Ne, Me, qe, ye) {
        return Ne ? Pe ? ".jsx" : ".js" : !Me || qe && ye ? Me + qe + "." + ye.toLowerCase() + "js" : ee
      })) : ee
    }
    const oe = {
      __extends: qe,
      __assign: ye,
      __rest: Ye,
      __decorate: te,
      __param: le,
      __esDecorate: se,
      __runInitializers: Qe,
      __propKey: xe,
      __setFunctionName: Re,
      __metadata: Le,
      __awaiter: me,
      __generator: he,
      __createBinding: ue,
      __exportStar: He,
      __values: Xe,
      __read: de,
      __spread: Ve,
      __spreadArrays: Fe,
      __spreadArray: Se,
      __await: Ze,
      __asyncGenerator: je,
      __asyncDelegator: Ke,
      __asyncValues: ze,
      __makeTemplateObject: We,
      __importStar: Je,
      __importDefault: ve,
      __classPrivateFieldGet: pe,
      __classPrivateFieldSet: Ae,
      __classPrivateFieldIn: ne,
      __addDisposableResource: Ue,
      __disposeResources: Ee,
      __rewriteRelativeImportExtension: Te
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);