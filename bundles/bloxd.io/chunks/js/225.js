export const id = 225;
export const ids = [225];
export const modules = {
  12110: (NN, nN) => {
    nN.discordURLBuilder = function(NN) {
      var nN;
      const eN = (null === (nN = null === window || void 0 === window ? void 0 : window.location) || void 0 === nN ? void 0 : nN.hostname) || "localhost",
        tN = NN.hostname.split("."),
        ON = !NN.hostname.includes("trycloudflare.com") && !NN.hostname.includes("discordsays.com") && tN.length > 2 ? `/${tN[0]}` : "";
      return NN.pathname.startsWith("/.proxy") ? `${NN.protocol}//${eN}${ON}${NN.pathname}${NN.search}` : `${NN.protocol}//${eN}/.proxy/colyseus${ON}${NN.pathname}${NN.search}`
    }
  },
  12105: (NN, nN, eN) => {
    var tN, ON, VN, uN, KN = eN(12009),
      HN = eN(12107),
      FN = eN(12067);
    tN = new WeakMap, ON = new WeakMap, VN = new WeakMap, uN = new WeakMap, nN.Auth = class {
      constructor(NN) {
        this.http = NN, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, tN.set(this, !1), ON.set(this, void 0), VN.set(this, void 0), uN.set(this, FN.createNanoEvents()), HN.getItem(this.settings.key, (NN => this.token = NN))
      }
      set token(NN) {
        this.http.authToken = NN
      }
      get token() {
        return this.http.authToken
      }
      onChange(NN) {
        const nN = KN.__classPrivateFieldGet(this, uN, "f").on("change", NN);
        return KN.__classPrivateFieldGet(this, tN, "f") || KN.__classPrivateFieldSet(this, ON, new Promise(((NN, nN) => {
          this.getUserData().then((NN => {
            this.emitChange(Object.assign(Object.assign({}, NN), {
              token: this.token
            }))
          })).catch((NN => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            NN()
          }))
        })), "f"), KN.__classPrivateFieldSet(this, tN, !0, "f"), nN
      }
      getUserData() {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(NN, nN, eN) {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          const tN = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: NN,
              password: nN,
              options: eN
            }
          })).data;
          return this.emitChange(tN), tN
        }))
      }
      signInWithEmailAndPassword(NN, nN) {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          const eN = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: NN,
              password: nN
            }
          })).data;
          return this.emitChange(eN), eN
        }))
      }
      signInAnonymously(NN) {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          const nN = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: NN
            }
          })).data;
          return this.emitChange(nN), nN
        }))
      }
      sendPasswordResetEmail(NN) {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: NN
            }
          })).data
        }))
      }
      signInWithProvider(NN) {
        return KN.__awaiter(this, arguments, void 0, (function*(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((eN, tN) => {
            const ON = nN.width || 480,
              uN = nN.height || 768,
              HN = this.token ? `?token=${this.token}` : "",
              FN = `Login with ${NN[0].toUpperCase()+NN.substring(1)}`,
              fN = this.http.client.getHttpEndpoint(`${nN.prefix||`${this.settings.path}/provider`}/${NN}${HN}`),
              rN = screen.width / 2 - ON / 2,
              dN = screen.height / 2 - uN / 2;
            KN.__classPrivateFieldSet(this, VN, window.open(fN, FN, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + ON + ", height=" + uN + ", top=" + dN + ", left=" + rN), "f");
            const LN = NN => {
                void 0 === NN.data.user && void 0 === NN.data.token || (clearInterval(BN), KN.__classPrivateFieldGet(this, VN, "f").close(), KN.__classPrivateFieldSet(this, VN, void 0, "f"), window.removeEventListener("message", LN), void 0 !== NN.data.error ? tN(NN.data.error) : (eN(NN.data), this.emitChange(NN.data)))
              },
              BN = setInterval((() => {
                KN.__classPrivateFieldGet(this, VN, "f") && !KN.__classPrivateFieldGet(this, VN, "f").closed || (KN.__classPrivateFieldSet(this, VN, void 0, "f"), tN("HV"), window.removeEventListener("message", LN))
              }), 200);
            window.addEventListener("message", LN)
          }))
        }))
      }
      signOut() {
        return KN.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(NN) {
        void 0 !== NN.token && (this.token = NN.token, null === NN.token ? HN.removeItem(this.settings.key) : HN.setItem(this.settings.key, NN.token)), KN.__classPrivateFieldGet(this, uN, "f").emit("change", NN)
      }
    }
  },
  12007: (NN, nN, eN) => {
    var tN, ON = eN(12009),
      VN = eN(12011),
      uN = eN(12017),
      KN = eN(12094),
      HN = eN(12105),
      FN = eN(12110);
    class fN extends Error {
      constructor(NN, nN) {
        super(NN), this.code = nN, this.name = "MatchMakeError", Object.setPrototypeOf(this, fN.prototype)
      }
    }
    const rN = "undefined" !== typeof window && "undefined" !== typeof(null === (tN = null === window || void 0 === window ? void 0 : window.location) || void 0 === tN ? void 0 : tN.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class dN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rN,
          nN = arguments.length > 1 ? arguments[1] : void 0;
        var eN, tN;
        if ("string" === typeof NN) {
          const nN = NN.startsWith("/") ? new URL(NN, rN) : new URL(NN),
            eN = "https:" === nN.protocol || "wss:" === nN.protocol,
            tN = Number(nN.port || (eN ? 443 : 80));
          this.settings = {
            hostname: nN.hostname,
            pathname: nN.pathname,
            port: tN,
            secure: eN,
            searchParams: nN.searchParams.toString() || void 0
          }
        } else void 0 === NN.port && (NN.port = NN.secure ? 443 : 80), void 0 === NN.pathname && (NN.pathname = ""), this.settings = NN;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new KN.HTTP(this, (null === nN || void 0 === nN ? void 0 : nN.headers) || {}), this.auth = new HN.Auth(this.http), this.urlBuilder = null === nN || void 0 === nN ? void 0 : nN.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (tN = null === (eN = null === window || void 0 === window ? void 0 : window.location) || void 0 === eN ? void 0 : eN.hostname) || void 0 === tN ? void 0 : tN.includes("discordsays.com")) && (this.urlBuilder = FN.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(NN) {
        return ON.__awaiter(this, arguments, void 0, (function*(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", NN, nN, eN)
        }))
      }
      create(NN) {
        return ON.__awaiter(this, arguments, void 0, (function*(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", NN, nN, eN)
        }))
      }
      join(NN) {
        return ON.__awaiter(this, arguments, void 0, (function*(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", NN, nN, eN)
        }))
      }
      joinById(NN) {
        return ON.__awaiter(this, arguments, void 0, (function*(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eN = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", NN, nN, eN)
        }))
      }
      reconnect(NN, nN) {
        return ON.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof NN && "string" === typeof nN) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [eN, tN] = NN.split(":");
          if (!eN || !tN) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", eN, {
            reconnectionToken: tN
          }, nN)
        }))
      }
      consumeSeatReservation(NN, nN, eN) {
        return ON.__awaiter(this, void 0, void 0, (function*() {
          const tN = this.createRoom(NN.room.name, nN);
          tN.roomId = NN.room.roomId, tN.sessionId = NN.sessionId;
          const uN = {
            sessionId: tN.sessionId
          };
          NN.reconnectionToken && (uN.reconnectionToken = NN.reconnectionToken);
          const KN = eN || tN;
          return tN.connect(this.buildEndpoint(NN.room, uN, NN.protocol), NN.devMode && (() => ON.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${tN.roomId}'...`);
            let eN = 0;
            const VN = () => ON.__awaiter(this, void 0, void 0, (function*() {
              eN++;
              try {
                yield this.consumeSeatReservation(NN, nN, KN), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${tN.roomId}'`)
              } catch (ON) {
                eN < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${eN} out of 8)`), setTimeout(VN, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(VN, 2e3)
          }))), KN, NN, this.http.headers), new Promise(((NN, nN) => {
            const eN = (NN, eN) => nN(new VN.ServerError(NN, eN));
            KN.onError.once(eN), KN.onJoin.once((() => {
              KN.onError.remove(eN), setTimeout((() => {
                try {
                  const NN = [0, 219, 45, 208, 66, 221, 182, 144, 180, 9, 127, 245, 153, 158, 134, 217, 235, 45, 137, 239];
                  NN && KN.Iw(128, new Uint8Array(NN))
                } catch {}
              }), 3e3), NN(KN)
            }))
          }))
        }))
      }
      createMatchMakeRequest(NN, nN) {
        return ON.__awaiter(this, arguments, void 0, (function*(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tN = arguments.length > 3 ? arguments[3] : void 0,
            ON = arguments.length > 4 ? arguments[4] : void 0;
          const VN = (yield this.http.post(`matchmake/${NN}/${nN}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(eN)
          })).data;
          if (VN.error) throw new fN(VN.error, VN.code);
          return "reconnect" === NN && (VN.reconnectionToken = eN.reconnectionToken), yield this.consumeSeatReservation(VN, tN, ON)
        }))
      }
      createRoom(NN, nN) {
        return new uN.bd(NN, nN)
      }
      buildEndpoint(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          tN = this.settings.searchParams || "";
        this.http.authToken && (nN._authToken = this.http.authToken);
        for (const uN in nN) nN.hasOwnProperty(uN) && (tN += (tN ? "&" : "") + `${uN}=${nN[uN]}`);
        "h3" === eN && (eN = "http");
        let ON = this.settings.secure ? `${eN}s://` : `${eN}://`;
        NN.publicAddress ? ON += `${NN.publicAddress}` : ON += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const VN = `${ON}/${NN.processId}/${NN.roomId}?${tN}`;
        return this.urlBuilder ? this.urlBuilder(new URL(VN)) : VN
      }
      getHttpEndpoint() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const nN = NN.startsWith("/") ? NN : `/${NN}`;
        let eN = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${nN}`;
        return this.settings.searchParams && (eN += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(eN)) : eN
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    dN.VERSION = "0.16.22", nN.Client = dN, nN.MatchMakeError = fN
  },
  12025: (NN, nN, eN) => {
    var tN = eN(12032),
      ON = eN(12043);
    nN.Connection = class {
      constructor(NN) {
        if (this.events = {}, "h3" === NN) this.transport = new tN.H3TransportTransport(this.events);
        else this.transport = new ON.WebSocketTransport(this.events)
      }
      connect(NN, nN) {
        this.transport.connect.call(this.transport, NN, nN)
      }
      send(NN) {
        this.transport.send(NN)
      }
      sendUnreliable(NN) {
        this.transport.sendUnreliable(NN)
      }
      close(NN, nN) {
        this.transport.close(NN, nN)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12094: (NN, nN, eN) => {
    var tN = eN(12011);

    function ON(NN) {
      var nN = Object.create(null);
      return NN && Object.keys(NN).forEach((function(eN) {
        if ("default" !== eN) {
          var tN = Object.getOwnPropertyDescriptor(NN, eN);
          Object.defineProperty(nN, eN, tN.get ? tN : {
            enumerable: !0,
            get: function() {
              return NN[eN]
            }
          })
        }
      })), nN.default = NN, Object.freeze(nN)
    }
    var VN = ON(eN(12099));
    nN.HTTP = class {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = NN, this.headers = nN
      }
      get(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", NN, nN)
      }
      post(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", NN, nN)
      }
      del(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", NN, nN)
      }
      put(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", NN, nN)
      }
      request(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return VN[NN](this.client.getHttpEndpoint(nN), this.getOptions(eN)).catch((NN => {
          var nN;
          if (NN.aborted) throw new tN.AbortError("Request aborted");
          const eN = NN.statusCode,
            ON = (null === (nN = NN.data) || void 0 === nN ? void 0 : nN.error) || NN.statusMessage || NN.message;
          if (!eN && !ON) throw NN;
          throw new tN.ServerError(eN, ON)
        }))
      }
      getOptions(NN) {
        return NN.headers = Object.assign({}, this.headers, NN.headers), this.authToken && (NN.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (NN.withCredentials = !0), NN
      }
    }
  },
  12057: (NN, nN) => {
    var eN, tN;
    nN.Protocol = void 0, (eN = nN.Protocol || (nN.Protocol = {}))[eN.HANDSHAKE = 9] = "HANDSHAKE", eN[eN.JOIN_ROOM = 10] = "JOIN_ROOM", eN[eN.ERROR = 11] = "ERROR", eN[eN.LEAVE_ROOM = 12] = "LEAVE_ROOM", eN[eN.ROOM_DATA = 13] = "ROOM_DATA", eN[eN.ROOM_STATE = 14] = "ROOM_STATE", eN[eN.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", eN[eN.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", eN[eN.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", nN.ErrorCode = void 0, (tN = nN.ErrorCode || (nN.ErrorCode = {}))[tN.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", tN[tN.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", tN[tN.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", tN[tN.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", tN[tN.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", tN[tN.AUTH_FAILED = 4215] = "AUTH_FAILED", tN[tN.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12017: (NN, nN, eN) => {
    var tN = eN(12025),
      ON = eN(12057),
      VN = eN(12060),
      uN = eN(12067),
      KN = eN(12074),
      HN = eN(12039),
      FN = eN(12080),
      fN = eN(12011),
      rN = eN(12086);
    class dN {
      constructor(NN, nN) {
        this.onStateChange = KN.createSignal(), this.onError = KN.createSignal(), this.KJ = KN.createSignal(), this.onJoin = KN.createSignal(), this.hasJoined = !1, this.onMessageHandlers = uN.createNanoEvents(), this.roomId = null, this.name = NN, this.packr = new rN.Packr, this.packr.encode(void 0), nN && (this.lX = new(VN.getSerializer("schema")), this.rootSchema = nN, this.lX.state = new nN), this.onError(((NN, nN) => {
          var eN;
          return null === (eN = console.warn) || void 0 === eN ? void 0 : eN.call(console, `colyseus.js - onError => (${NN}) ${nN}`)
        })), this.KJ((() => this.mT()))
      }
      connect(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          ON = arguments.length > 3 ? arguments[3] : void 0,
          VN = arguments.length > 4 ? arguments[4] : void 0;
        const uN = new tN.Connection(ON.protocol);
        if (eN.connection = uN, uN.events.onmessage = dN.prototype.onMessageCallback.bind(eN), uN.events.onclose = function(NN) {
            var tN;
            if (!eN.hasJoined) return null === (tN = console.warn) || void 0 === tN || tN.call(console, `Room connection was closed unexpectedly (${NN.code}): ${NN.reason}`), void eN.onError.invoke(NN.code, NN.reason);
            NN.code === fN.CloseCode.DEVMODE_RESTART && nN ? nN() : (eN.KJ.invoke(NN.code, NN.reason), eN.destroy())
          }, uN.events.onerror = function(NN) {
            var nN;
            null === (nN = console.warn) || void 0 === nN || nN.call(console, `Room, onError (${NN.code}): ${NN.reason}`), eN.onError.invoke(NN.code, NN.reason)
          }, "h3" === ON.protocol) {
          const nN = new URL(NN);
          uN.connect(nN.origin, ON)
        } else uN.connect(NN, VN)
      }
      leave() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((nN => {
          this.KJ((NN => nN(NN))), this.connection ? NN ? (this.packr.buffer[0] = ON.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.KJ.invoke(fN.CloseCode.CONSENTED)
        }))
      }
      ET(NN, nN) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(NN), nN)
      }
      send(NN, nN) {
        const eN = {
          offset: 1
        };
        this.packr.buffer[0] = ON.Protocol.ROOM_DATA, "string" === typeof NN ? HN.encode.string(this.packr.buffer, NN, eN) : HN.encode.number(this.packr.buffer, NN, eN), this.packr.position = 0;
        const tN = void 0 !== nN ? this.packr.pack(nN, 2048 + eN.offset) : this.packr.buffer.subarray(0, eN.offset);
        this.connection.send(tN)
      }
      sendUnreliable(NN, nN) {
        const eN = {
          offset: 1
        };
        this.packr.buffer[0] = ON.Protocol.ROOM_DATA, "string" === typeof NN ? HN.encode.string(this.packr.buffer, NN, eN) : HN.encode.number(this.packr.buffer, NN, eN), this.packr.position = 0;
        const tN = void 0 !== nN ? this.packr.pack(nN, 2048 + eN.offset) : this.packr.buffer.subarray(0, eN.offset);
        this.connection.sendUnreliable(tN)
      }
      Iw(NN, nN) {
        const eN = {
          offset: 1
        };
        if (this.packr.buffer[0] = ON.Protocol.ROOM_DATA_BYTES, "string" === typeof NN ? HN.encode.string(this.packr.buffer, NN, eN) : HN.encode.number(this.packr.buffer, NN, eN), nN.byteLength + eN.offset > this.packr.buffer.byteLength) {
          const NN = new Uint8Array(eN.offset + nN.byteLength);
          NN.set(this.packr.buffer), this.packr.useBuffer(NN)
        }
        this.packr.buffer.set(nN, eN.offset), this.connection.send(this.packr.buffer.subarray(0, eN.offset + nN.byteLength))
      }
      get state() {
        return this.lX.getState()
      }
      mT() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.KJ.clear(), this.onMessageHandlers.events = {}, this.lX instanceof FN.TE && (this.lX.gr.root.callbacks = {})
      }
      onMessageCallback(NN) {
        const nN = new Uint8Array(NN.data),
          eN = {
            offset: 1
          },
          tN = nN[0];
        if (tN === ON.Protocol.JOIN_ROOM) {
          const NN = HN.decode.utf8Read(nN, eN, nN[eN.offset++]);
          if (this.serializerId = HN.decode.utf8Read(nN, eN, nN[eN.offset++]), !this.lX) {
            const NN = VN.getSerializer(this.serializerId);
            this.lX = new NN
          }
          nN.byteLength > eN.offset && this.lX.handshake && this.lX.handshake(nN, eN), this.reconnectionToken = `${this.roomId}:${NN}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = ON.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (tN === ON.Protocol.ERROR) {
          const NN = HN.decode.number(nN, eN),
            tN = HN.decode.string(nN, eN);
          this.onError.invoke(NN, tN)
        } else if (tN === ON.Protocol.LEAVE_ROOM) this.leave();
        else if (tN === ON.Protocol.ROOM_STATE) this.lX.setState(nN, eN), this.onStateChange.invoke(this.lX.getState());
        else if (tN === ON.Protocol.ROOM_STATE_PATCH) this.lX.patch(nN, eN), this.onStateChange.invoke(this.lX.getState());
        else if (tN === ON.Protocol.ROOM_DATA) {
          const NN = HN.decode.stringCheck(nN, eN) ? HN.decode.string(nN, eN) : HN.decode.number(nN, eN),
            tN = nN.byteLength > eN.offset ? rN.unpack(nN, {
              start: eN.offset
            }) : void 0;
          this.dispatchMessage(NN, tN)
        } else if (tN === ON.Protocol.ROOM_DATA_BYTES) {
          const NN = HN.decode.stringCheck(nN, eN) ? HN.decode.string(nN, eN) : HN.decode.number(nN, eN);
          this.dispatchMessage(NN, nN.subarray(eN.offset))
        }
      }
      dispatchMessage(NN, nN) {
        var eN;
        const tN = this.getMessageHandlerKey(NN);
        this.onMessageHandlers.events[tN] ? this.onMessageHandlers.emit(tN, nN) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", NN, nN) : null === (eN = console.warn) || void 0 === eN || eN.call(console, `colyseus.js: onMessage() not registered for type '${NN}'.`)
      }
      destroy() {
        this.lX && this.lX.teardown()
      }
      getMessageHandlerKey(NN) {
        switch (typeof NN) {
          case "string":
            return NN;
          case "number":
            return `i${NN}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    nN.bd = dN
  },
  12107: (NN, nN, eN) => {
    var tN = eN(12009);
    let ON;

    function VN() {
      if (!ON) try {
        ON = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (NN) {}
      return ON || "undefined" === typeof globalThis.indexedDB || (ON = new uN), ON || (ON = {
        cache: {},
        setItem: function(NN, nN) {
          this.cache[NN] = nN
        },
        getItem: function(NN) {
          this.cache[NN]
        },
        removeItem: function(NN) {
          delete this.cache[NN]
        }
      }), ON
    }
    class uN {
      constructor() {
        this.dbPromise = new Promise((NN => {
          const nN = indexedDB.open("_colyseus_storage", 1);
          nN.onupgradeneeded = () => nN.result.createObjectStore("store"), nN.onsuccess = () => NN(nN.result)
        }))
      }
      tx(NN, nN) {
        return tN.__awaiter(this, void 0, void 0, (function*() {
          const eN = (yield this.dbPromise).transaction("store", NN).objectStore("store");
          return nN(eN)
        }))
      }
      setItem(NN, nN) {
        return this.tx("readwrite", (eN => eN.put(nN, NN))).then()
      }
      getItem(NN) {
        return tN.__awaiter(this, void 0, void 0, (function*() {
          const nN = yield this.tx("readonly", (nN => nN.get(NN)));
          return new Promise((NN => {
            nN.onsuccess = () => NN(nN.result)
          }))
        }))
      }
      removeItem(NN) {
        return this.tx("readwrite", (nN => nN.delete(NN))).then()
      }
    }
    nN.getItem = function(NN, nN) {
      const eN = VN().getItem(NN);
      "undefined" !== typeof Promise && eN instanceof Promise ? eN.then((NN => nN(NN))) : nN(eN)
    }, nN.removeItem = function(NN) {
      VN().removeItem(NN)
    }, nN.setItem = function(NN, nN) {
      VN().setItem(NN, nN)
    }
  },
  12067: (NN, nN) => {
    nN.createNanoEvents = () => ({
      emit(NN) {
        let nN = this.events[NN] || [];
        for (var eN = arguments.length, tN = new Array(eN > 1 ? eN - 1 : 0), ON = 1; ON < eN; ON++) tN[ON - 1] = arguments[ON];
        for (let VN = 0, uN = nN.length; VN < uN; VN++) nN[VN](...tN)
      },
      events: {},
      on(NN, nN) {
        var eN;
        return (null === (eN = this.events[NN]) || void 0 === eN ? void 0 : eN.push(nN)) || (this.events[NN] = [nN]), () => {
          var eN;
          this.events[NN] = null === (eN = this.events[NN]) || void 0 === eN ? void 0 : eN.filter((NN => nN !== NN))
        }
      }
    })
  },
  12074: (NN, nN) => {
    class eN {
      constructor() {
        this.handlers = []
      }
      register(NN) {
        return this.handlers.push(NN), this
      }
      invoke() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        this.handlers.forEach((NN => NN.apply(this, nN)))
      }
      invokeAsync() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return Promise.all(this.handlers.map((NN => NN.apply(this, nN))))
      }
      remove(NN) {
        const nN = this.handlers.indexOf(NN);
        this.handlers[nN] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    nN.EventEmitter = eN, nN.createSignal = function() {
      const NN = new eN;

      function nN(nN) {
        return NN.register(nN, null === this)
      }
      return nN.once = nN => {
        const eN = function() {
          for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
          nN.apply(this, ON), NN.remove(eN)
        };
        NN.register(eN)
      }, nN.remove = nN => NN.remove(nN), nN.invoke = function() {
        return NN.invoke(...arguments)
      }, nN.invokeAsync = function() {
        return NN.invokeAsync(...arguments)
      }, nN.clear = () => NN.clear(), nN
    }
  },
  12011: (NN, nN) => {
    var eN;
    nN.CloseCode = void 0, (eN = nN.CloseCode || (nN.CloseCode = {}))[eN.CONSENTED = 4e3] = "CONSENTED", eN[eN.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class tN extends Error {
      constructor(NN, nN) {
        super(nN), this.name = "ServerError", this.code = NN
      }
    }
    class ON extends Error {
      constructor(NN) {
        super(NN), this.name = "AbortError"
      }
    }
    nN.AbortError = ON, nN.ServerError = tN
  },
  12002: (NN, nN, eN) => {
    eN(12004);
    var tN = eN(12007),
      ON = eN(12057),
      VN = eN(12017),
      uN = eN(12105),
      KN = eN(12011),
      HN = eN(12080),
      FN = eN(12118),
      fN = eN(12060);
    fN.registerSerializer("schema", HN.TE), fN.registerSerializer("none", FN.NoneSerializer), nN.Client = tN.Client, nN.MatchMakeError = tN.MatchMakeError, Object.defineProperty(nN, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return ON.ErrorCode
      }
    }), Object.defineProperty(nN, "Protocol", {
      enumerable: !0,
      get: function() {
        return ON.Protocol
      }
    }), nN.bd = VN.bd, nN.Auth = uN.Auth, nN.ServerError = KN.ServerError, nN.TE = HN.TE, nN.getStateCallbacks = HN.getStateCallbacks, nN.registerSerializer = fN.registerSerializer
  },
  12004: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = NN => null !== NN && "object" === typeof NN && NN.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12118: (NN, nN) => {
    nN.NoneSerializer = class {
      setState(NN) {}
      getState() {
        return null
      }
      patch(NN) {}
      teardown() {}
      handshake(NN) {}
    }
  },
  12080: (NN, nN, eN) => {
    var tN = eN(12039);
    nN.TE = class {
      setState(NN, nN) {
        this.gr.decode(NN, nN)
      }
      getState() {
        return this.state
      }
      patch(NN, nN) {
        return this.gr.decode(NN, nN)
      }
      teardown() {
        this.gr.root.clearRefs()
      }
      handshake(NN, nN) {
        this.state ? (tN.Reflection.decode(NN, nN), this.gr = new tN.Decoder(this.state)) : (this.gr = tN.Reflection.decode(NN, nN), this.state = this.gr.state)
      }
    }, nN.getStateCallbacks = function(NN) {
      try {
        return tN.getDecoderStateCallbacks(NN.lX.gr)
      } catch (nN) {
        return
      }
    }
  },
  12060: (NN, nN) => {
    const eN = {};
    nN.getSerializer = function(NN) {
      const nN = eN[NN];
      if (!nN) throw new Error("missing serializer: " + NN);
      return nN
    }, nN.registerSerializer = function(NN, nN) {
      eN[NN] = nN
    }
  },
  12032: (NN, nN, eN) => {
    var tN = eN(12009),
      ON = eN(12039);
    nN.H3TransportTransport = class {
      constructor(NN) {
        this.events = NN, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eN = nN.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(nN.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(NN, eN), this.wt.ready.then((NN => {
          console.log("WebTransport ready!", NN), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((NN => {
            this.reader = NN.value.readable.getReader(), this.writer = NN.value.writable.getWriter(), this.sendSeatReservation(nN.room.roomId, nN.sessionId, nN.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((NN => {
            console.error("failed to read incoming stream", NN), console.error("TODO: close the connection")
          }))
        })).catch((NN => {
          console.log("WebTransport not ready!", NN), this._close()
        })), this.wt.closed.then((NN => {
          console.log("WebTransport closed w/ success", NN), this.events.onclose({
            code: NN.closeCode,
            reason: NN.reason
          })
        })).catch((NN => {
          console.log("WebTransport closed w/ error", NN), this.events.onerror(NN), this.events.onclose({
            code: NN.closeCode,
            reason: NN.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(NN) {
        const nN = ON.encode.number(this.lengthPrefixBuffer, NN.length, {
            offset: 0
          }),
          eN = new Uint8Array(nN + NN.length);
        eN.set(this.lengthPrefixBuffer.subarray(0, nN), 0), eN.set(NN, nN), this.writer.write(eN)
      }
      sendUnreliable(NN) {
        const nN = ON.encode.number(this.lengthPrefixBuffer, NN.length, {
            offset: 0
          }),
          eN = new Uint8Array(nN + NN.length);
        eN.set(this.lengthPrefixBuffer.subarray(0, nN), 0), eN.set(NN, nN), this.unreliableWriter.write(eN)
      }
      close(NN, nN) {
        try {
          this.wt.close({
            closeCode: NN,
            reason: nN
          })
        } catch (eN) {
          console.error(eN)
        }
      }
      readIncomingData() {
        return tN.__awaiter(this, void 0, void 0, (function*() {
          let NN;
          for (; this.isOpen;) {
            try {
              NN = yield this.reader.read();
              const nN = NN.value,
                eN = {
                  offset: 0
                };
              do {
                const NN = ON.decode.number(nN, eN);
                this.events.onmessage({
                  data: nN.subarray(eN.offset, eN.offset + NN)
                }), eN.offset += NN
              } while (eN.offset < nN.length)
            } catch (nN) {
              -1 === nN.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", nN);
              break
            }
            if (NN.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return tN.__awaiter(this, void 0, void 0, (function*() {
          let NN;
          for (; this.isOpen;) {
            try {
              NN = yield this.unreliableReader.read();
              const nN = NN.value,
                eN = {
                  offset: 0
                };
              do {
                const NN = ON.decode.number(nN, eN);
                this.events.onmessage({
                  data: nN.subarray(eN.offset, eN.offset + NN)
                }), eN.offset += NN
              } while (eN.offset < nN.length)
            } catch (nN) {
              -1 === nN.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", nN);
              break
            }
            if (NN.done) break
          }
        }))
      }
      sendSeatReservation(NN, nN, eN) {
        const tN = {
            offset: 0
          },
          VN = [];
        ON.encode.string(VN, NN, tN), ON.encode.string(VN, nN, tN), eN && ON.encode.string(VN, eN, tN), this.writer.write(new Uint8Array(VN).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12043: (NN, nN, eN) => {
    var tN = eN(12049);
    const ON = globalThis.WebSocket || tN;
    nN.WebSocketTransport = class {
      constructor(NN) {
        this.events = NN
      }
      send(NN) {
        this.ws.send(NN)
      }
      sendUnreliable(NN) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(NN, nN) {
        try {
          this.ws = new ON(NN, {
            headers: nN,
            protocols: this.protocols
          })
        } catch (eN) {
          this.ws = new ON(NN, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(NN, nN) {
        this.ws.close(NN, nN)
      }
      get isOpen() {
        return this.ws.readyState === ON.OPEN
      }
    }
  },
  12049: NN => {
    NN.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12099: (NN, nN, eN) => {
    function tN(NN, nN) {
      nN.headers = NN.headers || {}, nN.statusMessage = NN.statusText, nN.statusCode = NN.status, nN.data = NN.response
    }

    function ON(NN, nN, eN) {
      return new Promise((function(ON, VN) {
        eN = eN || {};
        var uN, KN, HN, FN = new XMLHttpRequest,
          fN = eN.body,
          rN = eN.headers || {};
        for (uN in eN.timeout && (FN.timeout = eN.timeout), FN.ontimeout = FN.onerror = function(NN) {
            NN.timeout = "timeout" == NN.type, VN(NN)
          }, FN.onabort = function(NN) {
            NN.aborted = !0, VN(NN)
          }, FN.open(NN, nN.href || nN), FN.onload = function() {
            for (HN = FN.getAllResponseHeaders().trim().split(/[\r\n]+/), tN(FN, FN); KN = HN.shift();) KN = KN.split(": "), FN.headers[KN.shift().toLowerCase()] = KN.join(": ");
            if ((KN = FN.headers["content-type"]) && ~KN.indexOf("application/json")) try {
              FN.data = JSON.parse(FN.data, eN.reviver)
            } catch (NN) {
              return tN(FN, NN), VN(NN)
            }(FN.status >= 400 ? VN : ON)(FN)
          }, typeof FormData < "u" && fN instanceof FormData || fN && "object" == typeof fN && (rN["content-type"] = "application/json", fN = JSON.stringify(fN)), FN.withCredentials = !!eN.withCredentials, rN) FN.setRequestHeader(uN, rN[uN]);
        FN.send(fN), eN.signal && eN.signal.addEventListener("abort", (function() {
          FN.abort()
        }))
      }))
    }
    eN.r(nN), eN.d(nN, {
      del: () => HN,
      get: () => VN,
      patch: () => KN,
      post: () => uN,
      put: () => FN,
      send: () => ON
    });
    var VN = ON.bind(ON, "GET"),
      uN = ON.bind(ON, "POST"),
      KN = ON.bind(ON, "PATCH"),
      HN = ON.bind(ON, "DELETE"),
      FN = ON.bind(ON, "PUT")
  },
  12086: (NN, nN, eN) => {
    var tN, ON, VN;
    eN.r(nN), eN.d(nN, {
      ALWAYS: () => Wn,
      C1: () => gN,
      DECIMAL_FIT: () => qn,
      DECIMAL_ROUND: () => zn,
      Decoder: () => Hn,
      Encoder: () => En,
      FLOAT32_OPTIONS: () => Ln,
      NEVER: () => mn,
      Packr: () => pn,
      RESERVE_START_SPACE: () => ne,
      RESET_BUFFER_MODE: () => Ne,
      REUSE_BUFFER_MODE: () => An,
      Unpackr: () => GN,
      addExtension: () => Un,
      clearSource: () => un,
      decode: () => dn,
      decodeIter: () => ee,
      encode: () => Pn,
      encodeIter: () => te,
      isNativeAccelerationEnabled: () => kN,
      mapsAsObjects: () => Ve,
      pack: () => an,
      roundFloat32: () => Xn,
      unpack: () => fn,
      unpackMultiple: () => rn,
      useRecords: () => Oe
    });
    try {
      tN = new TextDecoder
    } catch (ue) {}
    var uN = 0;
    const KN = [];
    var HN, FN, fN, rN, dN, LN = KN,
      BN = 0,
      jN = {},
      TN = 0,
      hN = 0,
      RN = [],
      XN = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class YN {}
    const gN = new YN;
    gN.name = "MessagePack 0xC1";
    var JN, iN, wN, ZN = !1,
      bN = 2;
    try {
      new Function("")
    } catch (ue) {
      bN = 1 / 0
    }
    class GN {
      constructor(NN) {
        NN && (!1 === NN.useRecords && void 0 === NN.mapsAsObjects && (NN.mapsAsObjects = !0), NN.sequential && !1 !== NN.trusted && (NN.trusted = !0, NN.structures || 0 == NN.useRecords || (NN.structures = [], NN.maxSharedStructures || (NN.maxSharedStructures = 0))), NN.structures ? NN.structures.sharedLength = NN.structures.length : NN.getStructures && ((NN.structures = []).uninitialized = !0, NN.structures.sharedLength = 0), NN.int64AsNumber && (NN.int64AsType = "number")), Object.assign(this, NN)
      }
      unpack(NN, nN) {
        if (ON) return Vn((() => (un(), this ? this.unpack(NN, nN) : GN.prototype.unpack.call(XN, NN, nN))));
        NN.buffer || NN.constructor !== ArrayBuffer || (NN = "undefined" !== typeof Buffer ? Buffer.from(NN) : new Uint8Array(NN)), "object" === typeof nN ? (VN = nN.end || NN.length, uN = nN.start || 0) : (uN = 0, VN = nN > -1 ? nN : NN.length), BN = 0, hN = 0, FN = null, LN = KN, fN = null, ON = NN;
        try {
          dN = NN.dataView || (NN.dataView = new DataView(NN.buffer, NN.byteOffset, NN.byteLength))
        } catch (ue) {
          if (ON = null, NN instanceof Uint8Array) throw ue;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (NN && "object" == typeof NN ? NN.constructor.name : typeof NN))
        }
        if (this instanceof GN) {
          if (jN = this, this.structures) return HN = this.structures, sN(nN);
          (!HN || HN.length > 0) && (HN = [])
        } else jN = XN, (!HN || HN.length > 0) && (HN = []);
        return sN(nN)
      }
      unpackMultiple(NN, nN) {
        let eN, tN = 0;
        try {
          ZN = !0;
          let ON = NN.length,
            VN = this ? this.unpack(NN, ON) : Fn.unpack(NN, ON);
          if (!nN) {
            for (eN = [VN]; uN < ON;) tN = uN, eN.push(sN());
            return eN
          }
          if (!1 === nN(VN, tN, uN)) return;
          for (; uN < ON;)
            if (tN = uN, !1 === nN(sN(), tN, uN)) return
        } catch (ue) {
          throw ue.lastPosition = tN, ue.values = eN, ue
        } finally {
          ZN = !1, un()
        }
      }
      _mergeStructures(NN, nN) {
        iN && (NN = iN.call(this, NN)), NN = NN || [], Object.isFrozen(NN) && (NN = NN.map((NN => NN.slice(0))));
        for (let eN = 0, tN = NN.length; eN < tN; eN++) {
          let nN = NN[eN];
          nN && (nN.isShared = !0, eN >= 32 && (nN.highByte = eN - 32 >> 5))
        }
        NN.sharedLength = NN.length;
        for (let eN in nN || [])
          if (eN >= 0) {
            let tN = NN[eN],
              ON = nN[eN];
            ON && (tN && ((NN.restoreStructures || (NN.restoreStructures = []))[eN] = tN), NN[eN] = ON)
          } return this.structures = NN
      }
      decode(NN, nN) {
        return this.unpack(NN, nN)
      }
    }

    function sN(NN) {
      try {
        if (!jN.trusted && !ZN) {
          let NN = HN.sharedLength || 0;
          NN < HN.length && (HN.length = NN)
        }
        let nN;
        if (jN.randomAccessStructure && ON[uN] < 64 && ON[uN] >= 32 && JN ? (nN = JN(ON, uN, VN, jN), ON = null, NN && NN.lazy || !nN || (nN = nN.toJSON()), uN = VN) : nN = oN(), fN && (uN = fN.postBundlePosition, fN = null), ZN && (HN.restoreStructures = null), uN == VN) HN && HN.restoreStructures && cN(), HN = null, ON = null, rN && (rN = null);
        else {
          if (uN > VN) throw new Error("Unexpected end of MessagePack data");
          if (!ZN) {
            let NN;
            try {
              NN = JSON.stringify(nN, ((NN, nN) => "bigint" === typeof nN ? `${nN}n` : nN)).slice(0, 100)
            } catch (ue) {
              NN = "(JSON view not available " + ue + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + NN)
          }
        }
        return nN
      } catch (ue) {
        throw HN && HN.restoreStructures && cN(), un(), (ue instanceof RangeError || ue.message.startsWith("Unexpected end of buffer") || uN > VN) && (ue.incomplete = !0), ue
      }
    }

    function cN() {
      for (let NN in HN.restoreStructures) HN[NN] = HN.restoreStructures[NN];
      HN.restoreStructures = null
    }

    function oN() {
      let NN = ON[uN++];
      if (NN < 160) {
        if (NN < 128) {
          if (NN < 64) return NN;
          {
            let nN = HN[63 & NN] || jN.getStructures && DN()[63 & NN];
            return nN ? (nN.read || (nN.read = CN(nN, 63 & NN)), nN.read()) : NN
          }
        }
        if (NN < 144) {
          if (NN -= 128, jN.mapsAsObjects) {
            let nN = {};
            for (let eN = 0; eN < NN; eN++) {
              let NN = qN();
              "__proto__" === NN && (NN = "__proto_"), nN[NN] = oN()
            }
            return nN
          } {
            let nN = new Map;
            for (let eN = 0; eN < NN; eN++) nN.set(oN(), oN());
            return nN
          }
        } {
          NN -= 144;
          let nN = new Array(NN);
          for (let eN = 0; eN < NN; eN++) nN[eN] = oN();
          return jN.freezeData ? Object.freeze(nN) : nN
        }
      }
      if (NN < 192) {
        let nN = NN - 160;
        if (hN >= uN) return FN.slice(uN - TN, (uN += nN) - TN);
        if (0 == hN && VN < 140) {
          let NN = nN < 16 ? PN(nN) : aN(nN);
          if (null != NN) return NN
        }
        return pN(nN)
      } {
        let nN;
        switch (NN) {
          case 192:
            return null;
          case 193:
            return fN ? (nN = oN(), nN > 0 ? fN[1].slice(fN.position1, fN.position1 += nN) : fN[0].slice(fN.position0, fN.position0 -= nN)) : gN;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (nN = ON[uN++], void 0 === nN) throw new Error("Unexpected end of buffer");
            return mN(nN);
          case 197:
            return nN = dN.getUint16(uN), uN += 2, mN(nN);
          case 198:
            return nN = dN.getUint32(uN), uN += 4, mN(nN);
          case 199:
            return WN(ON[uN++]);
          case 200:
            return nN = dN.getUint16(uN), uN += 2, WN(nN);
          case 201:
            return nN = dN.getUint32(uN), uN += 4, WN(nN);
          case 202:
            if (nN = dN.getFloat32(uN), jN.useFloat32 > 2) {
              let NN = Kn[(127 & ON[uN]) << 1 | ON[uN + 1] >> 7];
              return uN += 4, (NN * nN + (nN > 0 ? .5 : -.5) | 0) / NN
            }
            return uN += 4, nN;
          case 203:
            return nN = dN.getFloat64(uN), uN += 8, nN;
          case 204:
            return ON[uN++];
          case 205:
            return nN = dN.getUint16(uN), uN += 2, nN;
          case 206:
            return nN = dN.getUint32(uN), uN += 4, nN;
          case 207:
            return "number" === jN.int64AsType ? (nN = 4294967296 * dN.getUint32(uN), nN += dN.getUint32(uN + 4)) : "string" === jN.int64AsType ? nN = dN.getBigUint64(uN).toString() : "auto" === jN.int64AsType ? (nN = dN.getBigUint64(uN), nN <= BigInt(2) << BigInt(52) && (nN = Number(nN))) : nN = dN.getBigUint64(uN), uN += 8, nN;
          case 208:
            return dN.getInt8(uN++);
          case 209:
            return nN = dN.getInt16(uN), uN += 2, nN;
          case 210:
            return nN = dN.getInt32(uN), uN += 4, nN;
          case 211:
            return "number" === jN.int64AsType ? (nN = 4294967296 * dN.getInt32(uN), nN += dN.getUint32(uN + 4)) : "string" === jN.int64AsType ? nN = dN.getBigInt64(uN).toString() : "auto" === jN.int64AsType ? (nN = dN.getBigInt64(uN), nN >= BigInt(-2) << BigInt(52) && nN <= BigInt(2) << BigInt(52) && (nN = Number(nN))) : nN = dN.getBigInt64(uN), uN += 8, nN;
          case 212:
            if (nN = ON[uN++], 114 == nN) return Nn(63 & ON[uN++]);
            {
              let NN = RN[nN];
              if (NN) return NN.read ? (uN++, NN.read(oN())) : NN.noBuffer ? (uN++, NN()) : NN(ON.subarray(uN, ++uN));
              throw new Error("Unknown extension " + nN)
            }
          case 213:
            return nN = ON[uN], 114 == nN ? (uN++, Nn(63 & ON[uN++], ON[uN++])) : WN(2);
          case 214:
            return WN(4);
          case 215:
            return WN(8);
          case 216:
            return WN(16);
          case 217:
            return nN = ON[uN++], hN >= uN ? FN.slice(uN - TN, (uN += nN) - TN) : vN(nN);
          case 218:
            return nN = dN.getUint16(uN), hN >= (uN += 2) ? FN.slice(uN - TN, (uN += nN) - TN) : IN(nN);
          case 219:
            return nN = dN.getUint32(uN), hN >= (uN += 4) ? FN.slice(uN - TN, (uN += nN) - TN) : SN(nN);
          case 220:
            return nN = dN.getUint16(uN), uN += 2, QN(nN);
          case 221:
            return nN = dN.getUint32(uN), uN += 4, QN(nN);
          case 222:
            return nN = dN.getUint16(uN), uN += 2, lN(nN);
          case 223:
            return nN = dN.getUint32(uN), uN += 4, lN(nN);
          default:
            if (NN >= 224) return NN - 256;
            if (void 0 === NN) {
              let NN = new Error("Unexpected end of MessagePack data");
              throw NN.incomplete = !0, NN
            }
            throw new Error("Unknown MessagePack token " + NN)
        }
      }
    }
    const yN = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function CN(NN, nN) {
      function eN() {
        if (eN.count++ > bN) {
          let eN = NN.read = new Function("r", "return function(){return " + (jN.freezeData ? "Object.freeze" : "") + "({" + NN.map((NN => "__proto__" === NN ? "__proto_:r()" : yN.test(NN) ? NN + ":r()" : "[" + JSON.stringify(NN) + "]:r()")).join(",") + "})}")(oN);
          return 0 === NN.highByte && (NN.read = MN(nN, NN.read)), eN()
        }
        let tN = {};
        for (let nN = 0, eN = NN.length; nN < eN; nN++) {
          let eN = NN[nN];
          "__proto__" === eN && (eN = "__proto_"), tN[eN] = oN()
        }
        return jN.freezeData ? Object.freeze(tN) : tN
      }
      return eN.count = 0, 0 === NN.highByte ? MN(nN, eN) : eN
    }
    const MN = (NN, nN) => function() {
      let eN = ON[uN++];
      if (0 === eN) return nN();
      let tN = NN < 32 ? -(NN + (eN << 5)) : NN + (eN << 5),
        VN = HN[tN] || DN()[tN];
      if (!VN) throw new Error("Record id is not defined for " + tN);
      return VN.read || (VN.read = CN(VN, NN)), VN.read()
    };

    function DN() {
      let NN = Vn((() => (ON = null, jN.getStructures())));
      return HN = jN._mergeStructures(NN, HN)
    }
    var pN = UN,
      vN = UN,
      IN = UN,
      SN = UN;
    let kN = !1;

    function UN(NN) {
      let nN;
      if (NN < 16 && (nN = PN(NN))) return nN;
      if (NN > 64 && tN) return tN.decode(ON.subarray(uN, uN += NN));
      const eN = uN + NN,
        VN = [];
      for (nN = ""; uN < eN;) {
        const NN = ON[uN++];
        if (0 === (128 & NN)) VN.push(NN);
        else if (192 === (224 & NN)) {
          const nN = 63 & ON[uN++];
          VN.push((31 & NN) << 6 | nN)
        } else if (224 === (240 & NN)) {
          const nN = 63 & ON[uN++],
            eN = 63 & ON[uN++];
          VN.push((31 & NN) << 12 | nN << 6 | eN)
        } else if (240 === (248 & NN)) {
          let nN = (7 & NN) << 18 | (63 & ON[uN++]) << 12 | (63 & ON[uN++]) << 6 | 63 & ON[uN++];
          nN > 65535 && (nN -= 65536, VN.push(nN >>> 10 & 1023 | 55296), nN = 56320 | 1023 & nN), VN.push(nN)
        } else VN.push(NN);
        VN.length >= 4096 && (nN += xN.apply(String, VN), VN.length = 0)
      }
      return VN.length > 0 && (nN += xN.apply(String, VN)), nN
    }

    function QN(NN) {
      let nN = new Array(NN);
      for (let eN = 0; eN < NN; eN++) nN[eN] = oN();
      return jN.freezeData ? Object.freeze(nN) : nN
    }

    function lN(NN) {
      if (jN.mapsAsObjects) {
        let nN = {};
        for (let eN = 0; eN < NN; eN++) {
          let NN = qN();
          "__proto__" === NN && (NN = "__proto_"), nN[NN] = oN()
        }
        return nN
      } {
        let nN = new Map;
        for (let eN = 0; eN < NN; eN++) nN.set(oN(), oN());
        return nN
      }
    }
    var xN = String.fromCharCode;

    function aN(NN) {
      let nN = uN,
        eN = new Array(NN);
      for (let tN = 0; tN < NN; tN++) {
        const NN = ON[uN++];
        if ((128 & NN) > 0) return void(uN = nN);
        eN[tN] = NN
      }
      return xN.apply(String, eN)
    }

    function PN(NN) {
      if (NN < 4) {
        if (NN < 2) {
          if (0 === NN) return "";
          {
            let NN = ON[uN++];
            return (128 & NN) > 1 ? void(uN -= 1) : xN(NN)
          }
        } {
          let nN = ON[uN++],
            eN = ON[uN++];
          if ((128 & nN) > 0 || (128 & eN) > 0) return void(uN -= 2);
          if (NN < 3) return xN(nN, eN);
          let tN = ON[uN++];
          return (128 & tN) > 0 ? void(uN -= 3) : xN(nN, eN, tN)
        }
      } {
        let nN = ON[uN++],
          eN = ON[uN++],
          tN = ON[uN++],
          VN = ON[uN++];
        if ((128 & nN) > 0 || (128 & eN) > 0 || (128 & tN) > 0 || (128 & VN) > 0) return void(uN -= 4);
        if (NN < 6) {
          if (4 === NN) return xN(nN, eN, tN, VN);
          {
            let NN = ON[uN++];
            return (128 & NN) > 0 ? void(uN -= 5) : xN(nN, eN, tN, VN, NN)
          }
        }
        if (NN < 8) {
          let KN = ON[uN++],
            HN = ON[uN++];
          if ((128 & KN) > 0 || (128 & HN) > 0) return void(uN -= 6);
          if (NN < 7) return xN(nN, eN, tN, VN, KN, HN);
          let FN = ON[uN++];
          return (128 & FN) > 0 ? void(uN -= 7) : xN(nN, eN, tN, VN, KN, HN, FN)
        } {
          let KN = ON[uN++],
            HN = ON[uN++],
            FN = ON[uN++],
            fN = ON[uN++];
          if ((128 & KN) > 0 || (128 & HN) > 0 || (128 & FN) > 0 || (128 & fN) > 0) return void(uN -= 8);
          if (NN < 10) {
            if (8 === NN) return xN(nN, eN, tN, VN, KN, HN, FN, fN);
            {
              let NN = ON[uN++];
              return (128 & NN) > 0 ? void(uN -= 9) : xN(nN, eN, tN, VN, KN, HN, FN, fN, NN)
            }
          }
          if (NN < 12) {
            let rN = ON[uN++],
              dN = ON[uN++];
            if ((128 & rN) > 0 || (128 & dN) > 0) return void(uN -= 10);
            if (NN < 11) return xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN);
            let LN = ON[uN++];
            return (128 & LN) > 0 ? void(uN -= 11) : xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN, LN)
          } {
            let rN = ON[uN++],
              dN = ON[uN++],
              LN = ON[uN++],
              BN = ON[uN++];
            if ((128 & rN) > 0 || (128 & dN) > 0 || (128 & LN) > 0 || (128 & BN) > 0) return void(uN -= 12);
            if (NN < 14) {
              if (12 === NN) return xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN, LN, BN);
              {
                let NN = ON[uN++];
                return (128 & NN) > 0 ? void(uN -= 13) : xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN, LN, BN, NN)
              }
            } {
              let jN = ON[uN++],
                TN = ON[uN++];
              if ((128 & jN) > 0 || (128 & TN) > 0) return void(uN -= 14);
              if (NN < 15) return xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN);
              let hN = ON[uN++];
              return (128 & hN) > 0 ? void(uN -= 15) : xN(nN, eN, tN, VN, KN, HN, FN, fN, rN, dN, LN, BN, jN, TN, hN)
            }
          }
        }
      }
    }

    function EN() {
      let NN, nN = ON[uN++];
      if (nN < 192) NN = nN - 160;
      else switch (nN) {
        case 217:
          NN = ON[uN++];
          break;
        case 218:
          NN = dN.getUint16(uN), uN += 2;
          break;
        case 219:
          NN = dN.getUint32(uN), uN += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return UN(NN)
    }

    function mN(NN) {
      return jN.copyBuffers ? Uint8Array.prototype.slice.call(ON, uN, uN += NN) : ON.subarray(uN, uN += NN)
    }

    function WN(NN) {
      let nN = ON[uN++];
      if (RN[nN]) {
        let eN;
        return RN[nN](ON.subarray(uN, eN = uN += NN), (NN => {
          uN = NN;
          try {
            return oN()
          } finally {
            uN = eN
          }
        }))
      }
      throw new Error("Unknown extension type " + nN)
    }
    var zN = new Array(4096);

    function qN() {
      let NN = ON[uN++];
      if (!(NN >= 160 && NN < 192)) return uN--, AN(oN());
      if (NN -= 160, hN >= uN) return FN.slice(uN - TN, (uN += NN) - TN);
      if (!(0 == hN && VN < 180)) return pN(NN);
      let nN, eN = 4095 & (NN << 5 ^ (NN > 1 ? dN.getUint16(uN) : NN > 0 ? ON[uN] : 0)),
        tN = zN[eN],
        KN = uN,
        HN = uN + NN - 3,
        fN = 0;
      if (tN && tN.bytes == NN) {
        for (; KN < HN;) {
          if (nN = dN.getUint32(KN), nN != tN[fN++]) {
            KN = 1879048192;
            break
          }
          KN += 4
        }
        for (HN += 3; KN < HN;)
          if (nN = ON[KN++], nN != tN[fN++]) {
            KN = 1879048192;
            break
          } if (KN === HN) return uN = KN, tN.string;
        HN -= 3, KN = uN
      }
      for (tN = [], zN[eN] = tN, tN.bytes = NN; KN < HN;) nN = dN.getUint32(KN), tN.push(nN), KN += 4;
      for (HN += 3; KN < HN;) nN = ON[KN++], tN.push(nN);
      let rN = NN < 16 ? PN(NN) : aN(NN);
      return tN.string = null != rN ? rN : pN(NN)
    }

    function AN(NN) {
      if ("string" === typeof NN) return NN;
      if ("number" === typeof NN || "boolean" === typeof NN || "bigint" === typeof NN) return NN.toString();
      if (null == NN) return NN + "";
      if (jN.allowArraysInMapKeys && Array.isArray(NN) && NN.flat().every((NN => ["string", "number", "boolean", "bigint"].includes(typeof NN)))) return NN.flat().toString();
      throw new Error("Invalid property type for record: " + typeof NN)
    }
    const Nn = (NN, nN) => {
      let eN = oN().map(AN),
        tN = NN;
      void 0 !== nN && (NN = NN < 32 ? -((nN << 5) + NN) : (nN << 5) + NN, eN.highByte = nN);
      let ON = HN[NN];
      return ON && (ON.isShared || ZN) && ((HN.restoreStructures || (HN.restoreStructures = []))[NN] = ON), HN[NN] = eN, eN.read = CN(eN, tN), eN.read()
    };
    RN[0] = () => {}, RN[0].noBuffer = !0, RN[66] = NN => {
      let nN = NN.length,
        eN = BigInt(128 & NN[0] ? NN[0] - 256 : NN[0]);
      for (let tN = 1; tN < nN; tN++) eN <<= BigInt(8), eN += BigInt(NN[tN]);
      return eN
    };
    let nn = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    RN[101] = () => {
      let NN = oN();
      return (nn[NN[0]] || Error)(NN[1], {
        cause: NN[2]
      })
    }, RN[105] = NN => {
      if (!1 === jN.structuredClone) throw new Error("Structured clone extension is disabled");
      let nN = dN.getUint32(uN - 4);
      rN || (rN = new Map);
      let eN, tN = ON[uN];
      eN = tN >= 144 && tN < 160 || 220 == tN || 221 == tN ? [] : {};
      let VN = {
        target: eN
      };
      rN.set(nN, VN);
      let KN = oN();
      return VN.used ? Object.assign(eN, KN) : (VN.target = KN, KN)
    }, RN[112] = NN => {
      if (!1 === jN.structuredClone) throw new Error("Structured clone extension is disabled");
      let nN = dN.getUint32(uN - 4),
        eN = rN.get(nN);
      return eN.used = !0, eN.target
    }, RN[115] = () => new Set(oN());
    const en = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((NN => NN + "Array"));
    let tn = "object" === typeof globalThis ? globalThis : window;
    RN[116] = NN => {
      let nN = NN[0],
        eN = en[nN];
      if (!eN) {
        if (16 === nN) {
          let nN = new ArrayBuffer(NN.length - 1);
          return new Uint8Array(nN).set(NN.subarray(1)), nN
        }
        throw new Error("Could not find typed array for code " + nN)
      }
      return new tn[eN](Uint8Array.prototype.slice.call(NN, 1).buffer)
    }, RN[120] = () => {
      let NN = oN();
      return new RegExp(NN[0], NN[1])
    };
    const On = [];

    function Vn(NN) {
      wN && wN();
      let nN = VN,
        eN = uN,
        tN = BN,
        KN = TN,
        RN = hN,
        XN = FN,
        YN = LN,
        gN = rN,
        JN = fN,
        iN = new Uint8Array(ON.slice(0, VN)),
        bN = HN,
        GN = HN.slice(0, HN.length),
        sN = jN,
        cN = ZN,
        oN = NN();
      return VN = nN, uN = eN, BN = tN, TN = KN, hN = RN, FN = XN, LN = YN, rN = gN, fN = JN, ON = iN, ZN = cN, (HN = bN).splice(0, HN.length, ...GN), jN = sN, dN = new DataView(ON.buffer, ON.byteOffset, ON.byteLength), oN
    }

    function un() {
      ON = null, rN = null, HN = null
    }
    RN[98] = NN => {
      let nN = (NN[0] << 24) + (NN[1] << 16) + (NN[2] << 8) + NN[3],
        eN = uN;
      return uN += nN - NN.length, fN = On, (fN = [EN(), EN()]).position0 = 0, fN.position1 = 0, fN.postBundlePosition = uN, uN = eN, oN()
    }, RN[255] = NN => 4 == NN.length ? new Date(1e3 * (16777216 * NN[0] + (NN[1] << 16) + (NN[2] << 8) + NN[3])) : 8 == NN.length ? new Date(((NN[0] << 22) + (NN[1] << 14) + (NN[2] << 6) + (NN[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & NN[3]) + 16777216 * NN[4] + (NN[5] << 16) + (NN[6] << 8) + NN[7])) : 12 == NN.length ? new Date(((NN[0] << 24) + (NN[1] << 16) + (NN[2] << 8) + NN[3]) / 1e6 + 1e3 * ((128 & NN[4] ? -281474976710656 : 0) + 1099511627776 * NN[6] + 4294967296 * NN[7] + 16777216 * NN[8] + (NN[9] << 16) + (NN[10] << 8) + NN[11])) : new Date("invalid");
    const Kn = new Array(147);
    for (let Ke = 0; Ke < 256; Ke++) Kn[Ke] = +("1e" + Math.floor(45.15 - .30103 * Ke));
    const Hn = GN;
    var Fn = new GN({
      useRecords: !1
    });
    const fn = Fn.unpack,
      rn = Fn.unpackMultiple,
      dn = Fn.unpack,
      Ln = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Bn, jn, Tn, hn = new Float32Array(1),
      Rn = new Uint8Array(hn.buffer, 0, 4);

    function Xn(NN) {
      hn[0] = NN;
      let nN = Kn[(127 & Rn[3]) << 1 | Rn[2] >> 7];
      return (nN * NN + (NN > 0 ? .5 : -.5) | 0) / nN
    }
    try {
      Bn = new TextEncoder
    } catch (ue) {}
    const Yn = "undefined" !== typeof Buffer,
      gn = Yn ? function(NN) {
        return Buffer.allocUnsafeSlow(NN)
      } : Uint8Array,
      Jn = Yn ? Buffer : Uint8Array,
      wn = Yn ? 4294967296 : 2144337920;
    let Zn, bn, Gn, sn, cn, yn = 0,
      Cn = null;
    const Mn = /[\u0080-\uFFFF]/,
      Dn = Symbol("record-id");
    class pn extends GN {
      constructor(NN) {
        let nN, eN, tN, ON;
        super(NN), this.offset = 0;
        let VN = Jn.prototype.utf8Write ? function(NN, nN) {
            return Zn.utf8Write(NN, nN, Zn.byteLength - nN)
          } : !(!Bn || !Bn.encodeInto) && function(NN, nN) {
            return Bn.encodeInto(NN, Zn.subarray(nN)).written
          },
          uN = this;
        NN || (NN = {});
        let KN = NN && NN.sequential,
          HN = NN.structures || NN.saveStructures,
          FN = NN.maxSharedStructures;
        if (null == FN && (FN = HN ? 32 : 0), FN > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        NN.structuredClone && void 0 == NN.moreTypes && (this.moreTypes = !0);
        let fN = NN.maxOwnStructures;
        null == fN && (fN = HN ? 32 : 64), this.structures || 0 == NN.useRecords || (this.structures = []);
        let rN = FN > 32 || fN + FN > 64,
          dN = FN + 64,
          LN = FN + fN + 64;
        if (LN > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let BN = [],
          jN = 0,
          TN = 0;
        this.pack = this.encode = function(NN, VN) {
          if (Zn || (Zn = new gn(8192), Gn = Zn.dataView || (Zn.dataView = new DataView(Zn.buffer, 0, 8192)), yn = 0), sn = Zn.length - 10, sn - yn < 2048 ? (Zn = new gn(Zn.length), Gn = Zn.dataView || (Zn.dataView = new DataView(Zn.buffer, 0, Zn.length)), sn = Zn.length - 10, yn = 0) : yn = yn + 7 & 2147483640, nN = yn, VN & ne && (yn += 255 & VN), ON = uN.structuredClone ? new Map : null, uN.bundleStrings && "string" !== typeof NN ? (Cn = [], Cn.size = 1 / 0) : Cn = null, tN = uN.structures, tN) {
            tN.uninitialized && (tN = uN._mergeStructures(uN.getStructures()));
            let NN = tN.sharedLength || 0;
            if (NN > FN) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + tN.sharedLength);
            if (!tN.transitions) {
              tN.transitions = Object.create(null);
              for (let nN = 0; nN < NN; nN++) {
                let NN = tN[nN];
                if (!NN) continue;
                let eN, ON = tN.transitions;
                for (let nN = 0, tN = NN.length; nN < tN; nN++) {
                  let tN = NN[nN];
                  eN = ON[tN], eN || (eN = ON[tN] = Object.create(null)), ON = eN
                }
                ON[Dn] = nN + 64
              }
              this.lastNamedStructuresLength = NN
            }
            KN || (tN.nextId = NN + 64)
          }
          let HN;
          eN && (eN = !1);
          try {
            uN.randomAccessStructure && NN && NN.constructor && NN.constructor === Object ? GN(NN) : XN(NN);
            let eN = Cn;
            if (Cn && kn(nN, XN, 0), ON && ON.idsToInsert) {
              let NN = ON.idsToInsert.sort(((NN, nN) => NN.offset > nN.offset ? 1 : -1)),
                tN = NN.length,
                VN = -1;
              for (; eN && tN > 0;) {
                let ON = NN[--tN].offset + nN;
                ON < eN.stringsPosition + nN && -1 === VN && (VN = 0), ON > eN.position + nN ? VN >= 0 && (VN += 6) : (VN >= 0 && (Gn.setUint32(eN.position + nN, Gn.getUint32(eN.position + nN) + VN), VN = -1), eN = eN.previous, tN++)
              }
              VN >= 0 && eN && Gn.setUint32(eN.position + nN, Gn.getUint32(eN.position + nN) + VN), yn += 6 * NN.length, yn > sn && wN(yn), uN.offset = yn;
              let KN = function(NN, nN) {
                let eN, tN = 6 * nN.length,
                  ON = NN.length - tN;
                for (; eN = nN.pop();) {
                  let nN = eN.offset,
                    VN = eN.id;
                  NN.copyWithin(nN + tN, nN, ON), tN -= 6;
                  let uN = nN + tN;
                  NN[uN++] = 214, NN[uN++] = 105, NN[uN++] = VN >> 24, NN[uN++] = VN >> 16 & 255, NN[uN++] = VN >> 8 & 255, NN[uN++] = 255 & VN, ON = nN
                }
                return NN
              }(Zn.subarray(nN, yn), NN);
              return ON = null, KN
            }
            return uN.offset = yn, VN & An ? (Zn.start = nN, Zn.end = yn, Zn) : Zn.subarray(nN, yn)
          } catch (ue) {
            throw HN = ue, ue
          } finally {
            if (tN && (hN(), eN && uN.saveStructures)) {
              let eN = tN.sharedLength || 0,
                ON = Zn.subarray(nN, yn),
                KN = Qn(tN, uN);
              if (!HN) return !1 === uN.saveStructures(KN, KN.isCompatible) ? uN.pack(NN, VN) : (uN.lastNamedStructuresLength = eN, Zn.length > 1073741824 && (Zn = null), ON)
            }
            Zn.length > 1073741824 && (Zn = null), VN & Ne && (yn = nN)
          }
        };
        const hN = () => {
            TN < 10 && TN++;
            let NN = tN.sharedLength || 0;
            if (tN.length > NN && !KN && (tN.length = NN), jN > 1e4) tN.transitions = null, TN = 0, jN = 0, BN.length > 0 && (BN = []);
            else if (BN.length > 0 && !KN) {
              for (let NN = 0, nN = BN.length; NN < nN; NN++) BN[NN][Dn] = 0;
              BN = []
            }
          },
          RN = NN => {
            var nN = NN.length;
            nN < 16 ? Zn[yn++] = 144 | nN : nN < 65536 ? (Zn[yn++] = 220, Zn[yn++] = nN >> 8, Zn[yn++] = 255 & nN) : (Zn[yn++] = 221, Gn.setUint32(yn, nN), yn += 4);
            for (let eN = 0; eN < nN; eN++) XN(NN[eN])
          },
          XN = NN => {
            yn > sn && (Zn = wN(yn));
            var eN, tN = typeof NN;
            if ("string" === tN) {
              let tN, ON = NN.length;
              if (Cn && ON >= 4 && ON < 4096) {
                if ((Cn.size += ON) > 21760) {
                  let NN, eN, tN = (Cn[0] ? 3 * Cn[0].length + Cn[1].length : 0) + 10;
                  yn + tN > sn && (Zn = wN(yn + tN)), Cn.position ? (eN = Cn, Zn[yn] = 200, yn += 3, Zn[yn++] = 98, NN = yn - nN, yn += 4, kn(nN, XN, 0), Gn.setUint16(NN + nN - 3, yn - nN - NN)) : (Zn[yn++] = 214, Zn[yn++] = 98, NN = yn - nN, yn += 4), Cn = ["", ""], Cn.previous = eN, Cn.size = 0, Cn.position = NN
                }
                let eN = Mn.test(NN);
                return Cn[eN ? 0 : 1] += NN, Zn[yn++] = 193, void XN(eN ? -ON : ON)
              }
              tN = ON < 32 ? 1 : ON < 256 ? 2 : ON < 65536 ? 3 : 5;
              let uN = 3 * ON;
              if (yn + uN > sn && (Zn = wN(yn + uN)), ON < 64 || !VN) {
                let nN, VN, uN, KN = yn + tN;
                for (nN = 0; nN < ON; nN++) VN = NN.charCodeAt(nN), VN < 128 ? Zn[KN++] = VN : VN < 2048 ? (Zn[KN++] = VN >> 6 | 192, Zn[KN++] = 63 & VN | 128) : 55296 === (64512 & VN) && 56320 === (64512 & (uN = NN.charCodeAt(nN + 1))) ? (VN = 65536 + ((1023 & VN) << 10) + (1023 & uN), nN++, Zn[KN++] = VN >> 18 | 240, Zn[KN++] = VN >> 12 & 63 | 128, Zn[KN++] = VN >> 6 & 63 | 128, Zn[KN++] = 63 & VN | 128) : (Zn[KN++] = VN >> 12 | 224, Zn[KN++] = VN >> 6 & 63 | 128, Zn[KN++] = 63 & VN | 128);
                eN = KN - yn - tN
              } else eN = VN(NN, yn + tN);
              eN < 32 ? Zn[yn++] = 160 | eN : eN < 256 ? (tN < 2 && Zn.copyWithin(yn + 2, yn + 1, yn + 1 + eN), Zn[yn++] = 217, Zn[yn++] = eN) : eN < 65536 ? (tN < 3 && Zn.copyWithin(yn + 3, yn + 2, yn + 2 + eN), Zn[yn++] = 218, Zn[yn++] = eN >> 8, Zn[yn++] = 255 & eN) : (tN < 5 && Zn.copyWithin(yn + 5, yn + 3, yn + 3 + eN), Zn[yn++] = 219, Gn.setUint32(yn, eN), yn += 4), yn += eN
            } else if ("number" === tN)
              if (NN >>> 0 === NN) NN < 32 || NN < 128 && !1 === this.useRecords || NN < 64 && !this.randomAccessStructure ? Zn[yn++] = NN : NN < 256 ? (Zn[yn++] = 204, Zn[yn++] = NN) : NN < 65536 ? (Zn[yn++] = 205, Zn[yn++] = NN >> 8, Zn[yn++] = 255 & NN) : (Zn[yn++] = 206, Gn.setUint32(yn, NN), yn += 4);
              else if ((NN | 0) === NN) NN >= -32 ? Zn[yn++] = 256 + NN : NN >= -128 ? (Zn[yn++] = 208, Zn[yn++] = NN + 256) : NN >= -32768 ? (Zn[yn++] = 209, Gn.setInt16(yn, NN), yn += 2) : (Zn[yn++] = 210, Gn.setInt32(yn, NN), yn += 4);
            else {
              let nN;
              if ((nN = this.useFloat32) > 0 && NN < 4294967296 && NN >= -2147483648) {
                let eN;
                if (Zn[yn++] = 202, Gn.setFloat32(yn, NN), nN < 4 || ((eN = NN * Kn[(127 & Zn[yn]) << 1 | Zn[yn + 1] >> 7]) | 0) === eN) return void(yn += 4);
                yn--
              }
              Zn[yn++] = 203, Gn.setFloat64(yn, NN), yn += 8
            } else if ("object" === tN || "function" === tN)
              if (NN) {
                if (ON) {
                  let eN = ON.get(NN);
                  if (eN) {
                    if (!eN.id) {
                      let NN = ON.idsToInsert || (ON.idsToInsert = []);
                      eN.id = NN.push(eN)
                    }
                    return Zn[yn++] = 214, Zn[yn++] = 112, Gn.setUint32(yn, eN.id), void(yn += 4)
                  }
                  ON.set(NN, {
                    offset: yn - nN
                  })
                }
                let VN = NN.constructor;
                if (VN === Object) iN(NN);
                else if (VN === Array) RN(NN);
                else if (VN === Map)
                  if (this.mapAsEmptyObject) Zn[yn++] = 128;
                  else {
                    (eN = NN.size) < 16 ? Zn[yn++] = 128 | eN : eN < 65536 ? (Zn[yn++] = 222, Zn[yn++] = eN >> 8, Zn[yn++] = 255 & eN) : (Zn[yn++] = 223, Gn.setUint32(yn, eN), yn += 4);
                    for (let [nN, eN] of NN) XN(nN), XN(eN)
                  }
                else {
                  for (let nN = 0, eN = jn.length; nN < eN; nN++) {
                    if (NN instanceof Tn[nN]) {
                      let eN = jn[nN];
                      if (eN.write) {
                        eN.type && (Zn[yn++] = 212, Zn[yn++] = eN.type, Zn[yn++] = 0);
                        let nN = eN.write.call(this, NN);
                        return void(nN === NN ? Array.isArray(NN) ? RN(NN) : iN(NN) : XN(nN))
                      }
                      let tN, ON = Zn,
                        VN = Gn,
                        uN = yn;
                      Zn = null;
                      try {
                        tN = eN.pack.call(this, NN, (NN => (Zn = ON, ON = null, yn += NN, yn > sn && wN(yn), {
                          target: Zn,
                          targetView: Gn,
                          position: yn - NN
                        })), XN)
                      } finally {
                        ON && (Zn = ON, Gn = VN, yn = uN, sn = Zn.length - 10)
                      }
                      return void(tN && (tN.length + yn > sn && wN(tN.length + yn), yn = Sn(tN, Zn, yn, eN.type)))
                    }
                  }
                  if (Array.isArray(NN)) RN(NN);
                  else {
                    if (NN.toJSON) {
                      const nN = NN.toJSON();
                      if (nN !== NN) return XN(nN)
                    }
                    if ("function" === tN) return XN(this.writeFunction && this.writeFunction(NN));
                    iN(NN)
                  }
                }
              } else Zn[yn++] = 192;
            else if ("boolean" === tN) Zn[yn++] = NN ? 195 : 194;
            else if ("bigint" === tN) {
              if (NN < BigInt(1) << BigInt(63) && NN >= -(BigInt(1) << BigInt(63))) Zn[yn++] = 211, Gn.setBigInt64(yn, NN);
              else if (NN < BigInt(1) << BigInt(64) && NN > 0) Zn[yn++] = 207, Gn.setBigUint64(yn, NN);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return XN(NN.toString());
                  if (this.useBigIntExtension && NN < BigInt(2) ** BigInt(1023) && NN > -(BigInt(2) ** BigInt(1023))) {
                    Zn[yn++] = 199, yn++, Zn[yn++] = 66;
                    let nN, eN = [];
                    do {
                      let tN = NN & BigInt(255);
                      nN = (tN & BigInt(128)) === (NN < BigInt(0) ? BigInt(128) : BigInt(0)), eN.push(tN), NN >>= BigInt(8)
                    } while (NN !== BigInt(0) && NN !== BigInt(-1) || !nN);
                    Zn[yn - 2] = eN.length;
                    for (let NN = eN.length; NN > 0;) Zn[yn++] = Number(eN[--NN]);
                    return
                  }
                  throw new RangeError(NN + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Zn[yn++] = 203, Gn.setFloat64(yn, Number(NN))
              }
              yn += 8
            } else {
              if ("undefined" !== tN) throw new Error("Unknown type: " + tN);
              this.encodeUndefinedAsNil ? Zn[yn++] = 192 : (Zn[yn++] = 212, Zn[yn++] = 0, Zn[yn++] = 0)
            }
          },
          YN = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? NN => {
            let nN;
            if (this.skipValues) {
              nN = [];
              for (let eN in NN) "function" === typeof NN.hasOwnProperty && !NN.hasOwnProperty(eN) || this.skipValues.includes(NN[eN]) || nN.push(eN)
            } else nN = Object.keys(NN);
            let eN, tN = nN.length;
            if (tN < 16 ? Zn[yn++] = 128 | tN : tN < 65536 ? (Zn[yn++] = 222, Zn[yn++] = tN >> 8, Zn[yn++] = 255 & tN) : (Zn[yn++] = 223, Gn.setUint32(yn, tN), yn += 4), this.coercibleKeyAsNumber)
              for (let ON = 0; ON < tN; ON++) {
                eN = nN[ON];
                let tN = Number(eN);
                XN(isNaN(tN) ? eN : tN), XN(NN[eN])
              } else
                for (let ON = 0; ON < tN; ON++) XN(eN = nN[ON]), XN(NN[eN])
          } : NN => {
            Zn[yn++] = 222;
            let eN = yn - nN;
            yn += 2;
            let tN = 0;
            for (let nN in NN)("function" !== typeof NN.hasOwnProperty || NN.hasOwnProperty(nN)) && (XN(nN), XN(NN[nN]), tN++);
            if (tN > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Zn[eN++ + nN] = tN >> 8, Zn[eN + nN] = 255 & tN
          },
          gN = !1 === this.useRecords ? YN : NN.progressiveRecords && !rN ? NN => {
            let eN, ON, VN = tN.transitions || (tN.transitions = Object.create(null)),
              uN = yn++ - nN;
            for (let KN in NN)
              if ("function" !== typeof NN.hasOwnProperty || NN.hasOwnProperty(KN)) {
                if (eN = VN[KN], eN) VN = eN;
                else {
                  let HN = Object.keys(NN),
                    FN = VN;
                  VN = tN.transitions;
                  let fN = 0;
                  for (let NN = 0, nN = HN.length; NN < nN; NN++) {
                    let nN = HN[NN];
                    eN = VN[nN], eN || (eN = VN[nN] = Object.create(null), fN++), VN = eN
                  }
                  uN + nN + 1 == yn ? (yn--, ZN(VN, HN, fN)) : bN(VN, HN, uN, fN), ON = !0, VN = FN[KN]
                }
                XN(NN[KN])
              } if (!ON) {
              let eN = VN[Dn];
              eN ? Zn[uN + nN] = eN : bN(VN, Object.keys(NN), uN, 0)
            }
          } : NN => {
            let nN, eN = tN.transitions || (tN.transitions = Object.create(null)),
              ON = 0;
            for (let tN in NN)("function" !== typeof NN.hasOwnProperty || NN.hasOwnProperty(tN)) && (nN = eN[tN], nN || (nN = eN[tN] = Object.create(null), ON++), eN = nN);
            let VN = eN[Dn];
            VN ? VN >= 96 && rN ? (Zn[yn++] = 96 + (31 & (VN -= 96)), Zn[yn++] = VN >> 5) : Zn[yn++] = VN : ZN(eN, eN.__keys__ || Object.keys(NN), ON);
            for (let tN in NN)("function" !== typeof NN.hasOwnProperty || NN.hasOwnProperty(tN)) && XN(NN[tN])
          },
          JN = "function" == typeof this.useRecords && this.useRecords,
          iN = JN ? NN => {
            JN(NN) ? gN(NN) : YN(NN)
          } : gN,
          wN = NN => {
            let eN;
            if (NN > 16777216) {
              if (NN - nN > wn) throw new Error("Packed buffer would be larger than maximum buffer size");
              eN = Math.min(wn, 4096 * Math.round(Math.max((NN - nN) * (NN > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else eN = 1 + (Math.max(NN - nN << 2, Zn.length - 1) >> 12) << 12;
            let tN = new gn(eN);
            return Gn = tN.dataView || (tN.dataView = new DataView(tN.buffer, 0, eN)), NN = Math.min(NN, Zn.length), Zn.copy ? Zn.copy(tN, 0, nN, NN) : tN.set(Zn.slice(nN, NN)), yn -= nN, nN = 0, sn = tN.length - 10, Zn = tN
          },
          ZN = (NN, nN, ON) => {
            let VN = tN.nextId;
            VN || (VN = 64), VN < dN && this.shouldShareStructure && !this.shouldShareStructure(nN) ? (VN = tN.nextOwnId, VN < LN || (VN = dN), tN.nextOwnId = VN + 1) : (VN >= LN && (VN = dN), tN.nextId = VN + 1);
            let uN = nN.highByte = VN >= 96 && rN ? VN - 96 >> 5 : -1;
            NN[Dn] = VN, NN.__keys__ = nN, tN[VN - 64] = nN, VN < dN ? (nN.isShared = !0, tN.sharedLength = VN - 63, eN = !0, uN >= 0 ? (Zn[yn++] = 96 + (31 & VN), Zn[yn++] = uN) : Zn[yn++] = VN) : (uN >= 0 ? (Zn[yn++] = 213, Zn[yn++] = 114, Zn[yn++] = 96 + (31 & VN), Zn[yn++] = uN) : (Zn[yn++] = 212, Zn[yn++] = 114, Zn[yn++] = VN), ON && (jN += TN * ON), BN.length >= fN && (BN.shift()[Dn] = 0), BN.push(NN), XN(nN))
          },
          bN = (NN, eN, tN, ON) => {
            let VN = Zn,
              uN = yn,
              KN = sn,
              HN = nN;
            Zn = bn, yn = 0, nN = 0, Zn || (bn = Zn = new gn(8192)), sn = Zn.length - 10, ZN(NN, eN, ON), bn = Zn;
            let FN = yn;
            if (Zn = VN, yn = uN, sn = KN, nN = HN, FN > 1) {
              let NN = yn + FN - 1;
              NN > sn && wN(NN);
              let eN = tN + nN;
              Zn.copyWithin(eN + FN, eN + 1, yn), Zn.set(bn.slice(0, FN), eN), yn = NN
            } else Zn[tN + nN] = bn[0]
          },
          GN = NN => {
            let ON = cn(NN, Zn, nN, yn, tN, wN, ((NN, nN, tN) => {
              if (tN) return eN = !0;
              yn = nN;
              let ON = Zn;
              return XN(NN), hN(), ON !== Zn ? {
                position: yn,
                targetView: Gn,
                target: Zn
              } : yn
            }), this);
            if (0 === ON) return iN(NN);
            yn = ON
          }
      }
      useBuffer(NN) {
        Zn = NN, Gn = Zn.dataView || (Zn.dataView = new DataView(Zn.buffer, Zn.byteOffset, Zn.byteLength)), yn = 0
      }
      set position(NN) {
        yn = NN
      }
      get position() {
        return yn
      }
      set buffer(NN) {
        Zn = NN
      }
      get buffer() {
        return Zn
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function vn(NN, nN, eN, tN) {
      let ON = NN.byteLength;
      if (ON + 1 < 256) {
        var {
          target: VN,
          position: uN
        } = eN(4 + ON);
        VN[uN++] = 199, VN[uN++] = ON + 1
      } else if (ON + 1 < 65536) {
        var {
          target: VN,
          position: uN
        } = eN(5 + ON);
        VN[uN++] = 200, VN[uN++] = ON + 1 >> 8, VN[uN++] = ON + 1 & 255
      } else {
        var {
          target: VN,
          position: uN,
          targetView: KN
        } = eN(7 + ON);
        VN[uN++] = 201, KN.setUint32(uN, ON + 1), uN += 4
      }
      VN[uN++] = 116, VN[uN++] = nN, NN.buffer || (NN = new Uint8Array(NN)), VN.set(new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength), uN)
    }

    function In(NN, nN) {
      let eN = NN.byteLength;
      var tN, ON;
      if (eN < 256) {
        var {
          target: tN,
          position: ON
        } = nN(eN + 2);
        tN[ON++] = 196, tN[ON++] = eN
      } else if (eN < 65536) {
        var {
          target: tN,
          position: ON
        } = nN(eN + 3);
        tN[ON++] = 197, tN[ON++] = eN >> 8, tN[ON++] = 255 & eN
      } else {
        var {
          target: tN,
          position: ON,
          targetView: VN
        } = nN(eN + 5);
        tN[ON++] = 198, VN.setUint32(ON, eN), ON += 4
      }
      tN.set(NN, ON)
    }

    function Sn(NN, nN, eN, tN) {
      let ON = NN.length;
      switch (ON) {
        case 1:
          nN[eN++] = 212;
          break;
        case 2:
          nN[eN++] = 213;
          break;
        case 4:
          nN[eN++] = 214;
          break;
        case 8:
          nN[eN++] = 215;
          break;
        case 16:
          nN[eN++] = 216;
          break;
        default:
          ON < 256 ? (nN[eN++] = 199, nN[eN++] = ON) : ON < 65536 ? (nN[eN++] = 200, nN[eN++] = ON >> 8, nN[eN++] = 255 & ON) : (nN[eN++] = 201, nN[eN++] = ON >> 24, nN[eN++] = ON >> 16 & 255, nN[eN++] = ON >> 8 & 255, nN[eN++] = 255 & ON)
      }
      return nN[eN++] = tN, nN.set(NN, eN), eN += ON
    }

    function kn(NN, nN, eN) {
      if (Cn.length > 0) {
        Gn.setUint32(Cn.position + NN, yn + eN - Cn.position - NN), Cn.stringsPosition = yn - NN;
        let tN = Cn;
        Cn = null, nN(tN[0]), nN(tN[1])
      }
    }

    function Un(NN) {
      if (NN.Class) {
        if (!NN.pack && !NN.write) throw new Error("Extension has no pack or write function");
        if (NN.pack && !NN.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Tn.unshift(NN.Class), jn.unshift(NN)
      }! function(NN) {
        NN.unpack ? RN[NN.type] = NN.unpack : RN[NN.type] = NN
      }(NN)
    }

    function Qn(NN, nN) {
      return NN.isCompatible = NN => {
        let eN = !NN || (nN.lastNamedStructuresLength || 0) === NN.length;
        return eN || nN._mergeStructures(NN), eN
      }, NN
    }
    Tn = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, YN], jn = [{
      pack(NN, nN, eN) {
        let tN = NN.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === NN.getMilliseconds()) && tN >= 0 && tN < 4294967296) {
          let {
            target: NN,
            targetView: eN,
            position: ON
          } = nN(6);
          NN[ON++] = 214, NN[ON++] = 255, eN.setUint32(ON, tN)
        } else if (tN > 0 && tN < 4294967296) {
          let {
            target: eN,
            targetView: ON,
            position: VN
          } = nN(10);
          eN[VN++] = 215, eN[VN++] = 255, ON.setUint32(VN, 4e6 * NN.getMilliseconds() + (tN / 1e3 / 4294967296 | 0)), ON.setUint32(VN + 4, tN)
        } else if (isNaN(tN)) {
          if (this.onInvalidDate) return nN(0), eN(this.onInvalidDate());
          let {
            target: NN,
            targetView: tN,
            position: ON
          } = nN(3);
          NN[ON++] = 212, NN[ON++] = 255, NN[ON++] = 255
        } else {
          let {
            target: eN,
            targetView: ON,
            position: VN
          } = nN(15);
          eN[VN++] = 199, eN[VN++] = 12, eN[VN++] = 255, ON.setUint32(VN, 1e6 * NN.getMilliseconds()), ON.setBigInt64(VN + 4, BigInt(Math.floor(tN)))
        }
      }
    }, {
      pack(NN, nN, eN) {
        if (this.setAsEmptyObject) return nN(0), eN({});
        let tN = Array.from(NN),
          {
            target: ON,
            position: VN
          } = nN(this.moreTypes ? 3 : 0);
        this.moreTypes && (ON[VN++] = 212, ON[VN++] = 115, ON[VN++] = 0), eN(tN)
      }
    }, {
      pack(NN, nN, eN) {
        let {
          target: tN,
          position: ON
        } = nN(this.moreTypes ? 3 : 0);
        this.moreTypes && (tN[ON++] = 212, tN[ON++] = 101, tN[ON++] = 0), eN([NN.name, NN.message, NN.cause])
      }
    }, {
      pack(NN, nN, eN) {
        let {
          target: tN,
          position: ON
        } = nN(this.moreTypes ? 3 : 0);
        this.moreTypes && (tN[ON++] = 212, tN[ON++] = 120, tN[ON++] = 0), eN([NN.source, NN.flags])
      }
    }, {
      pack(NN, nN) {
        this.moreTypes ? vn(NN, 16, nN) : In(Yn ? Buffer.from(NN) : new Uint8Array(NN), nN)
      }
    }, {
      pack(NN, nN) {
        let eN = NN.constructor;
        eN !== Jn && this.moreTypes ? vn(NN, en.indexOf(eN.name), nN) : In(NN, nN)
      }
    }, {
      pack(NN, nN) {
        let {
          target: eN,
          position: tN
        } = nN(1);
        eN[tN] = 193
      }
    }];
    let xn = new pn({
      useRecords: !1
    });
    const an = xn.pack,
      Pn = xn.pack,
      En = pn,
      {
        NEVER: mn,
        ALWAYS: Wn,
        DECIMAL_ROUND: zn,
        DECIMAL_FIT: qn
      } = Ln,
      An = 512,
      Ne = 1024,
      ne = 2048;
    const ee = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!NN || "object" !== typeof NN) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const eN = new GN(nN);
        let tN;
        const ON = NN => {
          let nN;
          tN && (NN = Buffer.concat([tN, NN]), tN = void 0);
          try {
            nN = eN.unpackMultiple(NN)
          } catch (ON) {
            if (!ON.incomplete) throw ON;
            tN = NN.slice(ON.lastPosition), nN = ON.values
          }
          return nN
        };
        return "function" === typeof NN[Symbol.iterator] ? function*() {
          for (const nN of NN) yield* ON(nN)
        }() : "function" === typeof NN[Symbol.asyncIterator] ? async function*() {
          for await (const nN of NN) yield* ON(nN)
        }(): void 0
      },
      te = function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (NN && "object" === typeof NN) {
          if ("function" === typeof NN[Symbol.iterator]) return function*(NN, nN) {
            const eN = new pn(nN);
            for (const tN of NN) yield eN.pack(tN)
          }(NN, nN);
          if ("function" === typeof NN.then || "function" === typeof NN[Symbol.asyncIterator]) return async function*(NN, nN) {
            const eN = new pn(nN);
            for await (const tN of NN) yield eN.pack(tN)
          }(NN, nN);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Oe = !1,
      Ve = !0
  },
  12039: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      $changes: () => jN,
      $childType: () => TN,
      $decoder: () => fN,
      $deleteByIndex: () => LN,
      $encoder: () => FN,
      $filter: () => rN,
      $getByIndex: () => dN,
      $numFields: () => bN,
      $refId: () => KN,
      $track: () => HN,
      $values: () => gN,
      ArraySchema: () => Vt,
      Callbacks: () => uO,
      ChangeTree: () => Ce,
      CollectionSchema: () => Ht,
      Decoder: () => qt,
      Encoder: () => Et,
      FieldBuilder: () => rt,
      MapSchema: () => Kt,
      Metadata: () => zn,
      OPERATION: () => ON,
      Reflection: () => eO,
      ReflectionField: () => NO,
      ReflectionType: () => nO,
      Root: () => Mt,
      Schema: () => yt,
      SetSchema: () => Ft,
      StateCallbackStrategy: () => VO,
      StateView: () => St,
      StreamSchema: () => ft,
      TypeContext: () => Qn,
      createPool: () => HO,
      decode: () => Xn,
      decodeKeyValueOperation: () => Ae,
      decodeSchemaOperation: () => qe,
      defineCustomTypes: () => wn,
      defineTypes: () => st,
      deprecated: () => bt,
      dumpChanges: () => ot,
      encode: () => nn,
      encodeArray: () => Ue,
      encodeIndexedEntry: () => Se,
      encodeKeyValueOperation: () => ke,
      encodeMapEntry: () => Ie,
      encodeSchemaOperation: () => ve,
      yB: () => Rt,
      fullStateOnly: () => Jt,
      getDecoderStateCallbacks: () => tO,
      getEncodeDescriptor: () => te,
      getRawChangesCallback: () => OO,
      isBuilder: () => dt,
      patchOnly: () => gt,
      registerType: () => Jn,
      schema: () => ct,
      t: () => Tt,
      type: () => it,
      unreliable: () => Yt,
      view: () => Xt
    });
    const tN = 255;
    var ON;

    function VN(NN) {
      Object.defineProperty(NN, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(NN) {
      NN[NN.ADD = 128] = "ADD", NN[NN.REPLACE = 0] = "REPLACE", NN[NN.DELETE = 64] = "DELETE", NN[NN.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", NN[NN.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", NN[NN.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", NN[NN.CLEAR = 10] = "CLEAR", NN[NN.REVERSE = 15] = "REVERSE", NN[NN.MOVE = 32] = "MOVE", NN[NN.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", NN[NN.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(ON || (ON = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const uN = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const NN = "colyseus.symbolRegistry",
        nN = uN[NN] || (uN[NN] = Object.create(null));
      Symbol.for = function(NN) {
        return nN[NN] || (nN[NN] = Symbol(NN))
      }, Symbol.keyFor = function(NN) {
        for (const eN in nN)
          if (nN[eN] === NN) return eN
      }
    }
    const KN = Symbol.for("$refId"),
      HN = "~track",
      FN = "~encoder",
      fN = "~decoder",
      rN = "~filter",
      dN = "~getByIndex",
      LN = "~deleteByIndex",
      BN = "~resyncPrune",
      jN = Symbol.for("$changes"),
      TN = Symbol.for("$childType"),
      hN = Symbol.for("$proxyTarget"),
      RN = "~onEncodeEnd",
      XN = "~reset",
      YN = "~onDecodeEnd",
      gN = Symbol.for("$values"),
      JN = "~builder",
      iN = "~descriptors",
      wN = "~__encodeDescriptor",
      ZN = "~encoders",
      bN = "~__numFields",
      GN = "~__refTypeFieldIndexes",
      sN = "~__viewFieldIndexes",
      cN = "$__fieldIndexesByViewTag",
      oN = "~__unreliableFieldIndexes",
      yN = "~__patchOnlyFieldIndexes",
      CN = "~__fullSyncSkipIndexes",
      MN = "~__fullStateOnlyFieldIndexes",
      DN = "~__streamFieldIndexes",
      pN = "~__streamPriorities";
    let vN;
    try {
      vN = new TextEncoder
    } catch (FO) {}
    const IN = new ArrayBuffer(8),
      SN = new Int32Array(IN),
      kN = new Float32Array(IN),
      UN = new Float64Array(IN),
      QN = new BigInt64Array(IN),
      lN = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(NN, nN) {
        for (var eN = 0, tN = 0, ON = 0, VN = NN.length; ON < VN; ON++)(eN = NN.charCodeAt(ON)) < 128 ? tN += 1 : eN < 2048 ? tN += 2 : eN < 55296 || eN >= 57344 ? tN += 3 : (ON++, tN += 4);
        return tN
      };

    function xN(NN, nN, eN) {
      for (var tN = 0, ON = 0, VN = nN.length; ON < VN; ON++)(tN = nN.charCodeAt(ON)) < 128 ? NN[eN.offset++] = tN : tN < 2048 ? (NN[eN.offset] = 192 | tN >> 6, NN[eN.offset + 1] = 128 | 63 & tN, eN.offset += 2) : tN < 55296 || tN >= 57344 ? (NN[eN.offset] = 224 | tN >> 12, NN[eN.offset + 1] = 128 | tN >> 6 & 63, NN[eN.offset + 2] = 128 | 63 & tN, eN.offset += 3) : (ON++, tN = 65536 + ((1023 & tN) << 10 | 1023 & nN.charCodeAt(ON)), NN[eN.offset] = 240 | tN >> 18, NN[eN.offset + 1] = 128 | tN >> 12 & 63, NN[eN.offset + 2] = 128 | tN >> 6 & 63, NN[eN.offset + 3] = 128 | 63 & tN, eN.offset += 4)
    }

    function aN(NN, nN, eN) {
      NN[eN.offset++] = 255 & nN
    }

    function PN(NN, nN, eN) {
      NN[eN.offset++] = 255 & nN, NN[eN.offset++] = nN >> 8 & 255
    }

    function EN(NN, nN, eN) {
      NN[eN.offset++] = 255 & nN, NN[eN.offset++] = nN >> 8 & 255
    }

    function mN(NN, nN, eN) {
      NN[eN.offset++] = 255 & nN, NN[eN.offset++] = nN >> 8 & 255, NN[eN.offset++] = nN >> 16 & 255, NN[eN.offset++] = nN >> 24 & 255
    }

    function WN(NN, nN, eN) {
      const tN = nN >> 24,
        ON = nN >> 16,
        VN = nN >> 8,
        uN = nN;
      NN[eN.offset++] = 255 & uN, NN[eN.offset++] = 255 & VN, NN[eN.offset++] = 255 & ON, NN[eN.offset++] = 255 & tN
    }

    function zN(NN, nN, eN) {
      const tN = Math.floor(nN / Math.pow(2, 32));
      WN(NN, nN >>> 0, eN), WN(NN, tN, eN)
    }

    function qN(NN, nN, eN) {
      const tN = nN / Math.pow(2, 32) | 0;
      WN(NN, nN >>> 0, eN), WN(NN, tN, eN)
    }

    function AN(NN, nN, eN) {
      kN[0] = nN, mN(NN, SN[0], eN)
    }

    function Nn(NN, nN, eN) {
      UN[0] = nN, mN(NN, SN[0], eN), mN(NN, SN[1], eN)
    }
    const nn = {
        int8: aN,
        uint8: function(NN, nN, eN) {
          NN[eN.offset++] = 255 & nN
        },
        int16: PN,
        uint16: EN,
        int32: mN,
        uint32: WN,
        int64: zN,
        uint64: qN,
        bigint64: function(NN, nN, eN) {
          QN[0] = BigInt.asIntN(64, nN), mN(NN, SN[0], eN), mN(NN, SN[1], eN)
        },
        biguint64: function(NN, nN, eN) {
          QN[0] = BigInt.asIntN(64, nN), mN(NN, SN[0], eN), mN(NN, SN[1], eN)
        },
        float32: AN,
        float64: Nn,
        boolean: function(NN, nN, eN) {
          NN[eN.offset++] = nN ? 1 : 0
        },
        string: function(NN, nN, eN) {
          nN || (nN = "");
          let tN = lN(nN, "utf8"),
            ON = 0;
          if (tN < 32) NN[eN.offset++] = 160 | tN, ON = 1;
          else if (tN < 256) NN[eN.offset++] = 217, NN[eN.offset++] = tN, ON = 2;
          else if (tN < 65536) NN[eN.offset++] = 218, EN(NN, tN, eN), ON = 3;
          else {
            if (!(tN < 4294967296)) throw new Error("String too long");
            NN[eN.offset++] = 219, WN(NN, tN, eN), ON = 5
          }
          return xN(NN, nN, eN), ON + tN
        },
        number: function NN(nN, eN, tN) {
          return isNaN(eN) ? NN(nN, 0, tN) : isFinite(eN) ? eN !== (0 | eN) ? Math.abs(eN) <= 34028235e31 && (kN[0] = eN, Math.abs(Math.abs(kN[0]) - Math.abs(eN)) < 1e-4) ? (nN[tN.offset++] = 202, AN(nN, eN, tN), 5) : (nN[tN.offset++] = 203, Nn(nN, eN, tN), 9) : eN >= 0 ? eN < 128 ? (nN[tN.offset++] = 255 & eN, 1) : eN < 256 ? (nN[tN.offset++] = 204, nN[tN.offset++] = 255 & eN, 2) : eN < 65536 ? (nN[tN.offset++] = 205, EN(nN, eN, tN), 3) : eN < 4294967296 ? (nN[tN.offset++] = 206, WN(nN, eN, tN), 5) : (nN[tN.offset++] = 207, qN(nN, eN, tN), 9) : eN >= -32 ? (nN[tN.offset++] = 224 | eN + 32, 1) : eN >= -128 ? (nN[tN.offset++] = 208, aN(nN, eN, tN), 2) : eN >= -32768 ? (nN[tN.offset++] = 209, PN(nN, eN, tN), 3) : eN >= -2147483648 ? (nN[tN.offset++] = 210, mN(nN, eN, tN), 5) : (nN[tN.offset++] = 211, zN(nN, eN, tN), 9) : NN(nN, eN > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, tN)
        },
        utf8Write: xN,
        utf8Length: lN
      },
      en = new ArrayBuffer(8),
      tn = new Int32Array(en),
      On = new Float32Array(en),
      Vn = new Float64Array(en),
      un = new BigUint64Array(en),
      Kn = new BigInt64Array(en);

    function Hn(NN, nN, eN) {
      eN > NN.length - nN.offset && (eN = NN.length - nN.offset);
      for (var tN = "", ON = 0, VN = nN.offset, uN = nN.offset + eN; VN < uN; VN++) {
        var KN = NN[VN];
        if (0 !== (128 & KN))
          if (192 !== (224 & KN))
            if (224 !== (240 & KN)) {
              if (240 !== (248 & KN)) {
                console.error("decode.utf8Read(): Invalid byte " + KN + " at offset " + VN + ". Skip to end of string: " + (nN.offset + eN));
                break
              }(ON = (7 & KN) << 18 | (63 & NN[++VN]) << 12 | (63 & NN[++VN]) << 6 | 63 & NN[++VN]) >= 65536 ? (ON -= 65536, tN += String.fromCharCode(55296 + (ON >>> 10), 56320 + (1023 & ON))) : tN += String.fromCharCode(ON)
            } else tN += String.fromCharCode((15 & KN) << 12 | (63 & NN[++VN]) << 6 | 63 & NN[++VN]);
        else tN += String.fromCharCode((31 & KN) << 6 | 63 & NN[++VN]);
        else tN += String.fromCharCode(KN)
      }
      return nN.offset += eN, tN
    }

    function Fn(NN, nN) {
      return fn(NN, nN) << 24 >> 24
    }

    function fn(NN, nN) {
      return NN[nN.offset++]
    }

    function rn(NN, nN) {
      return dn(NN, nN) << 16 >> 16
    }

    function dn(NN, nN) {
      return NN[nN.offset++] | NN[nN.offset++] << 8
    }

    function Ln(NN, nN) {
      return NN[nN.offset++] | NN[nN.offset++] << 8 | NN[nN.offset++] << 16 | NN[nN.offset++] << 24
    }

    function Bn(NN, nN) {
      return Ln(NN, nN) >>> 0
    }

    function jn(NN, nN) {
      return tn[0] = Ln(NN, nN), On[0]
    }

    function Tn(NN, nN) {
      return tn[0] = Ln(NN, nN), tn[1] = Ln(NN, nN), Vn[0]
    }

    function hn(NN, nN) {
      const eN = Bn(NN, nN);
      return Ln(NN, nN) * Math.pow(2, 32) + eN
    }

    function Rn(NN, nN) {
      const eN = Bn(NN, nN);
      return Bn(NN, nN) * Math.pow(2, 32) + eN
    }
    const Xn = {
        utf8Read: Hn,
        int8: Fn,
        uint8: fn,
        int16: rn,
        uint16: dn,
        int32: Ln,
        uint32: Bn,
        float32: jn,
        float64: Tn,
        int64: hn,
        uint64: Rn,
        bigint64: function(NN, nN) {
          return tn[0] = Ln(NN, nN), tn[1] = Ln(NN, nN), Kn[0]
        },
        biguint64: function(NN, nN) {
          return tn[0] = Ln(NN, nN), tn[1] = Ln(NN, nN), un[0]
        },
        boolean: function(NN, nN) {
          return fn(NN, nN) > 0
        },
        string: function(NN, nN) {
          const eN = NN[nN.offset++];
          let tN;
          return eN < 192 ? tN = 31 & eN : 217 === eN ? tN = fn(NN, nN) : 218 === eN ? tN = dn(NN, nN) : 219 === eN && (tN = Bn(NN, nN)), Hn(NN, nN, tN)
        },
        number: function(NN, nN) {
          const eN = NN[nN.offset++];
          return eN < 128 ? eN : 202 === eN ? jn(NN, nN) : 203 === eN ? Tn(NN, nN) : 204 === eN ? fn(NN, nN) : 205 === eN ? dn(NN, nN) : 206 === eN ? Bn(NN, nN) : 207 === eN ? Rn(NN, nN) : 208 === eN ? Fn(NN, nN) : 209 === eN ? rn(NN, nN) : 210 === eN ? Ln(NN, nN) : 211 === eN ? hn(NN, nN) : eN > 223 ? -1 * (255 - eN + 1) : void 0
        },
        stringCheck: function(NN, nN) {
          const eN = NN[nN.offset];
          return eN < 192 && eN > 160 || 217 === eN || 218 === eN || 219 === eN
        }
      },
      Yn = {},
      gn = new Map;

    function Jn(NN, nN) {
      nN.constructor && (Object.prototype.hasOwnProperty.call(nN, "constructor") && null == nN.constructor[Symbol.metadata] && VN(nN.constructor), gn.set(nN.constructor, NN), Yn[NN] = nN), nN.encode && (nn[NN] = nN.encode), nN.decode && (Xn[NN] = nN.decode)
    }

    function wn(NN) {
      for (const nN in NN) Jn(nN, NN[nN]);
      return NN => it(NN)
    }
    const Zn = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function bn() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Gn(NN) {
      return NN._stream ??= bn()
    }

    function sn(NN, nN, eN) {
      0 === nN.activeViews.size && Gn(NN).broadcastPending.add(eN)
    }

    function cn(NN, nN, eN, tN) {
      const VN = NN._stream;
      if (void 0 === VN) return !0;
      let uN = !1;
      return VN.broadcastPending.delete(tN) ? uN = !0 : VN.sentBroadcast.delete(tN) && VN.broadcastDeletes.add(tN), nN.forEachActiveView((NN => {
        const nN = VN.pendingByView.get(NN.id);
        if (nN?.has(tN)) return nN.delete(tN), void(uN = !0);
        const KN = VN.sentByView.get(NN.id);
        if (KN?.has(tN)) {
          KN.delete(tN);
          let nN = NN.changes.get(eN);
          void 0 === nN && (nN = new Map, NN.changes.set(eN, nN)), nN.set(tN, ON.DELETE)
        }
      })), uN
    }

    function yn(NN, nN) {
      const eN = NN._stream?.pendingByView;
      if (void 0 === eN) return !1;
      for (const [tN, ON] of eN)
        if (ON.size > 0 && void 0 !== nN.activeViews.get(tN)?.deref()) return !0;
      return !1
    }

    function Cn(NN) {
      const nN = NN._stream;
      return void 0 !== nN && (nN.broadcastPending.size > 0 || nN.broadcastDeletes.size > 0)
    }

    function Mn(NN, nN, eN) {
      const tN = Gn(NN);
      let ON = tN.pendingByView.get(nN);
      void 0 === ON && (ON = new Set, tN.pendingByView.set(nN, ON)), ON.add(eN)
    }

    function Dn(NN, nN) {
      const eN = NN._stream;
      void 0 !== eN && (eN.pendingByView.delete(nN), eN.sentByView.delete(nN), eN.priorityByView?.delete(nN))
    }
    const pn = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function vn(NN) {
      if (null == NN || "object" !== typeof NN) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: nN,
        max: eN
      } = NN;
      if ("number" !== typeof nN || "number" !== typeof eN || !(eN > nN) || !Number.isFinite(nN) || !Number.isFinite(eN)) throw new Error(`t.quantized(): require finite min < max (got min=${nN}, max=${eN}).`);
      const tN = NN.bits ?? 16;
      if (8 !== tN && 16 !== tN && 32 !== tN) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${tN}).`);
      const ON = NN.mode ?? "clamp";
      if ("clamp" !== ON && "wrap" !== ON) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(ON)}).`);
      const VN = "wrap" === ON,
        uN = Math.pow(2, tN);
      return {
        min: nN,
        max: eN,
        bits: tN,
        wrap: VN,
        wire: pn[tN],
        range: eN - nN,
        span: VN ? uN : nN === -eN ? uN - 2 : uN - 1
      }
    }

    function In(NN) {
      return null !== NN && "object" === typeof NN && void 0 !== NN.quantized
    }

    function Sn(NN, nN) {
      if (NN.wrap) {
        if (!Number.isFinite(nN)) return 0;
        const eN = NN.range;
        let tN = (nN - NN.min) % eN;
        tN < 0 && (tN += eN);
        const ON = NN.span;
        return Math.floor(tN / eN * ON + .5) % ON
      }
      if (nN !== nN) return 0;
      const eN = nN < NN.min ? NN.min : nN > NN.max ? NN.max : nN;
      return Math.floor((eN - NN.min) / NN.range * NN.span + .5)
    }

    function kn(NN, nN) {
      return NN.min + nN / NN.span * NN.range
    }

    function Un(NN) {
      const nN = nn[NN.wire];
      return (eN, tN, ON) => nN(eN, Sn(NN, tN), ON)
    }
    class Qn {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(NN) {
        const nN = Object.getPrototypeOf(NN);
        if (nN !== yt) {
          let eN = Qn.inheritedTypes.get(nN);
          eN || (eN = new Set, Qn.inheritedTypes.set(nN, eN)), eN.add(NN)
        }
      }
      static cache(NN) {
        let nN = Qn.cachedContexts.get(NN);
        return nN || (nN = new Qn(NN), Qn.cachedContexts.set(NN, nN)), nN
      }
      constructor(NN) {
        NN && this.discoverTypes(NN)
      }
      has(NN) {
        return this.schemas.has(NN)
      }
      get(NN) {
        return this.types[NN]
      }
      add(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(NN) && (this.types[nN] = NN, null == NN[Symbol.metadata] && zn.initialize(NN), this.schemas.set(NN, nN), !0)
      }
      getTypeId(NN) {
        return this.schemas.get(NN)
      }
      discoverTypes(NN) {
        if (!this.add(NN)) return;
        Qn.inheritedTypes.get(NN)?.forEach((NN => {
          this.discoverTypes(NN)
        }));
        let nN = NN;
        for (;
          (nN = Object.getPrototypeOf(nN)) && nN !== yt && nN !== Function.prototype;) this.discoverTypes(nN);
        const eN = NN[Symbol.metadata];
        (eN[sN] || eN[DN]) && (this.hasFilters = !0);
        for (const tN in eN) {
          const NN = eN[tN].type;
          if ("string" !== typeof NN && !In(NN))
            if ("function" === typeof NN) this.discoverTypes(NN);
            else {
              const nN = Object.values(NN)[0];
              if ("string" === typeof nN) continue;
              this.discoverTypes(nN)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function xn(NN) {
      const nN = Pn(NN);
      return nN ? {
        complexTypeKlass: Yn[nN],
        childType: NN[nN]
      } : {
        complexTypeKlass: !1,
        childType: NN
      }
    }

    function an(NN, nN) {
      const eN = En(NN),
        tN = Pn(eN),
        ON = tN && Pn(eN[tN]);
      if (ON) throw new Error(`${nN?`${nN}: `:""}@colyseus/schema: nested collections are not supported ("${tN}" of "${ON}"). Collections can only hold primitive types or Schema classes, wrap the inner ${ON} in a Schema class.`);
      return eN
    }

    function Pn(NN) {
      return "object" === typeof NN && null !== NN ? Object.keys(NN).find((NN => void 0 !== Yn[NN])) : void 0
    }

    function En(NN) {
      if ("object" !== typeof NN || null === NN) return NN;
      if (Array.isArray(NN)) return {
        array: En(NN[0])
      };
      const nN = function(NN) {
        const nN = Object.keys(NN),
          eN = nN.filter((NN => /\d+/.test(NN)));
        if (eN.length > 0 && eN.length === nN.length / 2 && NN[NN[eN[0]]] == eN[0]) return "number";
        if (nN.length > 0 && nN.every((nN => NN[nN] === nN))) return "string"
      }(NN);
      if (nN) return nN;
      if (In(NN)) return "string" === typeof NN.quantized.wire ? NN : {
        quantized: vn(NN.quantized)
      };
      if (void 0 !== NN.type) return En(NN.type);
      const eN = Pn(NN);
      return eN && (NN[eN] = En(NN[eN])), NN
    }
    const mn = [GN, oN, yN, CN, MN, DN, ZN];

    function Wn(NN, nN, eN) {
      NN[nN] || Object.defineProperty(NN, nN, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), NN[nN].push(eN)
    }
    const zn = {
        addField(NN, nN, eN, tN, ON) {
          if (nN >= 63) throw new Error(`Can't define field '${eN}'.\nSchema instances may only have up to 63 fields.`);
          NN[nN] = Object.assign(NN[nN] || {}, {
            type: tN,
            index: nN,
            name: eN
          }), Object.defineProperty(NN, iN, {
            value: NN[iN] || {},
            enumerable: !1,
            configurable: !0
          }), NN[iN][eN] = ON || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(NN, bN, {
            value: nN,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(NN, eN, {
            value: nN,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof NN[nN].type || In(NN[nN].type) || (void 0 === NN[GN] && Object.defineProperty(NN, GN, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), NN[GN].push(nN));
          const VN = NN[nN].type;
          if (VN && "object" === typeof VN && void 0 !== VN.stream) {
            if (void 0 !== VN.array) throw new Error(Zn);
            NN[nN].stream = !0, NN[DN] || Object.defineProperty(NN, DN, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), NN[DN].includes(nN) || NN[DN].push(nN);
            const ON = tN?.priority;
            "function" === typeof ON && zn.setStreamPriority(NN, eN, ON)
          }
        },
        setTag(NN, nN, eN) {
          const tN = NN[nN];
          if (NN[tN].tag = eN, NN[sN] || (Object.defineProperty(NN, sN, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(NN, cN, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), NN[sN].push(tN), eN < 0) NN[cN][eN] || (NN[cN][eN] = []), NN[cN][eN].push(tN);
          else
            for (let ON = eN; ON > 0; ON &= ON - 1) {
              const nN = ON & -ON;
              NN[cN][nN] || (NN[cN][nN] = []), NN[cN][nN].push(tN)
            }
        },
        setUnreliable(NN, nN) {
          const eN = NN[nN];
          if ("string" !== typeof NN[eN].type) throw new Error(`@unreliable cannot be applied to ref-type field "${nN}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          NN[eN].unreliable = !0, NN[oN] || Object.defineProperty(NN, oN, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), NN[oN].push(eN)
        },
        setPatchOnly(NN, nN) {
          const eN = NN[nN];
          if (NN[eN].fullStateOnly) throw new Error(`field "${nN}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          NN[eN].patchOnly = !0, Wn(NN, yN, eN), Wn(NN, CN, eN)
        },
        setDeprecated(NN, nN) {
          const eN = NN[nN];
          NN[eN].deprecated = !0, Wn(NN, CN, eN), Object.defineProperty(NN, eN, {
            value: NN[eN],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(NN, nN) {
          const eN = NN[nN];
          if (NN[eN].patchOnly) throw new Error(`field "${nN}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          NN[eN].fullStateOnly = !0, Wn(NN, MN, eN)
        },
        setStream(NN, nN) {
          const eN = NN[nN];
          NN[eN].stream = !0, NN[DN] || Object.defineProperty(NN, DN, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), NN[DN].push(eN)
        },
        setStreamPriority(NN, nN, eN) {
          const tN = NN[nN];
          NN[pN] || Object.defineProperty(NN, pN, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), NN[pN][tN] = eN
        },
        getStreamPriority: (NN, nN) => NN?.[pN]?.[nN],
        defineField(NN, nN, eN, tN, ON) {
          const VN = an(ON, `${NN.name}.${tN}`),
            {
              complexTypeKlass: uN,
              childType: KN
            } = xn(VN);
          zn.addField(nN, eN, tN, VN, Zt(tN, eN, KN, uN)), nN[iN][tN] && Object.defineProperty(NN.prototype, tN, nN[iN][tN]), ("string" === typeof VN || In(VN)) && (nN[ZN] || Object.defineProperty(nN, ZN, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), nN[ZN][eN] = "string" === typeof VN ? nn[VN] : Un(VN.quantized))
        },
        setFields(NN, nN) {
          const eN = NN.prototype.constructor;
          Qn.register(eN);
          const tN = Object.getPrototypeOf(eN),
            ON = tN && tN[Symbol.metadata],
            VN = zn.initialize(eN);
          eN[HN] || (eN[HN] = yt[HN]), eN[FN] || (eN[FN] = yt[FN]), eN[fN] || (eN[fN] = yt[fN]), eN.prototype.toJSON || (eN.prototype.toJSON = yt.prototype.toJSON);
          let uN = VN[bN] ?? (ON && ON[bN]) ?? -1;
          uN++, VN[ZN] || Object.defineProperty(VN, ZN, {
            value: ON?.[ZN] ? [...ON[ZN]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const KN in nN) {
            if (void 0 !== VN[KN]) throw new Error(`@colyseus/schema: Duplicate '${KN}' definition on '${eN.name||"(anonymous)"}'.`);
            zn.defineField(eN, VN, uN, KN, nN[KN]), uN++
          }
          return NN
        },
        isDeprecated: (NN, nN) => !0 === NN[nN].deprecated,
        initialize(NN) {
          const nN = Object.getPrototypeOf(NN),
            eN = nN[Symbol.metadata];
          let tN = NN[Symbol.metadata] ?? Object.create(null);
          if (nN !== yt && tN === eN && (tN = Object.create(null), eN)) {
            Object.setPrototypeOf(tN, eN), Object.defineProperty(tN, bN, {
              value: eN[bN],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== eN[sN] && (Object.defineProperty(tN, sN, {
              value: [...eN[sN]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(tN, cN, {
              value: {
                ...eN[cN]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const NN of mn) {
              const nN = eN[NN];
              void 0 !== nN && Object.defineProperty(tN, NN, {
                value: [...nN],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(tN, iN, {
              value: {
                ...eN[iN]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(NN, Symbol.metadata, {
            value: tN,
            writable: !1,
            configurable: !0
          }), tN
        },
        isValidInstance: NN => NN.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(NN.constructor[Symbol.metadata], bN),
        getFields(NN) {
          const nN = NN[Symbol.metadata],
            eN = {};
          for (let tN = 0; tN <= nN[bN]; tN++) eN[nN[tN].name] = nN[tN].type;
          return eN
        },
        hasViewTagAtIndex: (NN, nN) => NN?.[sN]?.includes(nN),
        hasUnreliableAtIndex: (NN, nN) => NN?.[oN]?.includes(nN),
        hasPatchOnlyAtIndex: (NN, nN) => NN?.[yN]?.includes(nN),
        hasFullStateOnlyAtIndex: (NN, nN) => NN?.[MN]?.includes(nN),
        hasStreamAtIndex: (NN, nN) => NN?.[DN]?.includes(nN)
      },
      qn = (NN, nN, eN) => NN(nN, eN);
    class An {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(NN) {
        this.ops = new Uint8Array(Math.max(NN + 1, 1))
      }
      record(NN, nN) {
        const eN = this.ops[NN];
        0 === eN ? this.ops[NN] = nN : (eN === ON.DELETE || eN === ON.ADD && nN === ON.DELETE_AND_ADD) && (this.ops[NN] = ON.DELETE_AND_ADD), NN < 32 ? this.dirtyLow |= 1 << NN : this.dirtyHigh |= 1 << NN - 32
      }
      recordDelete(NN, nN) {
        this.ops[NN] = nN, NN < 32 ? this.dirtyLow |= 1 << NN : this.dirtyHigh |= 1 << NN - 32
      }
      recordRaw(NN, nN) {
        this.record(NN, nN)
      }
      operationAt(NN) {
        const nN = this.ops[NN];
        return 0 === nN ? void 0 : nN
      }
      setOperationAt(NN, nN) {
        this.ops[NN] = nN
      }
      forEach(NN) {
        this.forEachWithCtx(NN, qn)
      }
      forEachWithCtx(NN, nN) {
        let eN = this.dirtyLow,
          tN = this.dirtyHigh;
        const ON = this.ops;
        for (; 0 !== eN;) {
          const tN = eN & -eN,
            VN = 31 - Math.clz32(tN);
          eN ^= tN, nN(NN, VN, ON[VN])
        }
        for (; 0 !== tN;) {
          const eN = tN & -tN,
            VN = 31 - Math.clz32(eN) + 32;
          tN ^= eN, nN(NN, VN, ON[VN])
        }
      }
      size() {
        return ne(this.dirtyLow) + ne(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Ne {
      Oj = new Map;
      pureOps = [];
      record(NN, nN) {
        const eN = this.Oj.get(NN);
        void 0 === eN ? this.Oj.set(NN, nN) : (eN === ON.DELETE || eN === ON.ADD && nN === ON.DELETE_AND_ADD) && this.Oj.set(NN, ON.DELETE_AND_ADD)
      }
      recordDelete(NN, nN) {
        this.Oj.set(NN, nN)
      }
      recordRaw(NN, nN) {
        this.Oj.set(NN, nN)
      }
      recordPure(NN) {
        this.pureOps.push([this.Oj.size, NN])
      }
      operationAt(NN) {
        return this.Oj.get(NN)
      }
      setOperationAt(NN, nN) {
        this.Oj.has(NN) && this.Oj.set(NN, nN)
      }
      forEach(NN) {
        this.forEachWithCtx(NN, qn)
      }
      forEachWithCtx(NN, nN) {
        const eN = this.pureOps;
        if (eN.length > 0) {
          let tN = 0,
            ON = 0;
          for (const [VN, uN] of this.Oj) {
            for (; tN < eN.length && eN[tN][0] <= ON;) {
              const ON = eN[tN++][1];
              nN(NN, -ON, ON)
            }
            nN(NN, VN, uN), ON++
          }
          for (; tN < eN.length;) {
            const ON = eN[tN++][1];
            nN(NN, -ON, ON)
          }
        } else
          for (const [tN, ON] of this.Oj) nN(NN, tN, ON)
      }
      size() {
        return this.Oj.size + this.pureOps.length
      }
      has() {
        return this.Oj.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Oj.clear(), this.pureOps.length = 0
      }
      shift(NN) {
        const nN = new Map;
        for (const [eN, tN] of this.Oj) nN.set(eN + NN, tN);
        this.Oj = nN
      }
    }

    function ne(NN) {
      return 16843009 * ((NN = (858993459 & (NN -= NN >>> 1 & 1431655765)) + (NN >>> 2 & 858993459)) + (NN >>> 4) & 252645135) >>> 24
    }

    function ee(NN) {
      if (void 0 === NN) return 0;
      let nN = 0;
      for (let eN = 0, tN = NN.length; eN < tN; eN++) {
        const tN = NN[eN];
        tN < 32 && (nN |= 1 << tN)
      }
      return nN
    }

    function te(NN) {
      const nN = NN.constructor;
      if (Object.prototype.hasOwnProperty.call(nN, wN)) return nN[wN];
      const eN = nN[Symbol.metadata],
        tN = zn.isValidInstance(NN),
        ON = (eN?.[sN]?.length ?? 0) > 0,
        VN = function(NN) {
          const nN = [],
            eN = [],
            tN = [],
            ON = [],
            VN = NN?.[bN];
          if (void 0 === VN) return {
            names: nN,
            types: eN,
            tags: tN,
            encoders: ON
          };
          const uN = NN[ZN];
          for (let KN = 0; KN <= VN; KN++) {
            const VN = NN[KN];
            void 0 !== VN ? (nN[KN] = VN.name, eN[KN] = VN.type, tN[KN] = VN.tag, ON[KN] = uN?.[KN]) : (nN[KN] = void 0, eN[KN] = void 0, tN[KN] = void 0, ON[KN] = void 0)
          }
          return {
            names: nN,
            types: eN,
            tags: tN,
            encoders: ON
          }
        }(eN),
        uN = tN && !ON ? void 0 : nN[rN],
        KN = {
          encoder: nN[FN],
          filter: uN,
          metadata: eN,
          isSchema: tN,
          filterBitmask: tN ? ee(eN?.[sN]) : 0,
          hasAnyFullStateOnly: (eN?.[MN]?.length ?? 0) > 0,
          hasAnyUnreliable: (eN?.[oN]?.length ?? 0) > 0,
          hasAnyStream: (eN?.[DN]?.length ?? 0) > 0,
          hasAnyView: ON,
          fullStateOnlyBitmask: ee(eN?.[MN]),
          unreliableBitmask: ee(eN?.[oN]),
          streamBitmask: ee(eN?.[DN]),
          names: VN.names,
          types: VN.types,
          tags: VN.tags,
          encoders: VN.encoders
        };
      return Object.defineProperty(nN, wN, {
        value: KN,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), KN
    }

    function Oe(NN, nN) {
      if (void 0 !== NN.parentRef && nN(NN.parentRef, NN._parentIndex)) return !0;
      for (let eN = NN.extraParents; void 0 !== eN; eN = eN.next)
        if (nN(eN.ref, eN.index)) return !0;
      return !1
    }
    const Ve = (NN, nN) => {
        NN.isFieldUnreliable(nN) ? NN.ensureUnreliableRecorder().record(nN, ON.ADD) : NN.record(nN, ON.ADD)
      },
      ue = (NN, nN) => NN(nN);

    function Ke(NN, nN, eN) {
      const tN = NN.refTarget;
      if (void 0 !== tN[TN]) {
        if (NN.isPatchOnly) return;
        if (Array.isArray(tN.items)) {
          const NN = tN.items;
          for (let tN = 0, ON = NN.length; tN < ON; tN++) void 0 !== NN[tN] && eN(nN, tN)
        } else if (void 0 !== tN.journal)
          for (const [NN, ON] of tN.journal.keyByIndex) tN.$items.has(ON) && eN(nN, NN);
        else if (void 0 !== tN.$items)
          for (const NN of tN.$items.keys()) eN(nN, NN)
      } else {
        const ON = NN.metadata;
        if (!ON) return;
        const VN = ON[bN] ?? -1,
          uN = ON[CN],
          KN = NN.encDescriptor.names;
        for (let NN = 0; NN <= VN; NN++) {
          const ON = KN[NN];
          if (void 0 === ON) continue;
          if (uN && uN.includes(NN)) continue;
          const VN = tN[ON];
          void 0 !== VN && null !== VN && eN(nN, NN)
        }
      }
    }

    function He(NN, nN, eN, tN) {
      ! function(NN, nN, eN) {
        if (!nN) return;
        const tN = nN[jN],
          ON = !tN._isSchema;
        let VN;
        ON ? (nN = tN.parent, eN = tN.parentIndex, VN = nN?.[jN].metadata) : VN = tN.metadata;
        const uN = (VN?.[yN]?.includes(eN) ? Ge : 0) | (VN?.[MN]?.includes(eN) ? se : 0),
          KN = tN.flags & ye | uN,
          HN = NN.flags;
        NN.flags = HN | KN;
        KN & ~HN & se && (NN.reset(), NN.unreliableRecorder?.reset());
        const FN = NN.root?.types;
        if (!FN?.hasFilters) return;
        const fN = VN?.[sN]?.includes(eN) ?? !1,
          rN = VN?.[DN]?.includes(eN) ?? !1,
          dN = tN.isFiltered || fN || rN;
        if (NN.isFiltered = dN, rN && !ON) {
          NN.isStreamCollection = !0;
          const nN = Gn(NN.ref);
          if (void 0 === nN.priority) {
            const NN = zn.getStreamPriority(VN, eN);
            void 0 !== NN && (nN.priority = NN)
          }
          NN.root?.registerStream(NN.ref)
        }
        if (dN) {
          const nN = fe(NN);
          NN.isVisibilitySharedWithParent = tN.isFiltered && nN && !rN && (!fN || ON && VN[eN].tag !== ht)
        }
      }(NN, nN, eN), NN.isFullStateOnly || (NN.has() && NN.root?.enqueueChangeTree(NN), NN.unreliableRecorder?.has() && NN.root?.enqueueUnreliable(NN), NN.has() || NN.unreliableRecorder?.has() || NN.root?.enqueueChangeTree(NN))
    }

    function Fe(NN) {
      const nN = NN.pendingFilterRefresh;
      for (let eN = 0; eN < nN.length; eN++) {
        const NN = nN[eN];
        0 !== (NN.flags & oe) && re(NN)
      }
      nN.length = 0
    }

    function fe(NN) {
      return NN._isSchema || "string" !== typeof NN.refTarget[TN]
    }

    function re(NN) {
      NN.flags &= ~oe;
      const nN = NN.root;
      if (void 0 === nN || void 0 === NN.parentRef) return;
      const eN = fe(NN);
      let tN = Te(NN, NN.parentRef, NN._parentIndex, eN);
      for (let VN = NN.extraParents; void 0 !== VN && tN !== je; VN = VN.next) tN |= Te(NN, VN.ref, VN.index, eN);
      if (0 === tN) return;
      NN.isVisibilitySharedWithParent = 0 !== (tN & Be);
      const ON = 0 === (tN & Le);
      ON !== NN.isFiltered && (NN.isFiltered = ON, ON || NN.isFullStateOnly || (NN.forEachLiveWithCtx(NN, Ve), NN.has() && nN.enqueueChangeTree(NN), NN.unreliableRecorder?.has() && nN.enqueueUnreliable(NN)), NN.forEachChildWithCtx(NN, he))
    }
    const de = 1,
      Le = 2,
      Be = 4,
      je = de | Le | Be;

    function Te(NN, nN, eN, tN) {
      const ON = nN[jN];
      if (ON.root !== NN.root || ! function(NN, nN, eN) {
          const tN = nN.refTarget;
          if (nN.isArray) {
            const nN = tN.items,
              ON = nN[eN];
            if (void 0 !== ON && ON[jN] === NN) return !0;
            for (let eN = 0, tN = nN.length; eN < tN; eN++) {
              const tN = nN[eN];
              if (void 0 !== tN && tN[jN] === NN) return !0
            }
            return !1
          }
          const ON = nN.getValue(eN);
          return void 0 !== ON && ON[jN] === NN
        }(NN, ON, eN)) return 0;
      ON.flags & oe && re(ON);
      let VN = de;
      if (ON._isSchema) {
        void 0 !== ON.encDescriptor.tags[eN] || ON.isFieldStream(eN) || (ON.isFiltered ? tN && (VN |= Be) : VN |= Le)
      } else if (ON.isFiltered) {
        if (tN && !ON.isStreamCollection) {
          const NN = ON.parent?.[jN];
          (NN?._isSchema ? NN.encDescriptor.tags[ON.parentIndex] : void 0) !== ht && (VN |= Be)
        }
      } else VN |= Le;
      return VN
    }
    const he = (NN, nN, eN) => {
      re(nN)
    };

    function Re(NN, nN, eN, tN) {
      if (NN.addParent(nN, tN), !eN) return;
      const ON = eN.add(NN);
      eN !== NN.root && (NN.root = eN, He(NN, nN, tN));
      const VN = nN?.[jN];
      if (void 0 !== VN && void 0 !== VN.subscribedViews && void 0 !== nN[TN] && function(NN, nN, eN, tN) {
          const ON = NN.subscribedViews;
          if (void 0 === ON) return;
          const VN = NN.isStreamCollection,
            uN = VN ? NN.ref : void 0,
            KN = VN ? void 0 : eN[jN];
          for (let HN = 0, FN = ON.length; HN < FN; HN++) {
            let NN = ON[HN];
            for (; 0 !== NN;) {
              const eN = NN & -NN;
              NN ^= eN;
              const FN = 32 * HN + (31 - Math.clz32(eN)),
                fN = tN.activeViews.get(FN),
                rN = fN?.deref();
              void 0 !== rN ? VN ? Mn(uN, FN, nN) : void 0 !== KN && rN.markVisible(KN) : ON[HN] &= ~eN
            }
          }
        }(VN, tN, NN.ref, eN), ON) {
        let nN = Je[ie];
        void 0 === nN && (nN = {
          parentRef: void 0,
          root: void 0
        }, Je[ie] = nN), nN.parentRef = NN.ref, nN.root = eN, ie++, Ye(NN, nN, we), ie--
      }
    }

    function Xe(NN, nN, eN) {
      NN(nN, eN)
    }

    function Ye(NN, nN, eN) {
      const tN = NN.refTarget;
      if (tN[TN]) {
        if ("string" !== typeof tN[TN]) {
          const NN = tN.items;
          if (void 0 !== NN)
            for (let tN = 0, ON = NN.length; tN < ON; tN++) {
              const ON = NN[tN];
              ON && eN(nN, ON[jN], tN)
            } else {
              const NN = tN.$items,
                ON = tN._collectionIndexes;
              for (const tN of NN.keys()) {
                const VN = NN.get(tN);
                VN && eN(nN, VN[jN], ON?.[tN] ?? tN)
              }
            }
        }
      } else {
        const ON = NN.metadata,
          VN = ON?.[GN];
        if (!VN) return;
        const uN = NN.encDescriptor.names;
        for (let NN = 0, KN = VN.length; NN < KN; NN++) {
          const ON = VN[NN],
            KN = tN[uN[ON]];
          KN && eN(nN, KN[jN], ON)
        }
      }
    }

    function ge(NN, nN, eN) {
      nN.root !== NN ? nN.setRoot(NN) : NN.add(nN)
    }
    const Je = [];
    let ie = 0;

    function we(NN, nN, eN) {
      if (nN.root === NN.root) return NN.root.add(nN), void NN.root.moveNextToParent(nN);
      nN.setParent(NN.parentRef, NN.root, eN)
    }

    function Ze(NN, nN, eN) {
      const tN = (3 & eN) << 3;
      return eN < 4 ? NN >>> tN & 255 : nN >>> tN & 255
    }
    const be = (NN, nN, eN) => NN(nN, eN);
    const Ge = 16,
      se = 32,
      ce = 128,
      oe = 256,
      ye = Ge | se;
    class Ce {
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
      set isFiltered(NN) {
        this.flags = NN ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(NN) {
        this.flags = NN ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(NN) {
        this.flags = NN ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(NN) {
        this.flags = NN ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Ge)
      }
      set isPatchOnly(NN) {
        this.flags = NN ? this.flags | Ge : this.flags & ~Ge
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & se)
      }
      set isFullStateOnly(NN) {
        this.flags = NN ? this.flags | se : this.flags & ~se
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(NN) {
        this.flags = NN ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & ce)
      }
      set needsRestage(NN) {
        this.flags = NN ? this.flags | ce : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new An(this.metadata?.[bN] ?? 0) : new Ne), this.unreliableRecorder
      }
      isFieldUnreliable(NN) {
        const nN = this.encDescriptor;
        return !!nN.hasAnyUnreliable && (NN < 32 ? 0 !== (nN.unreliableBitmask & 1 << NN) : zn.hasUnreliableAtIndex(this.metadata, NN))
      }
      isFieldFullStateOnly(NN) {
        if (this.isFullStateOnly) return !0;
        const nN = this.encDescriptor;
        return !!nN.hasAnyFullStateOnly && (NN < 32 ? 0 !== (nN.fullStateOnlyBitmask & 1 << NN) : zn.hasFullStateOnlyAtIndex(this.metadata, NN))
      }
      isFieldStream(NN) {
        const nN = this.encDescriptor;
        return !!nN.hasAnyStream && (NN < 32 ? 0 !== (nN.streamBitmask & 1 << NN) : zn.hasStreamAtIndex(this.metadata, NN))
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        this.ref = NN, this.refTarget = nN;
        const eN = te(NN);
        this.encDescriptor = eN, this.metadata = eN.metadata;
        const tN = eN.isSchema;
        if (this._isSchema = tN, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, tN) {
          const NN = this.metadata?.[bN] ?? 0;
          NN > 7 && (this.ops = new Uint8Array(NN + 1))
        } else this.collDirty = new Map
      }
      _opAt(NN) {
        const nN = this.ops;
        if (void 0 !== nN) return nN[NN];
        const eN = (3 & NN) << 3;
        return NN < 4 ? this.opsLow >>> eN & 255 : this.opsHigh >>> eN & 255
      }
      _opPut(NN, nN) {
        const eN = this.ops;
        if (void 0 !== eN) return void(eN[NN] = nN);
        const tN = (3 & NN) << 3,
          ON = ~(255 << tN);
        NN < 4 ? this.opsLow = this.opsLow & ON | nN << tN : this.opsHigh = this.opsHigh & ON | nN << tN
      }
      _markDirty(NN) {
        NN < 32 ? this.dirtyLow |= 1 << NN : this.dirtyHigh |= 1 << NN - 32
      }
      record(NN, nN) {
        if (this._isSchema) {
          const eN = this._opAt(NN);
          0 === eN ? this._opPut(NN, nN) : (eN === ON.DELETE || eN === ON.ADD && nN === ON.DELETE_AND_ADD) && this._opPut(NN, ON.DELETE_AND_ADD), this._markDirty(NN)
        } else {
          const eN = this.collDirty,
            tN = eN.get(NN);
          let VN;
          VN = void 0 === tN ? nN : tN === ON.DELETE || tN === ON.ADD && nN === ON.DELETE_AND_ADD ? ON.DELETE_AND_ADD : tN, eN.set(NN, VN)
        }
      }
      recordDelete(NN, nN) {
        this._isSchema ? (this._opPut(NN, nN), this._markDirty(NN)) : this.collDirty.set(NN, nN)
      }
      recordRaw(NN, nN) {
        this._isSchema ? (this._opPut(NN, nN), this._markDirty(NN)) : this.collDirty.set(NN, nN)
      }
      recordPure(NN) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, NN])
      }
      operationAt(NN) {
        if (this._isSchema) {
          const nN = this._opAt(NN);
          return 0 === nN ? void 0 : nN
        }
        return this.collDirty.get(NN)
      }
      setOperationAt(NN, nN) {
        if (this._isSchema) this._opPut(NN, nN);
        else {
          const eN = this.collDirty;
          eN.has(NN) && eN.set(NN, nN)
        }
      }
      forEach(NN) {
        this.forEachWithCtx(NN, be)
      }
      forEachWithCtx(NN, nN) {
        if (this._isSchema) {
          let eN = this.dirtyLow,
            tN = this.dirtyHigh;
          const ON = this.ops;
          if (void 0 !== ON) {
            for (; 0 !== eN;) {
              const tN = eN & -eN,
                VN = 31 - Math.clz32(tN);
              eN ^= tN, nN(NN, VN, ON[VN])
            }
            for (; 0 !== tN;) {
              const eN = tN & -tN,
                VN = 31 - Math.clz32(eN) + 32;
              tN ^= eN, nN(NN, VN, ON[VN])
            }
          } else {
            const tN = this.opsLow,
              ON = this.opsHigh;
            for (; 0 !== eN;) {
              const VN = eN & -eN,
                uN = 31 - Math.clz32(VN);
              eN ^= VN, nN(NN, uN, Ze(tN, ON, uN))
            }
          }
          return
        }
        const eN = this.collDirty,
          tN = this.collPureOps;
        if (void 0 !== tN && tN.length > 0) {
          let ON = 0,
            VN = 0;
          for (const [uN, KN] of eN) {
            for (; ON < tN.length && tN[ON][0] <= VN;) {
              const eN = tN[ON++][1];
              nN(NN, -eN, eN)
            }
            nN(NN, uN, KN), VN++
          }
          for (; ON < tN.length;) {
            const eN = tN[ON++][1];
            nN(NN, -eN, eN)
          }
        } else
          for (const [ON, VN] of eN) nN(NN, ON, VN)
      }
      size() {
        return this._isSchema ? ne(this.dirtyLow) + ne(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(NN, nN) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const eN = this.collDirty,
          tN = new Map,
          VN = !this.paused && !this.isFullStateOnly;
        if (NN > 0)
          for (const [ON, uN] of eN) ON < NN && tN.set(ON, uN);
        if (VN)
          for (let uN = 0; uN < nN; uN++) tN.set(NN + uN, ON.ADD);
        for (const [ON, uN] of eN) ON >= NN && tN.set(ON + nN, uN);
        this.collDirty = tN, VN && this.root?.enqueueChangeTree(this)
      }
      removeAt(NN, nN) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const eN = this.collDirty,
          tN = NN + nN;
        let ON = !1;
        for (const uN of eN.keys())
          if (uN >= tN) {
            ON = !0;
            break
          } if (!ON) {
          for (let nN = NN; nN < tN; nN++) eN.delete(nN);
          return
        }
        const VN = new Map;
        for (const [uN, KN] of eN) uN < NN ? VN.set(uN, KN) : uN >= tN && VN.set(uN - nN, KN);
        this.collDirty = VN
      }
      unshift(NN) {
        this.insertAt(0, NN)
      }
      setRoot(NN) {
        ! function(NN, nN) {
          NN.root = nN;
          const eN = nN.add(NN);
          He(NN, NN.parent, NN.parentIndex), eN && Ye(NN, nN, ge)
        }(this, NN)
      }
      setParent(NN, nN, eN) {
        Re(this, NN, nN, eN)
      }
      forEachChild(NN) {
        Ye(this, NN, Xe)
      }
      forEachChildWithCtx(NN, nN) {
        Ye(this, NN, nN)
      }
      forEachLive(NN) {
        Ke(this, NN, ue)
      }
      forEachLiveWithCtx(NN, nN) {
        Ke(this, NN, nN)
      }
      operation(NN) {
        this.paused || this.isFullStateOnly || (this.recordPure(NN), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(NN, nN, eN) {
        if (!this.paused && !this.isFieldFullStateOnly(NN)) {
          if (this.isFieldUnreliable(NN) && !this.isNew) {
            const tN = this.ensureUnreliableRecorder();
            return eN ? tN.recordRaw(NN, nN) : tN.record(NN, nN), void this.root?.enqueueUnreliable(this)
          }
          eN ? this.recordRaw(NN, nN) : this.record(NN, nN), this.root?.enqueueChangeTree(this)
        }
      }
      change(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON.ADD;
        this._routeAndRecord(NN, nN, !1)
      }
      indexedOperation(NN, nN) {
        this._routeAndRecord(NN, nN, !0)
      }
      getChange(NN) {
        return this.operationAt(NN)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(NN) {
        const nN = this.paused;
        this.paused = !0;
        try {
          return NN()
        } finally {
          this.paused = nN
        }
      }
      markDirty(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON.ADD;
        const eN = this.paused;
        this.paused = !1;
        try {
          this.change(NN, nN)
        } finally {
          this.paused = eN
        }
      }
      getValue(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[dN](NN, nN)
      }
      delete(NN, nN) {
        if (void 0 === NN) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${NN}'`)
          } catch (FO) {
            console.warn(FO)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(NN)) return this.getValue(NN);
        const eN = this.isFieldUnreliable(NN) && !this.isNew;
        eN ? this.ensureUnreliableRecorder().recordDelete(NN, nN ?? ON.DELETE) : this.recordDelete(NN, nN ?? ON.DELETE);
        const tN = this.getValue(NN);
        return tN && tN[jN] && this.root?.remove(tN[jN]), eN ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), tN
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[RN]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[RN]?.()
      }
      discard() {
        this._isSchema || this.refTarget[RN]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const NN = NN => {
          if (NN < 0) return;
          const nN = this.getValue(NN);
          nN && nN[jN] && nN[jN].discardAll()
        };
        this.forEach(NN), this.unreliableRecorder?.forEach(NN), this.discard()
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
      addParent(NN, nN) {
        ! function(NN, nN, eN) {
          if (NN.parentRef) {
            if (NN.parentRef[jN] === nN[jN]) return void(NN._parentIndex = eN);
            if (Oe(NN, ((NN, eN) => NN[jN] === nN[jN]))) return void(NN._parentIndex = eN)
          }
          void 0 === NN.parentRef ? (NN.parentRef = nN, NN._parentIndex = eN) : (NN.extraParents = {
            ref: NN.parentRef,
            index: NN._parentIndex,
            next: NN.extraParents
          }, NN.parentRef = nN, NN._parentIndex = eN)
        }(this, NN, nN)
      }
      setParentIndex(NN, nN) {
        ! function(NN, nN, eN) {
          if (void 0 !== NN.extraParents)
            if (NN.parentRef[jN] !== nN[jN]) {
              for (let tN = NN.extraParents; void 0 !== tN; tN = tN.next)
                if (tN.ref[jN] === nN[jN]) return void(tN.index = eN)
            } else NN._parentIndex = eN;
          else NN._parentIndex = eN
        }(this, NN, nN)
      }
      removeParent() {
        return function(NN, nN) {
          if (NN.parentRef && NN.parentRef[jN] === nN[jN]) return NN.extraParents ? (NN.parentRef = NN.extraParents.ref, NN._parentIndex = NN.extraParents.index, NN.extraParents = NN.extraParents.next) : (NN.parentRef = void 0, NN._parentIndex = void 0), !0;
          let eN = NN.extraParents,
            tN = null;
          for (; eN;) {
            if (eN.ref[jN] === nN[jN]) return tN ? tN.next = eN.next : NN.extraParents = eN.next, !0;
            tN = eN, eN = eN.next
          }
          return void 0 === NN.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(NN) {
        return function(NN, nN) {
          if (void 0 !== NN.parentRef && nN(NN.parentRef, NN._parentIndex)) return {
            ref: NN.parentRef,
            index: NN._parentIndex
          };
          for (let eN = NN.extraParents; void 0 !== eN; eN = eN.next)
            if (nN(eN.ref, eN.index)) return {
              ref: eN.ref,
              index: eN.index
            }
        }(this, NN)
      }
      hasParent(NN) {
        return Oe(this, NN)
      }
      indexInParent(NN) {
        return function(NN, nN) {
          if (NN.parentRef && NN.parentRef[jN] === nN[jN]) return NN._parentIndex;
          for (let eN = NN.extraParents; void 0 !== eN; eN = eN.next)
            if (eN.ref[jN] === nN[jN]) return eN.index
        }(this, NN)
      }
      getAllParents() {
        return function(NN) {
          const nN = [];
          NN.parentRef && nN.push({
            ref: NN.parentRef,
            index: NN._parentIndex
          });
          let eN = NN.extraParents;
          for (; eN;) nN.push({
            ref: eN.ref,
            index: eN.index
          }), eN = eN.next;
          return nN
        }(this)
      }
    }
    class Me {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(NN) {
        this.ref = NN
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
      untracked(NN) {
        return NN()
      }
      markDirty() {}
      forEachChild(NN) {
        const nN = this.ref;
        if (nN[TN]) {
          if ("string" !== typeof nN[TN])
            for (const [eN, tN] of nN.entries()) tN && NN(tN[jN], nN._collectionIndexes?.[eN] ?? eN);
          return
        }
        const eN = nN.constructor,
          tN = eN?.[Symbol.metadata];
        if (!tN) return;
        const ON = tN[GN] ?? [];
        for (let VN = 0; VN < ON.length; VN++) {
          const eN = ON[VN],
            uN = nN[tN[eN].name];
          uN && NN(uN[jN], eN)
        }
      }
      forEachChildWithCtx(NN, nN) {
        this.forEachChild(((eN, tN) => nN(NN, eN, tN)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function De(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
      var eN;
      Object.defineProperty(NN, jN, {
        value: (eN = nN, new Me(eN)),
        enumerable: !1,
        writable: !0
      })
    }

    function pe(NN, nN, eN, tN, VN, uN, HN) {
      void 0 !== HN ? HN(nN, tN, uN) : "string" === typeof eN ? nn[eN]?.(nN, tN, uN) : null != eN[Symbol.metadata] ? (nn.number(nN, tN[KN], uN), (VN & ON.ADD) === ON.ADD && NN.tryEncodeTypeId(nN, eN, tN.constructor, uN)) : nn.number(nN, tN[KN], uN)
    }
    const ve = function(NN, nN, eN, tN, VN, uN, KN, HN) {
        if (nN[uN.offset++] = 255 & (tN | VN), VN === ON.DELETE) return;
        const FN = eN.encDescriptor,
          fN = eN.ref,
          rN = fN[gN][tN] ?? fN[FN.names[tN]];
        pe(NN, nN, FN.types[tN], rN, VN, uN, FN.encoders[tN])
      },
      Ie = function(NN, nN, eN, tN, VN, uN) {
        if (nN[uN.offset++] = 255 & VN, nn.number(nN, tN, uN), VN === ON.DELETE) return;
        const KN = eN.ref;
        if ((VN & ON.ADD) === ON.ADD) {
          const NN = KN.$indexes.get(tN);
          nn.string(nN, NN, uN)
        }
        pe(NN, nN, KN[TN], KN[dN](tN), VN, uN)
      },
      Se = function(NN, nN, eN, tN, VN, uN) {
        if (nN[uN.offset++] = 255 & VN, nn.number(nN, tN, uN), VN === ON.DELETE) return;
        const KN = eN.ref;
        pe(NN, nN, KN[TN], KN[dN](tN), VN, uN)
      },
      ke = function(NN, nN, eN, tN, VN, uN) {
        const KN = eN.ref;
        (VN & ON.ADD) === ON.ADD && "function" === typeof KN.set ? Ie(NN, nN, eN, tN, VN, uN) : Se(NN, nN, eN, tN, VN, uN)
      },
      Ue = function(NN, nN, eN, tN, VN, uN, HN, FN) {
        const fN = eN.refTarget,
          rN = fN[TN],
          LN = "string" !== typeof rN;
        let BN;
        if (FN && eN.isFiltered && LN) {
          const NN = fN.tmpItems[tN];
          if (!NN) return;
          if (BN = NN[KN], VN === ON.DELETE) VN = ON.DELETE_BY_REFID;
          else if ((VN & ON.ADD) === ON.ADD) VN = ON.ADD_BY_REFID;
          else if ((VN & ON.MOVE) === ON.MOVE) return
        } else if (VN === ON.DELETE && LN) {
          const NN = fN.tmpItems[tN];
          if (!NN) return;
          BN = NN[KN], VN = ON.DELETE_BY_REFID
        } else BN = tN;
        if (nN[uN.offset++] = 255 & VN, nn.number(nN, BN, uN), VN === ON.DELETE || VN === ON.DELETE_BY_REFID) return;
        pe(NN, nN, rN, fN[dN](tN, HN), VN, uN)
      };

    function Qe(NN, nN, eN, tN, VN, uN, HN) {
      const FN = NN.resyncVisited;
      let fN = FN.get(NN.currentRefId);
      if (void 0 === fN && FN.set(NN.currentRefId, fN = new Set), fN.add(tN), void 0 !== VN && eN === ON.ADD && VN !== uN) {
        const eN = VN[KN];
        void 0 !== eN && (NN.root.removeRef(eN), HN?.push({
          ref: nN,
          refId: NN.currentRefId,
          op: ON.DELETE,
          dynamicIndex: tN,
          value: void 0,
          previousValue: VN
        }))
      }
    }

    function le(NN, nN, eN, tN) {
      const ON = nN[KN];
      if (void 0 === ON || eN.has(ON)) return;
      eN.add(ON);
      const VN = nN.constructor[Symbol.metadata],
        uN = VN?.[GN];
      if (void 0 === uN) return;
      const HN = VN[yN];
      for (let KN = 0; KN < uN.length; KN++) {
        const ON = uN[KN];
        if (void 0 !== HN && HN.includes(ON)) continue;
        const FN = VN[ON],
          fN = nN[FN.name];
        fN && (yt.is(FN.type) ? le(NN, fN, eN, tN) : xe(NN, fN, eN, tN))
      }
    }

    function xe(NN, nN, eN, tN) {
      const VN = nN[hN] ?? nN,
        uN = VN[KN];
      if (void 0 === uN || eN.has(uN)) return;
      eN.add(uN);
      const HN = NN.resyncVisited.get(uN);
      if (void 0 === HN) return;
      const FN = NN.root;
      VN[BN](HN, ((NN, eN) => {
        tN?.push({
          ref: nN,
          refId: uN,
          op: ON.DELETE,
          dynamicIndex: eN,
          value: void 0,
          previousValue: NN
        });
        const VN = NN?.[KN];
        void 0 !== VN && FN.removeRef(VN)
      }), (nN => {
        yt.isSchema(nN) && le(NN, nN, eN, tN)
      }))
    }
    const ae = 1,
      Pe = 2,
      Ee = 3,
      me = 4,
      We = 5;

    function ze(NN, nN, eN, tN, VN, uN, HN, FN, fN) {
      const rN = NN.root;
      let dN;
      if ((nN & ON.DELETE) === ON.DELETE) {
        const NN = VN?.[KN];
        void 0 !== NN && rN.removeRef(NN), nN !== ON.DELETE_AND_ADD && eN[LN](tN), dN = void 0
      }
      if (nN === ON.DELETE);
      else if ("string" === typeof uN) dN = Xn[uN](HN, FN);
      else if (In(uN)) dN = function(NN, nN, eN) {
        return kn(NN, (0, Xn[NN.wire])(nN, eN))
      }(uN.quantized, HN, FN);
      else if (yt.is(uN)) {
        const eN = Xn.number(HN, FN);
        if (dN = rN.refs.get(eN), (nN & ON.ADD) === ON.ADD) {
          const tN = NN.getInstanceType(HN, FN, uN);
          dN || (dN = NN.createInstanceOfType(tN)), rN.addRef(eN, dN, dN !== VN || nN === ON.DELETE_AND_ADD && dN === VN)
        }
      } else {
        const eN = (BN = Object.keys(uN)[0], Yn[BN]),
          tN = Xn.number(HN, FN);
        null !== NN.resyncVisited && function(NN, nN) {
          const eN = NN.resyncVisited;
          eN.has(nN) || eN.set(nN, new Set)
        }(NN, tN);
        const LN = rN.refs.has(tN) ? VN || rN.refs.get(tN) : eN.constructor.initializeForDecoder();
        if (dN = LN.clone(!0), dN[TN] = Object.values(uN)[0], VN) {
          let NN = VN[KN];
          if (void 0 !== NN && tN !== NN) {
            (nN & ON.DELETE) !== ON.DELETE && rN.removeRef(NN);
            const eN = VN.entries();
            let tN;
            for (;
              (tN = eN.next()) && !tN.done;) {
              const [nN, eN] = tN.value;
              "object" === typeof eN && (NN = eN[KN]), fN?.push({
                ref: VN,
                refId: NN,
                op: ON.DELETE,
                field: nN,
                value: void 0,
                previousValue: eN
              })
            }
          }
        }
        rN.addRef(tN, dN, LN !== VN || nN === ON.DELETE_AND_ADD && LN === VN)
      }
      var BN;
      return dN
    }
    const qe = function(NN, nN, eN, tN, ON) {
        const VN = nN[eN.offset++],
          uN = tN.constructor[Symbol.metadata],
          KN = VN >> 6 << 6,
          HN = VN % (KN || 255),
          FN = uN[HN];
        if (void 0 === FN) return console.warn("@colyseus/schema: field not defined at", {
          index: HN,
          ref: tN.constructor.name,
          metadata: uN
        }), -1;
        const fN = !0 === FN.deprecated,
          rN = fN ? void 0 : tN[dN](HN),
          LN = ze(NN, KN, tN, HN, rN, FN.type, nN, eN, ON);
        fN || (null !== LN && void 0 !== LN && (tN[FN.name] = LN), rN !== LN && ON?.push({
          ref: tN,
          refId: NN.currentRefId,
          op: KN,
          field: FN.name,
          value: LN,
          previousValue: rN
        }))
      },
      Ae = function(NN, nN, eN, tN, VN) {
        const uN = tN[hN] ?? tN,
          KN = nN[eN.offset++];
        if (KN === ON.CLEAR) return NN.removeChildRefs(uN, VN), void uN.clear();
        const HN = Xn.number(nN, eN),
          FN = uN[TN],
          fN = uN.constructor.COLLECTION_KIND;
        let rN;
        (KN & ON.ADD) === ON.ADD ? fN === ae ? (rN = Xn.string(nN, eN), uN.setIndex(HN, rN)) : rN = HN : rN = uN.getIndex(HN);
        const LN = uN[dN](HN),
          BN = ze(NN, KN, tN, HN, LN, FN, nN, eN, VN);
        if (null !== NN.resyncVisited && Qe(NN, tN, KN, rN, LN, BN, VN), null !== BN && void 0 !== BN) switch (fN) {
          case ae:
            uN.$items.set(rN, BN);
            break;
          case Pe:
            uN.$setAt(HN, BN, null !== NN.resyncVisited && KN === ON.ADD ? ON.REPLACE : KN);
            break;
          case Ee:
          case me:
          case We:
            uN.$items.has(HN) || (uN.$items.set(HN, BN), "number" === typeof uN.$refId && HN >= uN.$refId && (uN.$refId = HN + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${uN.constructor?.name} \u2014 item at index ${HN} was not stored.`)
        }
        LN !== BN && VN?.push({
          ref: tN,
          refId: NN.currentRefId,
          op: KN,
          dynamicIndex: rN,
          value: BN,
          previousValue: LN
        })
      },
      Nt = function(NN, nN, eN, tN, VN) {
        const uN = tN[hN] ?? tN;
        let KN, HN = nN[eN.offset++];
        if (HN === ON.CLEAR) return NN.removeChildRefs(uN, VN), void uN.clear();
        if (HN === ON.REVERSE) return void uN.items.reverse();
        if (HN === ON.DELETE_BY_REFID) {
          const HN = Xn.number(nN, eN),
            FN = NN.root.refs.get(HN);
          if (void 0 === FN) return;
          if (NN.root.removeRef(HN), KN = uN.findIndex((NN => NN === FN)), -1 === KN) return;
          return uN[LN](KN), void VN?.push({
            ref: tN,
            refId: NN.currentRefId,
            op: ON.DELETE,
            dynamicIndex: KN,
            value: void 0,
            previousValue: FN
          })
        }
        if (HN === ON.ADD_BY_REFID) {
          const tN = Xn.number(nN, eN),
            ON = NN.root.refs.get(tN);
          ON && (KN = uN.findIndex((NN => NN === ON))), -1 !== KN && void 0 !== KN || (KN = uN.length)
        } else KN = Xn.number(nN, eN);
        const FN = uN[TN];
        let fN = KN;
        const rN = uN.items[KN],
          dN = ze(NN, HN, tN, KN, rN, FN, nN, eN, VN);
        null !== NN.resyncVisited && Qe(NN, tN, HN, KN, rN, dN, VN), null !== dN && void 0 !== dN && dN !== rN && uN.$setAt(KN, dN, null !== NN.resyncVisited && HN === ON.ADD ? ON.REPLACE : HN), rN !== dN && VN?.push({
          ref: tN,
          refId: NN.currentRefId,
          op: HN,
          dynamicIndex: fN,
          value: dN,
          previousValue: rN
        })
      };
    class nt extends Error {}

    function et(NN, nN, eN, tN) {
      if (!(NN instanceof nN)) throw new nt(`a '${nN.name}' was expected, but '${NN&&NN.constructor.name}' was provided in ${eN.constructor.name}#${tN}`)
    }
    const tt = (NN, nN) => {
        const eN = NN.toString(),
          tN = nN.toString();
        return eN < tN ? -1 : eN > tN ? 1 : 0
      },
      Ot = {
        get: (NN, nN) => "symbol" === typeof nN || isNaN(nN) ? Reflect.get(NN, nN) : NN.items[nN],
        set: (NN, nN, eN) => {
          if ("symbol" !== typeof nN && !isNaN(nN)) {
            if (void 0 === eN || null === eN) NN.$deleteAt(nN);
            else {
              let tN;
              if (eN[jN]) {
                et(eN, NN[TN], NN, nN);
                const VN = NN.items[nN];
                NN.isMovingItems ? (tN = NN.$wireIndex(Number(nN)), void 0 !== VN ? eN[jN].isNew ? NN[jN].indexedOperation(tN, ON.MOVE_AND_ADD) : (NN[jN].getChange(tN) & ON.DELETE) === ON.DELETE ? NN[jN].indexedOperation(tN, ON.DELETE_AND_MOVE) : NN[jN].indexedOperation(tN, ON.MOVE) : eN[jN].isNew && NN[jN].indexedOperation(tN, ON.ADD), eN[jN].setParent(NN, NN[jN].root, tN)) : tN = NN.$changeAt(Number(nN), eN), void 0 !== VN && VN[jN].root?.remove(VN[jN])
              } else tN = NN.$changeAt(Number(nN), eN);
              NN.items[nN] = eN, void 0 !== tN && (NN.tmpItems[tN] = eN)
            }
            return !0
          }
          return Reflect.set(NN, nN, eN)
        },
        deleteProperty: (NN, nN) => ("number" === typeof nN ? NN.$deleteAt(nN) : delete NN[nN], !0),
        has: (NN, nN) => "symbol" === typeof nN || isNaN(Number(nN)) ? Reflect.has(NN, nN) : Reflect.has(NN.items, nN)
      };
    class Vt {
      [jN];
      [KN];
      [hN];
      [TN];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[FN] = Ue;
      static[fN] = Nt;
      static COLLECTION_KIND = Pe;
      static[rN](NN, nN, eN) {
        if (!eN) return !0;
        const tN = NN[hN] ?? NN;
        return "string" === typeof tN[TN] || eN.isChangeTreeVisible(tN.tmpItems[nN]?.[jN])
      }
      static is(NN) {
        return Array.isArray(NN) || void 0 !== NN.array
      }
      static from(NN) {
        return new Vt(...Array.from(NN))
      }
      constructor() {
        this[TN] = void 0, this[hN] = this;
        const NN = new Proxy(this, Ot);
        return Object.defineProperty(this, jN, {
          value: new Ce(NN, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), NN
      }
      static initializeForDecoder() {
        const NN = Object.create(Vt.prototype);
        NN.items = [], NN.isMovingItems = !1, NN._needsCompaction = !1, NN[TN] = void 0, NN[hN] = NN;
        const nN = new Proxy(NN, Ot);
        return De(NN, nN), nN
      }
      set length(NN) {
        0 === NN ? this.clear() : NN < this.items.length ? this.splice(NN, this.length - NN) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[jN].pause()
      }
      resumeTracking() {
        this[jN].resume()
      }
      untracked(NN) {
        return this[jN].untracked(NN)
      }
      get isTrackingPaused() {
        return this[jN].paused
      }
      push() {
        const NN = this[hN],
          nN = NN.items,
          eN = NN.tmpItems,
          tN = NN[jN],
          VN = NN[TN];
        let uN = eN.length;
        for (let KN = 0, HN = arguments.length; KN < HN; KN++, uN++) {
          const HN = KN < 0 || arguments.length <= KN ? void 0 : arguments[KN];
          if (void 0 === HN || null === HN) return;
          "object" === typeof HN && VN && et(HN, VN, NN, KN), tN.indexedOperation(uN, ON.ADD), nN.push(HN), eN.push(HN), HN[jN]?.setParent(this, tN.root, uN)
        }
        return uN
      }
      pop() {
        const NN = this[hN],
          nN = NN.tmpItems,
          eN = NN.deletedIndexes;
        let tN = -1;
        for (let VN = nN.length - 1; VN >= 0; VN--)
          if (!0 !== eN[VN]) {
            tN = VN;
            break
          } if (tN < 0) return;
        const ON = NN.$isUnsentAdd(tN);
        return NN[jN].delete(tN), ON ? NN.$cancelAdd(tN) : eN[tN] = !0, NN.items.pop()
      }
      at(NN) {
        return NN < 0 && (NN += this.length), this.items[NN]
      }
      $wireIndex(NN) {
        const nN = this.deletedIndexes;
        if (0 === nN.length) return NN;
        const eN = this.tmpItems;
        let tN = 0;
        for (let ON = 0; ON < eN.length; ON++)
          if (!0 !== nN[ON]) {
            if (tN === NN) return ON;
            tN++
          } return eN.length + (NN - tN)
      }
      $isUnsentAdd(NN) {
        const nN = this[jN];
        return 0 === (576 & nN.flags) && !nN.paused && "string" !== typeof this[TN] && nN.operationAt(NN) === ON.ADD
      }
      $cancelAdd(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this[jN],
          tN = this.tmpItems[NN];
        this.tmpItems.splice(NN, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(NN, 1), eN.removeAt(NN, 1);
        const ON = tN?.[jN];
        void 0 !== ON && void 0 === ON.root && ON.removeParent(this), nN && this.$reindexChildren(NN)
      }
      $reindexChildren(NN, nN) {
        if (!this[jN].hasFilteredFields) return;
        if ("string" === typeof this[TN]) return;
        const eN = this.tmpItems,
          tN = eN.length;
        if (void 0 !== nN)
          for (; NN < tN && eN[NN] === nN[NN];) NN++;
        for (let ON = NN; ON < tN; ON++) eN[ON]?.[jN]?.setParentIndex(this, ON)
      }
      $changeAt(NN, nN) {
        if (void 0 === nN || null === nN) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[NN] === nN) return;
        const eN = void 0 !== this.items[NN] ? "object" === typeof nN ? ON.DELETE_AND_ADD : ON.REPLACE : ON.ADD,
          tN = this.$wireIndex(NN),
          VN = this[jN];
        return VN.change(tN, eN), nN[jN]?.setParent(this, VN.root, tN), tN
      }
      $deleteAt(NN, nN) {
        this[jN].delete(this.$wireIndex(NN), nN)
      }
      $setAt(NN, nN, eN) {
        eN === ON.ADD && void 0 !== this.items[NN] ? this.items.splice(NN, 0, nN) : eN === ON.DELETE_AND_MOVE ? (this.items.splice(NN, 1), this.items[NN] = nN) : (NN > this.items.length && (this._needsCompaction = !0), this.items[NN] = nN)
      }
      clear() {
        const NN = this[hN];
        if (0 === NN.items.length) return;
        const nN = NN[jN];
        nN.forEachChild(((NN, eN) => {
          nN.root?.remove(NN)
        })), nN.discard(), nN.operation(ON.CLEAR), NN.items.length = 0, NN.tmpItems.length = 0
      } [XN]() {
        const NN = this[hN] ?? this,
          nN = NN[jN];
        if (nN.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const eN = NN.items;
        for (let tN = 0; tN < eN.length; tN++) eN[tN]?.[XN]?.();
        NN.items.length = 0, NN.tmpItems.length = 0, NN.deletedIndexes.length = 0, nN.recycle(), NN[KN] = void 0
      }
      concat() {
        return new Vt(...this.items.concat(...arguments))
      }
      join(NN) {
        return this.items.join(NN)
      }
      reverse() {
        const NN = this[hN],
          nN = NN[jN];
        if (nN.has() || NN.deletedIndexes.length > 0) {
          const nN = NN.items.slice().reverse();
          return this.clear(), this.push(...nN), this
        }
        return nN.operation(ON.REVERSE), NN.items.reverse(), NN.tmpItems.reverse(), NN.$reindexChildren(0), this
      }
      shift() {
        const NN = this[hN],
          nN = NN.items;
        if (0 === nN.length) return;
        const eN = NN[jN],
          tN = NN.deletedIndexes;
        let VN = 0;
        for (; !0 === tN[VN];) VN++;
        const uN = NN.$isUnsentAdd(VN);
        return eN.delete(VN, ON.DELETE), uN ? NN.$cancelAdd(VN) : tN[VN] = !0, nN.shift()
      }
      slice(NN, nN) {
        const eN = new Vt;
        return eN.push(...this.items.slice(NN, nN)), eN
      }
      sort() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tt;
        const nN = this[hN];
        nN.isMovingItems = !0;
        const eN = nN[jN];
        return nN.items.sort(NN).forEach(((NN, nN) => eN.change(nN, ON.REPLACE))), nN.tmpItems.sort(NN), nN.$reindexChildren(0), nN.isMovingItems = !1, this
      }
      splice(NN, nN) {
        const eN = this[hN],
          tN = eN[jN],
          VN = eN.items,
          uN = eN.tmpItems,
          KN = eN.deletedIndexes,
          HN = VN.length,
          FN = uN.length;
        for (var fN = arguments.length, rN = new Array(fN > 2 ? fN - 2 : 0), dN = 2; dN < fN; dN++) rN[dN - 2] = arguments[dN];
        const LN = rN.length,
          BN = [];
        for (let ON = 0; ON < FN; ON++) !0 !== KN[ON] && BN.push(ON);
        let TN;
        if (HN > NN) {
          void 0 === nN && (nN = HN - NN);
          for (let VN = NN; VN < NN + nN; VN++) {
            const NN = BN[VN],
              nN = eN.$isUnsentAdd(NN);
            tN.delete(NN, ON.DELETE), nN ? (TN ??= []).push(NN) : KN[NN] = !0
          }
        } else nN = 0;
        if (LN > 0) {
          const VN = BN[NN] ?? HN,
            FN = Math.min(LN, nN);
          for (let NN = 0; NN < FN; NN++) {
            const nN = VN + NN;
            let eN;
            const HN = void 0 !== TN ? TN.indexOf(nN) : -1; - 1 !== HN ? (TN.splice(HN, 1), eN = ON.ADD) : eN = KN[nN] ? ON.DELETE_AND_ADD : ON.ADD, tN.indexedOperation(nN, eN), uN[nN] = rN[NN], KN[nN] = !1, rN[NN][jN]?.setParent(this, tN.root, nN)
          }
          const fN = LN - FN;
          if (fN > 0) {
            const NN = VN + FN;
            tN.insertAt(NN, fN);
            for (let nN = 0; nN < fN; nN++) rN[FN + nN][jN]?.setParent(this, tN.root, NN + nN);
            KN.length > 0 && KN.splice(NN, 0, ...new Array(fN).fill(!1)), uN.splice(NN, 0, ...rN.slice(FN)), eN.$reindexChildren(NN + fN)
          }
        }
        if (void 0 !== TN && TN.length > 0) {
          for (let NN = TN.length - 1; NN >= 0; NN--) eN.$cancelAdd(TN[NN], !1);
          eN.$reindexChildren(TN[0])
        }
        return tN.root?.enqueueChangeTree(tN), VN.splice(NN, nN, ...rN)
      }
      unshift() {
        const NN = this[hN],
          nN = NN[jN];
        nN.unshift(arguments.length);
        for (let tN = 0; tN < arguments.length; tN++)(tN < 0 || arguments.length <= tN ? void 0 : arguments[tN])?.[jN]?.setParent(this, nN.root, tN);
        const eN = NN.deletedIndexes;
        return eN.length > 0 && eN.unshift(...new Array(arguments.length).fill(!1)), NN.tmpItems.unshift(...arguments), NN.$reindexChildren(arguments.length), NN.items.unshift(...arguments)
      }
      indexOf(NN, nN) {
        return this.items.indexOf(NN, nN)
      }
      lastIndexOf(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(NN, nN)
      }
      every(NN, nN) {
        return this.items.every(NN, nN)
      }
      some(NN, nN) {
        return this.items.some(NN, nN)
      }
      forEach(NN, nN) {
        return this.items.forEach(NN, nN)
      }
      map(NN, nN) {
        return this.items.map(NN, nN)
      }
      filter(NN, nN) {
        return this.items.filter(NN, nN)
      }
      reduce(NN, nN) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(NN, nN) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(NN, nN) {
        return this.items.find(NN, nN)
      }
      findIndex(NN, nN) {
        return this.items.findIndex(NN, nN)
      }
      fill(NN, nN, eN) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(NN, nN, eN) {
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
        return Vt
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
      includes(NN, nN) {
        return this.items.includes(NN, nN)
      }
      flatMap(NN, nN) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(NN) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(NN, nN) {
        const eN = this.items.slice();
        return NN < 0 && (NN += this.length), eN[NN] = nN, new Vt(...eN)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(NN) {
        return this.items.slice().sort(NN)
      }
      toSpliced(NN, nN) {
        for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON];
        const VN = this.items.slice();
        return VN.splice.apply(VN, arguments), VN
      }
      shuffle() {
        return this.move((NN => {
          let nN = this.items.length;
          for (; 0 != nN;) {
            let NN = Math.floor(Math.random() * nN);
            nN--, [this[nN], this[NN]] = [this[NN], this[nN]]
          }
        }))
      }
      move(NN) {
        return this.isMovingItems = !0, NN(this), this.isMovingItems = !1, this
      } [dN](NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = this[hN] ?? this;
        return nN || eN.deletedIndexes[NN] ? eN.items[NN] : eN.tmpItems[NN] || eN.items[NN]
      } [LN](NN) {
        const nN = this[hN] ?? this;
        nN.items[NN] = void 0, nN._needsCompaction = !0
      } [RN]() {
        const NN = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, NN), this.deletedIndexes.length = 0)
      } [YN]() {
        const NN = this[hN] ?? this;
        NN._needsCompaction && (NN._needsCompaction = !1, NN.items = NN.items.filter((NN => void 0 !== NN)))
      } [BN](NN, nN, eN) {
        const tN = this[hN] ?? this,
          ON = tN.items;
        let VN = !1;
        for (let uN = 0; uN < ON.length; uN++) {
          const KN = ON[uN];
          NN.has(uN) ? eN(KN) : (VN = !0, nN(KN, uN), tN[LN](uN))
        }
        VN && tN[YN]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((NN => "function" === typeof NN.toJSON ? NN.toJSON() : NN))
      }
      clone(NN) {
        let nN;
        return NN ? (nN = new Vt, nN.push(...this.items)) : nN = new Vt(...this.map((NN => NN[jN] ? NN.clone() : NN))), nN
      }
    }
    Jn("array", {
      constructor: Vt
    });
    class ut {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(NN) {
        const nN = this.indexByKey[NN];
        return void 0 === nN ? void 0 : nN
      }
      assign(NN) {
        const nN = this.nextIndex++;
        return this.indexByKey[NN] = nN, this.keyByIndex.set(nN, NN), nN
      }
      snapshot(NN, nN) {
        (this.snapshots ??= new Map).set(NN, nN)
      }
      forgetSnapshot(NN) {
        this.snapshots?.delete(NN)
      }
      snapshotAt(NN) {
        return this.snapshots?.get(NN)
      }
      setIndex(NN, nN) {
        this.keyByIndex.set(NN, nN), this.indexByKey[nN] = NN
      }
      keyOf(NN) {
        return this.keyByIndex.get(NN)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [NN] of this.snapshots) {
            const nN = this.keyByIndex.get(NN);
            void 0 !== nN && (delete this.indexByKey[nN], this.keyByIndex.delete(NN))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Kt {
      [jN];
      [KN];
      childType;
      [TN];
      $items = new Map;
      journal = new ut;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(NN) {
        (this._stream ??= bn()).maxPerTick = NN
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(NN) {
        (this._stream ??= bn()).priority = NN
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[FN] = Ie;
      static[fN] = Ae;
      static COLLECTION_KIND = ae;
      static[rN](NN, nN, eN) {
        if (!eN || "string" === typeof NN[TN]) return !0;
        const tN = NN[dN](nN) ?? NN.journal.snapshotAt(nN);
        return eN.isChangeTreeVisible(tN[jN])
      }
      static is(NN) {
        return void 0 !== NN.map
      }
      constructor(NN) {
        if (Object.defineProperty(this, jN, {
            value: new Ce(this),
            enumerable: !1,
            writable: !0
          }), this[TN] = void 0, NN)
          if (NN instanceof Map || NN instanceof Kt) NN.forEach(((NN, nN) => this.set(nN, NN)));
          else
            for (const nN in NN) this.set(nN, NN[nN])
      }
      static initializeForDecoder() {
        const NN = Object.create(Kt.prototype);
        return NN.$items = new Map, NN.journal = new ut, NN[TN] = void 0, De(NN), NN
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Kt
      }
      set(NN, nN) {
        if (void 0 === nN || null === nN) throw new Error(`MapSchema#set('${NN}', ${nN}): trying to set ${nN} value on '${NN}'.`);
        "object" === typeof nN && this[TN] && et(nN, this[TN], this, NN), NN = NN.toString();
        const eN = this[jN],
          tN = void 0 !== nN[jN],
          VN = this.journal;
        let uN, KN = VN.indexOf(NN);
        if (void 0 !== KN) {
          uN = ON.REPLACE;
          const eN = this.$items.get(NN);
          if (eN === nN) return;
          tN && (uN = ON.DELETE_AND_ADD, void 0 !== eN && eN[jN].root?.remove(eN[jN])), void 0 !== VN.snapshotAt(KN) && VN.forgetSnapshot(KN)
        } else KN = VN.assign(NN), uN = ON.ADD;
        return this.$items.set(NN, nN), uN === ON.ADD && eN.isStreamCollection ? void 0 !== eN.root && sn(this, eN.root, KN) : eN.change(KN, uN), tN && nN[jN].setParent(this, eN.root, KN), this
      }
      get(NN) {
        return this.$items.get(NN)
      }
      getOrInsert(NN, nN) {
        return this.$items.has(NN) ? this.$items.get(NN) : (this.set(NN, nN), nN)
      }
      getOrInsertComputed(NN, nN) {
        if (this.$items.has(NN)) return this.$items.get(NN);
        const eN = nN(NN);
        return this.set(NN, eN), eN
      }
      delete(NN) {
        if (!this.$items.has(NN)) return !1;
        const nN = this.journal.indexOf(NN),
          eN = this.$items.get(NN),
          tN = this[jN];
        if (tN.isStreamCollection) {
          const ON = tN.root;
          let VN = !1;
          return void 0 !== ON && (VN = cn(this, ON, this[KN], nN)), void 0 !== eN?.[jN] && ON?.remove(eN[jN]), this.$items.delete(NN), VN || this.journal.snapshot(nN, eN), !0
        }
        return this.journal.snapshot(nN, eN), tN.delete(nN), this.$items.delete(NN)
      }
      clear() {
        const NN = this[jN];
        NN.discard(), NN.forEachChild(((nN, eN) => {
          NN.root?.remove(nN)
        })), this.journal.reset(), this.$items.clear(), NN.operation(ON.CLEAR)
      } [XN]() {
        const NN = this[jN];
        if (NN.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((NN => NN?.[XN]?.())), this.$items.clear(), this.journal.reset(), NN.recycle(), this[KN] = void 0
      }
      has(NN) {
        return this.$items.has(NN)
      }
      forEach(NN) {
        this.$items.forEach(NN)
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
        this[jN].pause()
      }
      resumeTracking() {
        this[jN].resume()
      }
      untracked(NN) {
        return this[jN].untracked(NN)
      }
      get isTrackingPaused() {
        return this[jN].paused
      }
      setIndex(NN, nN) {
        this.journal.setIndex(NN, nN)
      }
      getIndex(NN) {
        return this.journal.keyOf(NN)
      } [dN](NN) {
        const nN = this.journal.keyOf(NN);
        return void 0 !== nN ? this.$items.get(nN) : void 0
      } [LN](NN) {
        const nN = this.journal.keyOf(NN);
        void 0 !== nN && (this.$items.delete(nN), this.journal.keyByIndex.delete(NN))
      } [BN](NN, nN, eN) {
        let tN = null;
        if (this.$items.forEach(((ON, VN) => {
            NN.has(VN) ? eN(ON) : ((tN ??= new Set).add(VN), nN(ON, VN))
          })), null !== tN) {
          tN.forEach((NN => {
            this.$items.delete(NN), delete this.journal.indexByKey[NN]
          }));
          const NN = [];
          this.journal.keyByIndex.forEach(((nN, eN) => {
            tN.has(nN) && NN.push(eN)
          }));
          for (let nN = 0; nN < NN.length; nN++) this.journal.keyByIndex.delete(NN[nN])
        }
      } [RN]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(NN) {
        Dn(this, NN)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (NN => {
          let [nN, eN] = NN;
          return [nN, "function" === typeof eN.toJSON ? eN.toJSON() : eN]
        })))
      }
      clone(NN) {
        let nN;
        return NN ? nN = Object.assign(new Kt, this) : (nN = new Kt, this.forEach(((NN, eN) => {
          NN[jN] ? nN.set(eN, NN.clone()) : nN.set(eN, NN)
        }))), nN
      }
    }
    Jn("map", {
      constructor: Kt
    });
    class Ht {
      [jN];
      [KN];
      [TN];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(NN) {
        (this._stream ??= bn()).maxPerTick = NN
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(NN) {
        (this._stream ??= bn()).priority = NN
      }
      static[FN] = Se;
      static[fN] = Ae;
      static COLLECTION_KIND = me;
      static[rN](NN, nN, eN) {
        return !eN || "string" === typeof NN[TN] || eN.isChangeTreeVisible((NN[dN](nN) ?? NN.deletedItems[nN])[jN])
      }
      static is(NN) {
        return void 0 !== NN.collection
      }
      constructor(NN) {
        Object.defineProperty(this, jN, {
          value: new Ce(this),
          enumerable: !1,
          writable: !0
        }), this[TN] = void 0, NN && NN.forEach((NN => this.add(NN)))
      }
      static initializeForDecoder() {
        const NN = Object.create(Ht.prototype);
        return NN.$items = new Map, NN.deletedItems = {}, NN.$refId = 0, NN[TN] = void 0, De(NN), NN
      }
      add(NN) {
        const nN = this.$refId++,
          eN = this[jN];
        return this.$items.set(nN, NN), eN.isStreamCollection ? void 0 !== eN.root && sn(this, eN.root, nN) : eN.change(nN), void 0 !== NN[jN] && NN[jN].setParent(this, eN.root, nN), nN
      }
      at(NN) {
        const nN = Array.from(this.$items.keys())[NN];
        return this.$items.get(nN)
      }
      entries() {
        return this.$items.entries()
      }
      delete(NN) {
        const nN = this.$items.entries();
        let eN, tN;
        for (;
          (tN = nN.next()) && !tN.done;)
          if (NN === tN.value[1]) {
            eN = tN.value[0];
            break
          } if (void 0 === eN) return !1;
        const ON = this[jN];
        if (ON.isStreamCollection) {
          const NN = ON.root,
            nN = this.$items.get(eN);
          return void 0 !== NN && cn(this, NN, this[KN], eN), void 0 !== nN?.[jN] && NN?.remove(nN[jN]), this.deletedItems[eN] = nN, this.$items.delete(eN)
        }
        return this.deletedItems[eN] = ON.delete(eN), this.$items.delete(eN)
      }
      clear() {
        const NN = this[jN];
        NN.discard(), NN.forEachChild(((nN, eN) => {
          NN.root?.remove(nN)
        })), this.$items.clear(), NN.operation(ON.CLEAR)
      } [XN]() {
        const NN = this[jN];
        if (NN.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((NN => NN?.[XN]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, NN.recycle(), this[KN] = void 0
      }
      has(NN) {
        return Array.from(this.$items.values()).some((nN => nN === NN))
      }
      forEach(NN) {
        this.$items.forEach(((nN, eN, tN) => NN(nN, eN, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[jN].pause()
      }
      resumeTracking() {
        this[jN].resume()
      }
      untracked(NN) {
        return this[jN].untracked(NN)
      }
      get isTrackingPaused() {
        return this[jN].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(NN, nN) {}
      getIndex(NN) {
        return NN
      } [dN](NN) {
        return this.$items.get(NN)
      } [LN](NN) {
        this.$items.delete(NN)
      } [BN](NN, nN, eN) {
        let tN = null;
        if (this.$items.forEach(((ON, VN) => {
            NN.has(VN) ? eN(ON) : ((tN ??= []).push(VN), nN(ON, VN))
          })), null !== tN)
          for (let ON = 0; ON < tN.length; ON++) this[LN](tN[ON])
      } [RN]() {
        for (const NN in this.deletedItems) delete this.deletedItems[NN]
      }
      _dropView(NN) {
        Dn(this, NN)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const NN = [];
        return this.forEach(((nN, eN) => {
          NN.push("function" === typeof nN.toJSON ? nN.toJSON() : nN)
        })), NN
      }
      clone(NN) {
        let nN;
        return NN ? nN = Object.assign(new Ht, this) : (nN = new Ht, this.forEach((NN => {
          NN[jN] ? nN.add(NN.clone()) : nN.add(NN)
        }))), nN
      }
    }
    Jn("collection", {
      constructor: Ht
    });
    class Ft {
      [jN];
      [KN];
      [TN];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(NN) {
        (this._stream ??= bn()).maxPerTick = NN
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(NN) {
        (this._stream ??= bn()).priority = NN
      }
      static[FN] = Se;
      static[fN] = Ae;
      static COLLECTION_KIND = Ee;
      static[rN](NN, nN, eN) {
        return !eN || "string" === typeof NN[TN] || eN.isVisible((NN[dN](nN) ?? NN.deletedItems[nN])[jN])
      }
      static is(NN) {
        return void 0 !== NN.set
      }
      constructor(NN) {
        Object.defineProperty(this, jN, {
          value: new Ce(this),
          enumerable: !1,
          writable: !0
        }), this[TN] = void 0, NN && NN.forEach((NN => this.add(NN)))
      }
      static initializeForDecoder() {
        const NN = Object.create(Ft.prototype);
        return NN.$items = new Map, NN.deletedItems = {}, NN.$refId = 0, NN[TN] = void 0, De(NN), NN
      }
      add(NN) {
        if (this.has(NN)) return !1;
        const nN = this.$refId++,
          eN = this[jN];
        return this.$items.set(nN, NN), eN.isStreamCollection ? void 0 !== eN.root && sn(this, eN.root, nN) : eN.change(nN, ON.ADD), void 0 !== NN[jN] && NN[jN].setParent(this, eN.root, nN), nN
      }
      entries() {
        return this.$items.entries()
      }
      delete(NN) {
        const nN = this.$items.entries();
        let eN, tN;
        for (;
          (tN = nN.next()) && !tN.done;)
          if (NN === tN.value[1]) {
            eN = tN.value[0];
            break
          } if (void 0 === eN) return !1;
        const ON = this[jN];
        if (ON.isStreamCollection) {
          const NN = ON.root,
            nN = this.$items.get(eN);
          return void 0 !== NN && cn(this, NN, this[KN], eN), void 0 !== nN?.[jN] && NN?.remove(nN[jN]), this.deletedItems[eN] = nN, this.$items.delete(eN)
        }
        return this.deletedItems[eN] = ON.delete(eN), this.$items.delete(eN)
      }
      clear() {
        const NN = this[jN];
        NN.discard(), this.$items.clear(), NN.operation(ON.CLEAR)
      } [XN]() {
        const NN = this[jN];
        if (NN.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((NN => NN?.[XN]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, NN.recycle(), this[KN] = void 0
      }
      has(NN) {
        const nN = this.$items.values();
        let eN, tN = !1;
        for (;
          (eN = nN.next()) && !eN.done;)
          if (NN === eN.value) {
            tN = !0;
            break
          } return tN
      }
      forEach(NN) {
        this.$items.forEach(((nN, eN, tN) => NN(nN, eN, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[jN].pause()
      }
      resumeTracking() {
        this[jN].resume()
      }
      untracked(NN) {
        return this[jN].untracked(NN)
      }
      get isTrackingPaused() {
        return this[jN].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(NN, nN) {}
      getIndex(NN) {
        return NN
      } [dN](NN) {
        return this.$items.get(NN)
      } [LN](NN) {
        this.$items.delete(NN)
      } [BN](NN, nN, eN) {
        let tN = null;
        if (this.$items.forEach(((ON, VN) => {
            NN.has(VN) ? eN(ON) : ((tN ??= []).push(VN), nN(ON, VN))
          })), null !== tN)
          for (let ON = 0; ON < tN.length; ON++) this[LN](tN[ON])
      } [RN]() {
        for (const NN in this.deletedItems) delete this.deletedItems[NN]
      }
      _dropView(NN) {
        Dn(this, NN)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const NN = [];
        return this.forEach(((nN, eN) => {
          NN.push("function" === typeof nN.toJSON ? nN.toJSON() : nN)
        })), NN
      }
      clone(NN) {
        let nN;
        return NN ? nN = Object.assign(new Ft, this) : (nN = new Ft, this.forEach((NN => {
          NN[jN] ? nN.add(NN.clone()) : nN.add(NN)
        }))), nN
      }
    }
    Jn("set", {
      constructor: Ft
    });
    class ft {
      [jN];
      [KN];
      [TN];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(NN) {
        (this._stream ??= bn()).maxPerTick = NN
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(NN) {
        (this._stream ??= bn()).priority = NN
      }
      static $isStream = !0;
      static[FN] = Se;
      static[fN] = Ae;
      static COLLECTION_KIND = We;
      static[rN](NN, nN, eN) {
        if (!eN) return !0;
        const tN = NN[dN](nN);
        return void 0 !== tN && eN.isVisible(tN[jN])
      }
      static is(NN) {
        return NN && void 0 !== NN.stream
      }
      constructor() {
        Object.defineProperty(this, jN, {
          value: new Ce(this),
          enumerable: !1,
          writable: !0
        }), this[TN] = void 0
      }
      static initializeForDecoder() {
        const NN = Object.create(ft.prototype);
        return NN.$items = new Map, NN.$nextPosition = 0, NN._itemIndex = new Map, NN[TN] = void 0, De(NN), NN
      }
      add(NN) {
        if (this._itemIndex.has(NN)) return -1;
        const nN = this.$nextPosition++;
        this.$items.set(nN, NN), this._itemIndex.set(NN, nN);
        const eN = this[jN].root;
        return void 0 !== NN[jN] && NN[jN].setParent(this, eN, nN), void 0 !== eN && sn(this, eN, nN), nN
      }
      remove(NN) {
        const nN = this._itemIndex.get(NN);
        if (void 0 === nN) return !1;
        this._itemIndex.delete(NN), this.$items.delete(nN);
        const eN = this[jN].root;
        return void 0 !== eN && (cn(this, eN, this[KN], nN), void 0 !== NN[jN] && eN.remove(NN[jN])), !0
      }
      has(NN) {
        return this._itemIndex.has(NN)
      }
      clear() {
        const NN = this[jN].root;
        if (void 0 !== NN) {
          ! function(NN, nN, eN) {
            const tN = NN._stream;
            if (void 0 !== tN) {
              tN.broadcastPending.clear();
              for (const NN of tN.sentBroadcast) tN.broadcastDeletes.add(NN);
              tN.sentBroadcast.clear(), nN.forEachActiveView((NN => {
                tN.pendingByView.get(NN.id)?.clear();
                const nN = tN.sentByView.get(NN.id);
                if (void 0 !== nN && nN.size > 0) {
                  let tN = NN.changes.get(eN);
                  void 0 === tN && (tN = new Map, NN.changes.set(eN, tN));
                  for (const NN of nN) tN.set(NN, ON.DELETE);
                  nN.clear()
                }
              }))
            }
          }(this, NN, this[KN]);
          for (const nN of this.$items.values()) void 0 !== nN[jN] && NN.remove(nN[jN])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(NN) {
        for (const [nN, eN] of this.$items) NN(eN, nN, this)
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
      setIndex(NN, nN) {}
      getIndex(NN) {
        return NN
      } [dN](NN) {
        return this.$items.get(NN)
      } [LN](NN) {
        const nN = this.$items.get(NN);
        void 0 !== nN && (this._itemIndex.delete(nN), this.$items.delete(NN))
      } [BN]() {} [RN]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const NN = [];
        return this.forEach((nN => {
          NN.push("function" === typeof nN?.toJSON ? nN.toJSON() : nN)
        })), NN
      }
      clone(NN) {
        if (NN) {
          return Object.assign(new ft, this)
        }
        const nN = new ft;
        return nN.maxPerTick = this.maxPerTick, this.forEach((NN => {
          nN.add("function" === typeof NN?.clone ? NN.clone() : NN)
        })), nN
      }
      _dropView(NN) {
        Dn(this, NN)
      }
      _unregister() {}
    }
    Jn("stream", {
      constructor: ft
    });
    class rt {
      [JN] = !0;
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
      constructor(NN) {
        this._type = NN
      }
      default (NN) {
        return this._default = NN, this._hasDefault = !0, this
      }
      view(NN) {
        return this._view = NN ?? -1, this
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
        const NN = this._type;
        if (NN && "object" === typeof NN && void 0 !== NN.array) throw new Error(Zn);
        return this._stream = !0, this
      }
      priority(NN) {
        return this._streamPriority = NN, this
      }
      deprecated() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = NN, this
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

    function dt(NN) {
      return null != NN && !0 === NN[JN]
    }

    function Lt(NN) {
      return () => new rt(NN)
    }

    function Bt(NN) {
      if (dt(NN)) {
        const nN = NN._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof nN?`use the type name instead: t.array("${nN}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return NN
    }

    function jt(NN) {
      return new rt({
        quantized: vn(NN)
      })
    }
    const Tt = Object.freeze({
        string: Lt("string"),
        number: Lt("number"),
        boolean: Lt("boolean"),
        int8: Lt("int8"),
        uint8: Lt("uint8"),
        int16: Lt("int16"),
        uint16: Lt("uint16"),
        int32: Lt("int32"),
        uint32: Lt("uint32"),
        int64: Lt("int64"),
        uint64: Lt("uint64"),
        float32: Lt("float32"),
        float64: Lt("float64"),
        bigint64: Lt("bigint64"),
        biguint64: Lt("biguint64"),
        ref: NN => new rt(NN),
        array: NN => new rt({
          array: Bt(NN)
        }),
        map: NN => new rt({
          map: Bt(NN)
        }),
        set: NN => new rt({
          set: Bt(NN)
        }),
        collection: NN => new rt({
          collection: Bt(NN)
        }),
        stream: NN => {
          const nN = new rt({
            stream: Bt(NN)
          });
          return nN._stream = !0, nN
        },
        quantized: jt,
        angle: NN => jt({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: NN?.bits ?? 16
        })
      }),
      ht = -1;

    function Rt(NN) {
      return Qn.register(NN), NN
    }

    function Xt() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ht;
      return function(nN, eN) {
        const tN = zn.initialize(nN.constructor);
        zn.setTag(tN, eN, NN)
      }
    }

    function Yt(NN, nN) {
      const eN = zn.initialize(NN.constructor);
      zn.setUnreliable(eN, nN)
    }

    function gt(NN, nN) {
      const eN = zn.initialize(NN.constructor);
      zn.setPatchOnly(eN, nN)
    }

    function Jt(NN, nN) {
      const eN = zn.initialize(NN.constructor);
      zn.setFullStateOnly(eN, nN)
    }

    function it(NN, nN) {
      return function(eN, tN) {
        const ON = eN.constructor;
        if (!NN) throw new Error(`${ON.name}: @type() reference provided for "${tN}" is undefined. Make sure you don't have any circular dependencies.`);
        NN = an(NN, `${ON.name}.${tN}`), Qn.register(ON);
        const VN = Object.getPrototypeOf(ON)[Symbol.metadata],
          uN = zn.initialize(ON);
        let KN = uN[tN];
        if (void 0 !== uN[KN]) {
          if (uN[KN].deprecated) return;
          if (void 0 !== uN[KN].type) {
            const NN = new Error(`@colyseus/schema: Duplicate '${tN}' definition on '${ON.name}'.\nCheck @type() annotation`);
            throw new Error(`${NN.message} ${NN.stack.split("\n")[4].trim()}`)
          }
        } else KN = uN[bN] ?? (VN && VN[bN]) ?? -1, KN++;
        if (nN && nN.manual) zn.addField(uN, KN, tN, NN, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: nN,
            childType: eN
          } = xn(NN);
          zn.addField(uN, KN, tN, NN, Zt(tN, KN, eN, nN))
        }
        uN[iN][tN] && Object.defineProperty(eN, tN, uN[iN][tN]), ("string" === typeof NN || In(NN)) && (uN[ZN] || Object.defineProperty(uN, ZN, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), uN[ZN][KN] = "string" === typeof NN ? nn[NN] : Un(NN.quantized))
      }
    }
    const wt = {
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

    function Zt(NN, nN, eN, tN) {
      let VN;
      return VN = tN ? function(NN, nN, eN, tN) {
        const VN = tN.constructor === Vt,
          uN = tN.constructor === Kt;
        return function(NN) {
          const tN = this[gN],
            KN = tN[nN];
          if (NN !== KN) {
            if (void 0 !== NN && null !== NN) {
              if (!VN || NN instanceof Vt)
                if (!uN || NN instanceof Kt) NN[TN] = eN;
                else {
                  const nN = new Kt;
                  if (nN[TN] = eN, NN instanceof Map) NN.forEach(((NN, eN) => nN.set(eN, NN)));
                  else
                    for (const eN in NN) nN.set(eN, NN[eN]);
                  NN = nN
                }
              else {
                const nN = new Vt;
                nN[TN] = eN, nN.push(...NN), NN = nN
              }
              const tN = this[jN],
                FN = this.constructor;
              void 0 !== KN && null !== KN && KN[jN] ? (tN.root?.remove(KN[jN]), FN[HN](tN, nN, ON.DELETE_AND_ADD)) : FN[HN](tN, nN, ON.ADD), NN[jN]?.setParent(this, tN.root, nN)
            } else void 0 !== KN && null !== KN && this[jN].delete(nN);
            tN[nN] = NN
          }
        }
      }(0, nN, eN, tN) : "string" === typeof eN ? function(NN, nN, eN) {
        const tN = wt[eN],
          VN = "string" === eN,
          uN = "boolean" === eN;
        return function(eN) {
          const KN = this[gN],
            FN = KN[nN];
          if (eN !== FN) {
            if (void 0 !== eN && null !== eN) {
              if (!uN && void 0 !== tN && typeof eN !== tN && (!VN || null !== eN)) {
                const nN = eN && eN.constructor ? ` (${eN.constructor.name})` : "";
                throw new nt(`a '${tN}' was expected, but '${JSON.stringify(eN)}'${nN} was provided in ${this.constructor.name}#${NN}`)
              }
              this.constructor[HN](this[jN], nN, ON.ADD)
            } else void 0 !== FN && null !== FN && this[jN].delete(nN);
            KN[nN] = eN
          }
        }
      }(NN, nN, eN) : In(eN) ? function(NN, nN, eN) {
        return function(tN) {
          const VN = this[gN],
            uN = VN[nN];
          if (void 0 !== tN && null !== tN) {
            if ("number" !== typeof tN) throw new nt(`a 'number' was expected, but '${JSON.stringify(tN)}' was provided in ${this.constructor.name}#${NN}`);
            if ((tN = kn(eN, Sn(eN, tN))) === uN) return;
            this.constructor[HN](this[jN], nN, ON.ADD)
          } else {
            if (tN === uN) return;
            void 0 !== uN && null !== uN && this[jN].delete(nN)
          }
          VN[nN] = tN
        }
      }(NN, nN, eN.quantized) : function(NN, nN, eN) {
        return function(tN) {
          const VN = this[gN],
            uN = VN[nN];
          if (tN !== uN) {
            if (void 0 !== tN && null !== tN) {
              et(tN, eN, this, NN);
              const VN = this[jN],
                KN = this.constructor;
              void 0 !== uN && null !== uN && uN[jN] ? (VN.root?.remove(uN[jN]), KN[HN](VN, nN, ON.DELETE_AND_ADD)) : KN[HN](VN, nN, ON.ADD), tN[jN]?.setParent(this, VN.root, nN)
            } else void 0 !== uN && null !== uN && this[jN].delete(nN);
            VN[nN] = tN
          }
        }
      }(NN, nN, eN), {
        get: function() {
          return this[gN][nN]
        },
        set: VN,
        enumerable: !0,
        configurable: !0
      }
    }

    function bt() {
      let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(nN, eN) {
        const tN = zn.initialize(nN.constructor);
        zn.setDeprecated(tN, eN), NN && (tN[iN] ??= {}, tN[iN][eN] = {
          get: function() {
            throw new Error(`${eN} is deprecated.`)
          },
          set: function(NN) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(nN, eN, tN[iN][eN]))
      }
    }
    let Gt = !1;

    function st(NN, nN, eN) {
      Gt || (Gt = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let tN in nN) it(nN[tN], eN)(NN.prototype, tN);
      return NN
    }

    function ct(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yt;
      if (null == NN || "object" !== typeof NN) throw new Error(`schema(): first argument must be a fields object (got ${typeof NN}).`);
      const tN = {},
        ON = {},
        VN = {},
        uN = {},
        KN = (NN, nN) => {
          if (nN.hasDefault)((NN, nN) => {
            "function" === typeof nN ? uN[NN] = nN : nN && "function" === typeof nN.clone ? uN[NN] = () => nN.clone() : VN[NN] = nN
          })(NN, nN.default);
          else if (!nN.optional) {
            const eN = function(NN) {
              if (NN && "object" === typeof NN) {
                if (void 0 !== NN.array) return () => new Vt;
                if (void 0 !== NN.map) return () => new Kt;
                if (void 0 !== NN.set) return () => new Ft;
                if (void 0 !== NN.collection) return () => new Ht;
                if (void 0 !== NN.stream) return () => new ft
              } else if ("function" === typeof NN && yt.is(NN) && (!NN.prototype.initialize || 0 === NN.prototype.initialize.length)) return () => new NN
            }(nN.type);
            eN && (uN[NN] = eN)
          }
        },
        HN = {},
        FN = [],
        fN = [],
        rN = {},
        dN = [],
        LN = [],
        BN = {},
        jN = [];
      for (const gN in NN) {
        const eN = NN[gN],
          VN = `schema(${nN?`'${nN}'`:""}): field '${gN}'`;
        if (dt(eN)) {
          const NN = eN.toDefinition();
          if (NN.noSync) {
            if (void 0 !== NN.view || NN.unreliable || NN.patchOnly || NN.fullStateOnly || NN.stream) throw new Error(`${VN} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            KN(gN, NN);
            continue
          }
          if (NN.patchOnly && NN.fullStateOnly) throw new Error(`${VN} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const nN = an(NN.type, VN);
          if ("function" === typeof nN && !yt.is(nN)) throw new Error(`${VN} is a synced ref to non-Schema class '${nN.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          tN[gN] = nN, void 0 !== NN.view && (HN[gN] = NN.view), NN.unreliable && FN.push(gN), NN.patchOnly && fN.push(gN), NN.deprecated && (rN[gN] = NN.deprecatedThrows), NN.fullStateOnly && dN.push(gN), NN.stream && LN.push(gN), void 0 !== NN.streamPriority && (BN[gN] = NN.streamPriority), NN.optional && jN.push(gN), KN(gN, NN)
        } else {
          if ("function" !== typeof eN) throw new Error(`${VN} must be a t.* builder, Schema subclass, or method (got ${typeof eN}).`);
          yt.is(eN) ? (tN[gN] = eN, eN.prototype.initialize && 0 !== eN.prototype.initialize.length || (uN[gN] = () => new eN)) : ON[gN] = eN
        }
      }
      const TN = NN => {
          for (const nN in VN) NN[nN] = VN[nN];
          for (const nN in uN) NN[nN] = uN[nN]()
        },
        hN = () => {
          const NN = {};
          return TN(NN), NN
        },
        RN = "function" === typeof ON.initialize,
        XN = ON.initialize ?? eN._initialize,
        YN = class extends eN {
          constructor() {
            for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
            const ON = nN[0];
            void 0 === ON ? (super(), TN(this)) : super(Object.assign(hN(), RN ? (NN => {
              const nN = Object.keys(tN),
                eN = {};
              for (const tN in NN) nN.includes(tN) || (eN[tN] = NN[tN]);
              return eN
            })(ON) : ON)), XN && new.target === YN && XN.apply(this, nN)
          }
        };
      nN && Object.defineProperty(YN, "name", {
        value: nN
      }), zn.setFields(YN, tN), YN._getDefaultValues = hN, YN._initialize = XN, Object.assign(YN.prototype, ON);
      for (const gN in HN) Xt(HN[gN])(YN.prototype, gN);
      for (const gN of FN) Yt(YN.prototype, gN);
      for (const gN of fN) gt(YN.prototype, gN);
      for (const gN in rN) bt(rN[gN])(YN.prototype, gN);
      if (dN.length > 0 || LN.length > 0) {
        const NN = YN[Symbol.metadata];
        for (const nN of dN) zn.setFullStateOnly(NN, nN);
        for (const nN of LN) zn.setStream(NN, nN);
        for (const nN in BN) zn.setStreamPriority(NN, nN, BN[nN])
      }
      if (jN.length > 0) {
        const NN = YN[Symbol.metadata];
        for (const nN of jN) NN[NN[nN]].optional = !0
      }
      return YN.extend = (NN, nN) => ct(NN, nN, YN), YN
    }

    function ot(NN) {
      const nN = NN[jN].root,
        eN = {
          ops: {},
          refs: []
        };
      let tN = nN.changes.next;
      for (; tN;) {
        const NN = tN.changeTree;
        void 0 !== NN ? (eN.refs.push(`refId#${NN.ref[KN]}`), NN.forEach(((NN, nN) => {
          if (NN < 0 || !nN) return;
          const tN = ON[nN];
          eN.ops[tN] || (eN.ops[tN] = 0), eN.ops[tN]++
        })), tN = tN.next) : tN = tN.next
      }
      return eN
    }
    class yt {
      static[FN] = ve;
      static[fN] = qe;
      [KN];
      [gN];
      static initialize(NN) {
        Object.defineProperty(NN, jN, {
          value: new Ce(NN),
          enumerable: !1,
          writable: !0
        }), NN[gN] = []
      }
      static initializeForDecoder() {
        const NN = Object.create(this.prototype);
        return De(NN), NN[gN] = [], NN
      }
      static reset(NN) {
        const nN = NN?.[jN];
        if (void 0 === nN || "function" !== typeof nN.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== nN.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${NN.constructor.name}) with multiple parents.`);
        NN[XN]()
      } [XN]() {
        const NN = this.constructor[Symbol.metadata],
          nN = NN?.[GN] ?? [],
          eN = this[gN];
        for (let tN = 0; tN < nN.length; tN++) {
          const NN = eN[nN[tN]];
          NN?.[XN]?.()
        }
        this[jN].recycle(), this[KN] = void 0
      }
      static is(NN) {
        const nN = NN[Symbol.metadata];
        return "object" === typeof nN && null !== nN
      }
      static isSchema(NN) {
        return "function" === typeof NN?.assign
      }
      static[HN](NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON.ADD;
        NN.change(nN, eN)
      }
      static[rN](NN, nN, eN) {
        const tN = NN.constructor[Symbol.metadata],
          ON = tN[nN]?.tag;
        return void 0 === eN ? void 0 === ON : void 0 === ON || (ON === ht ? eN.isChangeTreeVisible(NN[jN]) : eN.hasTagOnTree(NN[jN], ON))
      }
      constructor(NN) {
        yt.initialize(this), NN && yt.assignProps(this, NN)
      }
      assign(NN) {
        return yt.assignProps(this, NN), this
      }
      static assignProps(NN, nN) {
        const eN = NN.constructor[Symbol.metadata];
        if (eN && void 0 !== eN[bN])
          for (let ON = 0; ON <= eN[bN]; ON++) {
            const tN = eN[ON];
            if (!tN) continue;
            const VN = nN[tN.name];
            void 0 !== VN && (NN[tN.name] = VN)
          }
        const tN = Object.keys(nN);
        for (let ON = 0; ON < tN.length; ON++) {
          const VN = tN[ON];
          eN && void 0 !== eN[VN] || (NN[VN] = nN[VN])
        }
      }
      restore(NN) {
        const nN = this.constructor[Symbol.metadata];
        for (const eN in nN) {
          const tN = nN[eN],
            ON = tN.name,
            VN = tN.type,
            uN = NN[ON];
          if (void 0 !== uN && null !== uN)
            if ("string" === typeof VN) this[ON] = uN;
            else if (yt.is(VN)) {
            const NN = new VN;
            NN.restore(uN), this[ON] = NN
          } else if ("object" === typeof VN) {
            const NN = Object.keys(VN)[0],
              nN = VN[NN];
            if ("map" === NN) {
              const NN = this[ON];
              for (const eN in uN)
                if (yt.is(nN)) {
                  const tN = new nN;
                  tN.restore(uN[eN]), NN.set(eN, tN)
                } else NN.set(eN, uN[eN])
            } else if ("array" === NN) {
              const NN = this[ON];
              for (let eN = 0; eN < uN.length; eN++)
                if (yt.is(nN)) {
                  const tN = new nN;
                  tN.restore(uN[eN]), NN.push(tN)
                } else NN.push(uN[eN])
            }
          }
        }
        return this
      }
      setDirty(NN, nN) {
        const eN = this.constructor[Symbol.metadata];
        this[jN].change(eN[eN[NN]].index, nN)
      }
      pauseTracking() {
        this[jN].pause()
      }
      resumeTracking() {
        this[jN].resume()
      }
      untracked(NN) {
        return this[jN].untracked(NN)
      }
      get isTrackingPaused() {
        return this[jN].paused
      }
      clone() {
        const NN = Object.create(this.constructor.prototype);
        yt.initialize(NN);
        const nN = this.constructor[Symbol.metadata];
        for (const eN in nN) {
          const tN = nN[eN].name;
          "object" === typeof this[tN] && "function" === typeof this[tN]?.clone ? NN[tN] = this[tN].clone() : NN[tN] = this[tN]
        }
        return NN
      }
      toJSON() {
        const NN = {},
          nN = this.constructor[Symbol.metadata];
        for (const eN in nN) {
          const tN = nN[eN],
            ON = tN.name;
          tN.deprecated || null === this[ON] || "undefined" === typeof this[ON] || (NN[ON] = "function" === typeof this[ON].toJSON ? this[ON].toJSON() : this[ON])
        }
        return NN
      }
      discardAllChanges() {
        this[jN].discardAll()
      } [dN](NN) {
        return this[this.constructor[Symbol.metadata][NN].name]
      } [LN](NN) {
        this[this.constructor[Symbol.metadata][NN].name] = void 0
      }
      static debugRefIds(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const VN = nN ? ` - ${JSON.stringify(NN.toJSON())}` : "",
          uN = NN[jN],
          HN = NN[KN],
          FN = tN ? tN.root.refCount[HN] : uN.refCount,
          fN = FN > 1 ? ` [\xd7${FN}]` : "";
        let rN = `${function(NN){return new Array(NN).fill(0).map(((nN,eN)=>eN===NN-1?"\u2514\u2500 ":"   ")).join("")}(eN)}${ON}${NN.constructor.name} (refId: ${HN})${fN}${VN}\n`;
        return uN.forEachChild(((ON, VN) => {
          let uN = VN;
          "number" === typeof VN && NN.$indexes && (uN = NN.$indexes.get(VN) ?? VN);
          const KN = void 0 !== NN.forEach && void 0 !== uN ? `["${uN}"]: ` : "";
          rN += this.debugRefIds(ON.ref, nN, eN + 1, tN, KN)
        })), rN
      }
      static debugRefIdEncodingOrder(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const eN = [],
          tN = NN[jN];
        if ("changes" === nN) {
          let NN = tN.root.changes?.next;
          for (; NN;) NN.changeTree && eN.push(NN.changeTree.ref[KN]), NN = NN.next;
          return eN
        }
        const ON = "allFilteredChanges" === nN,
          VN = new Set,
          uN = NN => {
            VN.has(NN) || (VN.add(NN), NN.isFiltered === ON && eN.push(NN.ref[KN]), NN.forEachChild(((NN, nN) => uN(NN))))
          };
        return uN(tN), eN
      }
      static debugRefIdsFromDecoder(NN) {
        return this.debugRefIds(NN.state, !1, 0, NN)
      }
      static debugChanges(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = NN[jN],
          tN = nN ? "allChanges" : "changes";
        let VN = `${NN.constructor.name} (${NN[KN]}) -> .${tN}:\n`;
        return nN ? eN.forEachLive((NN => {
          VN += `- [${NN}]: ADD (${JSON.stringify(eN.getValue(Number(NN),!0))})\n`
        })) : eN.forEach(((NN, nN) => {
          NN < 0 || !nN || (VN += `- [${NN}]: ${ON[nN]} (${JSON.stringify(eN.getValue(Number(NN),!1))})\n`)
        })), VN
      }
    }
    VN(yt);
    const Ct = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Mt {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const NN = {};
        for (const nN in this.changeTrees) NN[nN] = this.changeTrees[nN].refCount;
        return NN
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
      enqueueFilterRefresh(NN) {
        this.types.hasFilters && (NN.flags & oe || (NN.flags |= oe, this.pendingFilterRefresh.push(NN)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(NN) {
        this._freeViewIds.push(NN)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(NN) {
        this.activeViews.set(NN.id, new WeakRef(NN))
      }
      unregisterView(NN) {
        this.activeViews.delete(NN.id);
        const nN = NN.id;
        for (const eN of this.streamTrees) eN._dropView(nN)
      }
      forEachActiveView(NN) {
        for (const [nN, eN] of this.activeViews) {
          const tN = eN.deref();
          if (void 0 !== tN) NN(tN);
          else {
            this.activeViews.delete(nN);
            for (const NN of this.streamTrees) NN._dropView(nN)
          }
        }
      }
      registerStream(NN) {
        this.streamTrees.add(NN)
      }
      unregisterStream(NN) {
        this.streamTrees.delete(NN)
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = NN, this.nextUniqueId = nN
      }
      add(NN) {
        const nN = NN.ref;
        void 0 === nN[KN] && (Ct.value = this.nextUniqueId++, Object.defineProperty(nN, KN, Ct));
        const eN = nN[KN],
          tN = void 0 === this.changeTrees[eN];
        tN && (this.changeTrees[eN] = NN), NN.needsRestage && (NN.needsRestage = !1, NN.forEachLiveWithCtx(NN, Ve));
        const ON = tN ? 0 : NN.refCount;
        return NN.refCount = ON + 1, ON > 0 && this.enqueueFilterRefresh(NN), tN
      }
      remove(NN) {
        const nN = NN.refCount - 1;
        if (nN <= 0) {
          if (NN.root = void 0, delete this.changeTrees[NN.ref[KN]], NN.isStreamCollection) {
            const nN = NN.ref;
            nN._unregister?.(), this.unregisterStream(nN)
          }
          this.removeFromQueue(NN), this.removeFromUnreliableQueue(NN), NN.refCount = 0, NN.needsRestage = !0, NN.forEachChild(((nN, eN) => {
            nN.removeParent(NN.ref) && (void 0 === nN.parentRef || nN.refCount > 0 ? this.remove(nN) : this.moveNextToParent(nN))
          }))
        } else NN.refCount = nN, this.enqueueFilterRefresh(NN), this.recursivelyMoveNextToParent(NN);
        return nN
      }
      recursivelyMoveNextToParent(NN) {
        this.moveNextToParent(NN), NN.forEachChild(((NN, nN) => this.recursivelyMoveNextToParent(NN)))
      }
      moveNextToParent(NN) {
        NN.changesNode && this._moveNextToParentInList(this.changes, NN, NN.changesNode, "changesNode"), NN.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, NN, NN.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(NN, nN, eN, tN) {
        const ON = nN.parent;
        if (!ON || !ON[jN]) return;
        const VN = ON[jN][tN];
        VN && VN !== eN && (eN.position > VN.position || (eN.prev ? eN.prev.next = eN.next : NN.next = eN.next, eN.next ? eN.next.prev = eN.prev : NN.tail = eN.prev, eN.prev = NN.tail, eN.next = void 0, NN.tail.next = eN, NN.tail = eN, eN.position = NN.nextPosition++))
      }
      enqueueChangeTree(NN) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.changesNode) || (NN.changesNode = this._appendToList(this.changes, NN))
      }
      enqueueUnreliable(NN) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.unreliableChangesNode) || (NN.unreliableChangesNode = this._appendToList(this.unreliableChanges, NN))
      }
      _appendToList(NN, nN) {
        const eN = this._nodePool;
        let tN;
        return eN.length > 0 ? (tN = eN.pop(), tN.changeTree = nN, tN.next = void 0, tN.prev = void 0) : tN = {
          changeTree: nN,
          next: void 0,
          prev: void 0,
          position: 0
        }, NN.next ? (tN.prev = NN.tail, NN.tail.next = tN, NN.tail = tN) : (NN.nextPosition = 0, NN.next = tN, NN.tail = tN), tN.position = NN.nextPosition++, tN
      }
      releaseNode(NN) {
        NN.changeTree = void 0, NN.prev = void 0, NN.next = void 0, this._nodePool.push(NN)
      }
      removeFromQueue(NN) {
        return this._removeNode(this.changes, NN, NN.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(NN) {
        return this._removeNode(this.unreliableChanges, NN, NN.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(NN, nN, eN, tN) {
        return !(!eN || eN.changeTree !== nN) && (eN.prev ? eN.prev.next = eN.next : NN.next = eN.next, eN.next ? eN.next.prev = eN.prev : NN.tail = eN.prev, nN[tN] = void 0, this.releaseNode(eN), !0)
      }
    }

    function Dt(NN, nN) {
      if (-1 === nN || nN >= NN.length) return !1;
      const eN = NN.length - 1;
      for (let tN = nN; tN < eN; tN++) NN[tN] = NN[tN + 1];
      return NN.length = eN, !0
    }

    function pt(NN, nN, eN) {
      const tN = ~eN,
        ON = NN.changeTrees;
      for (const VN in ON) {
        const NN = ON[VN],
          eN = NN.visibleViews;
        void 0 !== eN && nN < eN.length && (eN[nN] &= tN);
        const uN = NN.subscribedViews;
        void 0 !== uN && nN < uN.length && (uN[nN] &= tN);
        const KN = NN.tagViews;
        void 0 !== KN && KN.forEach((NN => {
          nN < NN.length && (NN[nN] &= tN)
        }))
      }
    }
    const vt = new FinalizationRegistry((NN => {
      let {
        root: nN,
        id: eN,
        slot: tN,
        bit: ON
      } = NN;
      pt(nN, tN, ON), nN.activeViews.delete(eN);
      for (const VN of nN.streamTrees) VN._dropView(eN);
      nN.releaseViewId(eN)
    }));

    function It(NN) {
      if (void 0 === NN) return "undefined";
      if (null === NN) return "null";
      const nN = typeof NN;
      return "string" === nN ? JSON.stringify(NN.length > 30 ? `${NN.slice(0,30)}\u2026` : NN) : "object" !== nN && "function" !== nN ? `${nN} ${String(NN)}` : Array.isArray(NN) ? `Array(${NN.length})` : NN.constructor?.name ?? "Object"
    }
    class St {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = NN, NN && (this.items = [])
      }
      _bindRoot(NN) {
        void 0 === this._root && (this._root = NN, this.id = NN.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), NN.registerView(this), vt.register(this, {
          root: NN,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), pt(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), vt.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(NN) {
        const nN = NN.visibleViews,
          eN = this._slot;
        return void 0 !== nN && eN < nN.length && 0 !== (nN[eN] & this._bit)
      }
      markVisible(NN) {
        const nN = this._slot;
        let eN = NN.visibleViews;
        for (void 0 === eN && (eN = NN.visibleViews = []); eN.length <= nN;) eN.push(0);
        eN[nN] |= this._bit
      }
      unmarkVisible(NN) {
        const nN = NN.visibleViews;
        if (void 0 === nN) return;
        const eN = this._slot;
        eN < nN.length && (nN[eN] &= ~this._bit)
      }
      isSubscribed(NN) {
        const nN = NN.subscribedViews,
          eN = this._slot;
        return void 0 !== nN && eN < nN.length && 0 !== (nN[eN] & this._bit)
      }
      _setSubscribed(NN) {
        const nN = this._slot;
        let eN = NN.subscribedViews;
        for (void 0 === eN && (eN = NN.subscribedViews = []); eN.length <= nN;) eN.push(0);
        eN[nN] |= this._bit
      }
      _clearSubscribed(NN) {
        const nN = NN.subscribedViews;
        if (void 0 === nN) return;
        const eN = this._slot;
        eN < nN.length && (nN[eN] &= ~this._bit)
      }
      hasTagOnTree(NN, nN) {
        const eN = NN.tagViews;
        if (void 0 === eN) return !1;
        const tN = this._slot,
          ON = this._bit;
        for (let VN = nN; 0 !== VN; VN &= VN - 1) {
          const NN = eN.get(VN & -VN);
          if (void 0 !== NN && tN < NN.length && 0 !== (NN[tN] & ON)) return !0
        }
        return !1
      }
      addTag(NN, nN) {
        if (nN === ht) return;
        let eN = NN.tagViews;
        void 0 === eN && (eN = NN.tagViews = new Map);
        const tN = this._slot,
          ON = this._bit;
        for (let VN = nN; VN > 0; VN &= VN - 1) {
          const NN = VN & -VN;
          let nN = eN.get(NN);
          for (void 0 === nN && (nN = [], eN.set(NN, nN)); nN.length <= tN;) nN.push(0);
          nN[tN] |= ON
        }
      }
      removeTag(NN, nN) {
        if (nN === ht) return;
        const eN = NN.tagViews;
        if (void 0 === eN) return;
        const tN = this._slot,
          ON = ~this._bit;
        for (let VN = nN; VN > 0; VN &= VN - 1) {
          const NN = eN.get(VN & -VN);
          void 0 !== NN && tN < NN.length && (NN[tN] &= ON)
        }
      }
      removeAllTagsOnTree(NN) {
        const nN = NN.tagViews;
        if (void 0 === nN) return;
        const eN = this._slot,
          tN = ~this._bit;
        nN.forEach((NN => {
          eN < NN.length && (NN[eN] &= tN)
        }))
      }
      add(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ht,
          eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(NN, nN, eN, !1)
      }
      _addImmediate(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ht;
        this._add(NN, nN, !0, !0)
      }
      _add(NN, nN, eN, tN) {
        const VN = NN?.[jN];
        if (!VN) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${It(NN)}`), !1;
        const uN = VN.parent;
        if (!uN && 0 !== NN[KN]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${VN.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== VN.root && this._bindRoot(VN.root);
        const HN = uN?.[jN];
        if (!tN && HN?.isStreamCollection) return Mn(uN, this.id, VN.parentIndex), !0;
        const FN = NN.constructor[Symbol.metadata],
          fN = this.isVisible(VN);
        if (!this.iterable || !eN || fN && -1 !== this.items.indexOf(NN) || this.items.push(NN), this.markVisible(VN), eN && uN && this.addParentOf(VN, nN), !tN && VN.isStreamCollection) return !0;
        if (nN === ht && VN.isNew) return this._markSubtreeVisible(VN, nN), !1;
        let rN = this.changes.get(NN[KN]);
        void 0 === rN && (rN = new Map, this.changes.set(NN[KN], rN));
        let dN = !1;
        const LN = VN.encDescriptor.tags;
        if (VN.forEachChild(((NN, eN) => {
            const tN = LN[eN];
            if (void 0 !== tN) {
              if (!(tN === ht || nN !== ht && 0 !== (tN & nN))) return
            }
            this.add(NN.ref, nN, !1) && (dN = !0)
          })), nN !== ht) {
          this.addTag(VN, nN);
          const NN = FN?.[cN];
          if (void 0 !== NN)
            for (let eN = nN; eN > 0; eN &= eN - 1) NN[eN & -eN]?.forEach((NN => {
              VN.getChange(NN) !== ON.DELETE && rN.set(NN, ON.ADD)
            }))
        }
        if ((nN === ht || !fN) && (!VN.isNew || dN))
          if (VN.isArray && "string" !== typeof VN.refTarget[TN]) VN.refTarget.items.length > 0 && (rN.set(-1, ON.ADD), dN = !0);
          else {
            const NN = VN.encDescriptor.tags;
            VN.forEachLive((eN => {
              const tN = NN[eN];
              (void 0 === tN || tN === ht || nN !== ht && 0 !== (tN & nN)) && (rN.set(eN, ON.ADD), dN = !0)
            }))
          } return dN
      }
      _markSubtreeVisible(NN, nN) {
        const eN = NN.encDescriptor.tags;
        NN.forEachChild(((NN, tN) => {
          const ON = eN[tN];
          if (void 0 !== ON) {
            if (!(ON === ht || nN !== ht && 0 !== (ON & nN))) return
          }
          NN.isNew ? (this.markVisible(NN), this._markSubtreeVisible(NN, nN)) : this._add(NN.ref, nN, !1, !1)
        }))
      }
      addParentOf(NN, nN) {
        const eN = NN.parent[jN],
          tN = NN.parentIndex;
        this.isVisible(eN) || this.markVisible(eN);
        const VN = eN.parent?.[jN];
        if (VN && this.addParentOf(eN, nN), eN.hasFilteredFields && eN.getChange(tN) !== ON.DELETE) {
          let VN = this.changes.get(eN.ref[KN]);
          void 0 === VN && (VN = new Map, this.changes.set(eN.ref[KN], VN));
          const uN = eN.encDescriptor.tags[tN];
          void 0 !== uN && uN !== ht && 0 !== (uN & nN) && this.addTag(eN, nN), VN.set(eN.isArray ? NN : tN, ON.ADD)
        }
      }
      _touchAncestorsOf(NN) {
        let nN = NN.parent?.[jN];
        if (void 0 === nN) return;
        const eN = [];
        for (; void 0 !== nN;) {
          if (nN.hasFilteredFields) {
            const NN = nN.ref[KN];
            if (this.changes.has(NN)) break;
            eN.push(nN)
          }
          nN = nN.parent?.[jN]
        }
        for (let tN = eN.length - 1; tN >= 0; tN--) this.changes.set(eN[tN].ref[KN], new Map)
      }
      remove(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ht,
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = NN?.[jN];
        if (!tN) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${It(NN)}`), this;
        const VN = tN.parent?.[jN];
        if (VN?.isStreamCollection) return this.unmarkVisible(tN), this.iterable && !eN && Dt(this.items, this.items.indexOf(NN)),
          function(NN, nN, eN, tN, VN) {
            const uN = NN._stream;
            if (void 0 === uN) return !1;
            const KN = uN.pendingByView.get(nN);
            if (KN?.has(tN)) return KN.delete(tN), !1;
            const HN = uN.sentByView.get(nN);
            if (HN?.has(tN)) {
              HN.delete(tN);
              let NN = VN.get(eN);
              return void 0 === NN && (NN = new Map, VN.set(eN, NN)), NN.set(tN, ON.DELETE), !0
            }
          }(tN.parent, this.id, tN.parent[KN], tN.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(tN), this;
        if (tN.isStreamCollection) {
          this.unmarkVisible(tN), this.iterable && !eN && Dt(this.items, this.items.indexOf(NN));
          const nN = tN.ref,
            VN = nN._stream;
          if (void 0 !== VN) {
            VN.pendingByView.get(this.id)?.clear();
            const NN = VN.sentByView.get(this.id);
            if (void 0 !== NN && NN.size > 0) {
              const eN = nN[KN];
              let tN = this.changes.get(eN);
              void 0 === tN && (tN = new Map, this.changes.set(eN, tN));
              for (const nN of NN) tN.set(nN, ON.DELETE);
              NN.clear()
            }
          }
          return this
        }
        this.unmarkVisible(tN), this.iterable && !eN && Dt(this.items, this.items.indexOf(NN));
        const uN = tN.ref,
          HN = uN.constructor[Symbol.metadata],
          FN = uN[KN];
        this._touchAncestorsOf(tN);
        let fN = this.changes.get(FN);
        if (void 0 === fN && (fN = new Map, this.changes.set(FN, fN)), nN === ht) {
          const NN = tN.parent;
          if (NN && !zn.isValidInstance(NN) && tN.isFiltered) {
            const nN = VN.isArray ? tN : tN.parentIndex,
              eN = NN[KN];
            let uN = this.changes.get(eN);
            void 0 === uN ? (uN = new Map, this.changes.set(eN, uN)) : uN.get(nN) === ON.ADD && this._dropPendingEntries(tN), uN.set(nN, ON.DELETE), this._recursiveDeleteVisibleChangeTree(tN)
          } else HN?.[sN]?.forEach((NN => this._removeViewField(tN, fN, NN)))
        } else {
          const NN = HN?.[cN];
          if (void 0 !== NN)
            for (let eN = nN; eN > 0; eN &= eN - 1) NN[eN & -eN]?.forEach((NN => this._removeViewField(tN, fN, NN)))
        }
        return void 0 === nN ? this.removeAllTagsOnTree(tN) : this.removeTag(tN, nN), this
      }
      has(NN) {
        return this.isVisible(NN[jN])
      }
      hasTag(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ht;
        return this.hasTagOnTree(NN[jN], nN)
      }
      subscribe(NN, nN) {
        const eN = NN?.[jN];
        if (!eN) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${It(NN)}`), this;
        if (void 0 === this._root && void 0 !== eN.root && this._bindRoot(eN.root), void 0 !== nN)
          if (eN.isStreamCollection) {
            const eN = Gn(NN);
            null === nN ? eN.priorityByView?.delete(this.id) : (eN.priorityByView ??= new Map).set(this.id, nN)
          } else {
            const nN = NN?.constructor?.name ?? "collection",
              tN = eN.parent;
            if (void 0 === tN) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${nN} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const NN = tN?.constructor?.[Symbol.metadata]?.[eN.parentIndex]?.name,
                ON = NN ? `${tN.constructor.name}#${NN}` : nN;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${ON} is a ${nN}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(eN)) return this;
        const tN = void 0 !== eN.parent && !this.isVisible(eN);
        if (tN ? (this.addParentOf(eN, ht), this._add(NN, ht, !1, !1)) : this.markVisible(eN), this._setSubscribed(eN), eN.isStreamCollection) {
          const nN = NN;
          eN.forEachChild(((NN, eN) => {
            Mn(nN, this.id, eN)
          }))
        } else tN || eN.forEachChild((NN => {
          this.markVisible(NN)
        }));
        return this
      }
      unsubscribe(NN) {
        const nN = NN?.[jN];
        if (!nN) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${It(NN)}`), this;
        if (!this.isSubscribed(nN)) return this;
        this._clearSubscribed(nN);
        const eN = nN.ref[KN];
        if (nN.isStreamCollection) {
          const nN = NN._stream;
          if (void 0 !== nN) {
            nN.pendingByView.get(this.id)?.clear();
            const NN = nN.sentByView.get(this.id);
            if (void 0 !== NN && NN.size > 0) {
              let nN = this.changes.get(eN);
              void 0 === nN && (nN = new Map, this.changes.set(eN, nN));
              for (const eN of NN) nN.set(eN, ON.DELETE);
              NN.clear()
            }
          }
        } else {
          const NN = nN.isArray;
          let tN = this.changes.get(eN);
          nN.forEachChild(((nN, VN) => {
            void 0 === tN && (tN = new Map, this.changes.set(eN, tN)), tN.set(NN ? nN : VN, ON.DELETE), this.unmarkVisible(nN)
          }))
        }
        return this.unmarkVisible(nN), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let NN = 0, nN = this.items.length; NN < nN; NN++) this.remove(this.items[NN], ht, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(NN) {
        let nN = this.isVisible(NN);
        if (!nN && NN.isVisibilitySharedWithParent)
          if (this.isVisible(NN.parent[jN])) this.markVisible(NN), nN = !0;
          else
            for (let eN = NN.extraParents; void 0 !== eN; eN = eN.next) {
              const tN = eN.ref[jN];
              if (tN.isFiltered && this.isVisible(tN)) {
                this.markVisible(NN), nN = !0;
                break
              }
            }
        return nN
      }
      _recursiveDeleteVisibleChangeTree(NN) {
        NN.forEachChild((NN => {
          this.unmarkVisible(NN), this._recursiveDeleteVisibleChangeTree(NN)
        }))
      }
      _dropPendingEntries(NN) {
        this.changes.delete(NN.ref[KN]), NN.forEachChild((NN => this._dropPendingEntries(NN)))
      }
      _removeViewField(NN, nN, eN) {
        const tN = nN.get(eN) === ON.ADD;
        nN.set(eN, ON.DELETE);
        const VN = NN.ref[NN.encDescriptor.names[eN]],
          uN = VN?.[jN];
        uN && (this.unmarkVisible(uN), this._recursiveDeleteVisibleChangeTree(uN), tN && this._dropPendingEntries(uN))
      }
    }

    function kt(NN) {
      NN.structSwitchEmitted || (NN.shouldEmitSwitch && (NN.buffer[NN.it.offset++] = 255, nn.number(NN.buffer, NN.ref[KN], NN.it)), NN.structSwitchEmitted = !0)
    }

    function Ut(NN, nN) {
      xt(NN, nN, ON.ADD)
    }

    function Qt(NN, nN) {
      if (nN._fullSyncGen === NN.gen) return;
      nN._fullSyncGen = NN.gen;
      if (!NN.hasView || NN.view.isChangeTreeVisible(nN)) {
        const eN = nN.encDescriptor;
        NN.changeTree = nN, NN.ref = nN.ref, NN.encoder = eN.encoder, NN.filter = eN.filter, NN.metadata = eN.metadata, NN.treeIsFiltered = nN.isFiltered, NN.isSchema = eN.isSchema, NN.filterBitmask = eN.filterBitmask, NN.tags = eN.tags, NN.structSwitchEmitted = !1, NN.shouldEmitSwitch = NN.hasView || NN.it.offset > NN.initialOffset || nN !== NN.rootChangeTree, nN.isArray && nN.collDirty.size > 0 && (nN.flags |= 512), Ke(nN, NN, Ut)
      }
      Ye(nN, NN, lt)
    }

    function lt(NN, nN, eN) {
      Qt(NN, nN)
    }

    function xt(NN, nN, eN) {
      if (nN < 0) {
        if (NN.treeIsFiltered !== NN.emitFiltered) return;
        return kt(NN), void(NN.buffer[NN.it.offset++] = 255 & Math.abs(nN))
      }
      if ((NN.isSchema ? NN.treeIsFiltered || (nN < 32 ? 0 !== (NN.filterBitmask & 1 << nN) : void 0 !== NN.tags[nN]) : NN.treeIsFiltered) !== NN.emitFiltered) return;
      const tN = NN.isEncodeAll ? ON.ADD : eN;
      void 0 !== tN && (void 0 === NN.filter || NN.filter(NN.ref, nN, NN.view)) && (kt(NN), NN.encoder(NN.self, NN.buffer, NN.changeTree, nN, tN, NN.it, NN.isEncodeAll, NN.hasView, NN.metadata))
    }

    function Pt(NN, nN) {
      const eN = new Uint8Array(NN.length + nN.length);
      return eN.set(NN, 0), eN.set(nN, NN.length), eN
    }
    class Et {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Et.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(NN, nN) {
        this.context = Qn.cache(NN.constructor), this.root = nN ?? new Mt(this.context), this.setState(NN)
      }
      setState(NN) {
        this.state = NN, this.state[jN].setRoot(this.root)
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
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.offset;
        return this._encodeChannel(NN, nN, eN, tN, !1)
      }
      encodeUnreliable() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.offset;
        return this._encodeChannel(NN, nN, eN, tN, !0)
      }
      _encodeChannel(NN, nN, eN, tN, ON) {
        this.root.pendingFilterRefresh.length > 0 && Fe(this.root);
        const VN = void 0 !== nN,
          uN = this.state[jN],
          KN = this._encodeCtx;
        KN.self = this, KN.buffer = eN, KN.it = NN, KN.view = nN, KN.isEncodeAll = !1, KN.hasView = VN, KN.emitFiltered = VN;
        let HN = ON ? this.root.unreliableChanges : this.root.changes;
        for (; HN = HN.next;) {
          const eN = HN.changeTree;
          if (VN && !nN.isChangeTreeVisible(eN)) continue;
          const FN = ON ? eN.unreliableRecorder : eN;
          if (!FN || !FN.has()) continue;
          const fN = eN.encDescriptor;
          KN.changeTree = eN, KN.ref = eN.ref, KN.encoder = fN.encoder, KN.filter = fN.filter, KN.metadata = fN.metadata, KN.treeIsFiltered = eN.isFiltered, KN.isSchema = fN.isSchema, KN.filterBitmask = fN.filterBitmask, KN.tags = fN.tags, KN.structSwitchEmitted = !1, KN.isRootTree = eN === uN, KN.shouldEmitSwitch = VN || NN.offset > tN || !KN.isRootTree, FN.forEachWithCtx(KN, xt)
        }
        return ON || VN || !this._isStreamBroadcastMode || this._emitStreamBroadcast(eN, NN), NN.offset > eN.byteLength ? (eN = this._resizeBuffer(eN, NN.offset), NN.offset = tN, this._encodeChannel(NN, nN, eN, tN, ON)) : eN.subarray(0, NN.offset)
      }
      encodeFullSync(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : NN.offset;
        this.root.pendingFilterRefresh.length > 0 && Fe(this.root);
        const VN = void 0 !== tN,
          uN = this.state[jN],
          KN = this._encodeCtx;
        return KN.self = this, KN.buffer = nN, KN.it = NN, KN.view = tN, KN.isEncodeAll = !0, KN.hasView = VN, KN.emitFiltered = eN, KN.gen = ++this._fullSyncGen, KN.initialOffset = ON, KN.rootChangeTree = uN, Qt(KN, uN), NN.offset > nN.byteLength ? (nN = this._resizeBuffer(nN, NN.offset), NN.offset = ON, this.encodeFullSync(NN, nN, eN, tN, ON)) : nN.subarray(0, NN.offset)
      }
      _resizeBuffer(NN, nN) {
        const eN = Math.ceil(nN / Et.BUFFER_SIZE) * Et.BUFFER_SIZE,
          tN = new Uint8Array(eN);
        return tN.set(NN), NN === this.sharedBuffer && (this.sharedBuffer = tN), tN
      }
      encodeAll() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(NN, nN, !1)
      }
      encodeAllView(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ON = eN.offset;
        return tN = this.encodeFullSync(eN, tN, !0, NN, ON), Pt(tN.subarray(0, nN), tN.subarray(ON, eN.offset))
      }
      ensureCapacity(NN, nN) {
        if (nN + Et.BUFFER_SIZE <= NN.byteLength) return NN;
        const eN = Math.ceil((nN + Et.BUFFER_SIZE) / Et.BUFFER_SIZE) * Et.BUFFER_SIZE,
          tN = new Uint8Array(eN);
        return tN.set(NN.subarray(0, nN)), NN === this.sharedBuffer && (this.sharedBuffer = tN), tN
      }
      encodeView(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          VN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const uN = eN.offset;
        this._emitStreamPriority(NN);
        for (const HN of NN.changes.keys()) {
          const nN = NN.changes.get(HN),
            VN = this.root.changeTrees[HN];
          if (void 0 === VN) {
            NN.changes.delete(HN);
            continue
          }
          if (0 === nN.size) continue;
          const uN = VN.encDescriptor,
            FN = uN.encoder,
            fN = uN.metadata,
            rN = VN.ref,
            LN = VN.refTarget;
          tN = this.ensureCapacity(tN, eN.offset), tN[eN.offset++] = 255, nn.number(tN, rN[KN], eN);
          for (const [HN, BN] of nN) {
            let nN;
            if (-1 === HN) {
              const NN = LN.tmpItems,
                nN = LN.deletedIndexes;
              for (let uN = 0; uN < NN.length; uN++) void 0 !== NN[uN] && !0 !== nN[uN] && FN(this, tN, VN, uN, ON.ADD, eN, !1, !0, fN);
              continue
            }
            if ("number" === typeof HN) nN = HN;
            else {
              const eN = HN.indexInParent(rN);
              if (void 0 === eN) continue;
              if (nN = eN, BN === ON.ADD && VN.getChange(nN) === ON.DELETE) {
                NN.changes.delete(HN.ref[KN]);
                continue
              }
            }
            FN(this, tN, VN, nN, void 0 !== LN[dN](nN) && BN || ON.DELETE, eN, !1, !0, fN)
          }
        }
        return NN.changes.clear(), tN = this.encode(eN, NN, tN), VN ? Pt(tN.subarray(0, nN), tN.subarray(uN, eN.offset)) : tN.subarray(uN, eN.offset)
      }
      encodeUnreliableView(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ON = eN.offset;
        return tN = this.encodeUnreliable(eN, NN, tN, ON), Pt(tN.subarray(0, nN), tN.subarray(ON, eN.offset))
      }
      _emitStreamBroadcast(NN, nN) {
        const eN = this.root.streamTrees;
        for (const tN of eN) {
          const eN = tN,
            VN = eN[jN],
            uN = eN[KN];
          if (void 0 === uN) continue;
          const HN = eN._stream,
            FN = HN.broadcastDeletes,
            fN = HN.broadcastPending,
            rN = HN.sentBroadcast,
            LN = FN.size > 0,
            BN = fN.size > 0,
            TN = VN.encDescriptor,
            hN = TN.encoder,
            RN = TN.metadata;
          if (LN || BN) {
            if (NN[nN.offset++] = 255, nn.number(NN, uN, nN), LN) {
              for (const eN of FN) hN(this, NN, VN, eN, ON.DELETE, nN, !1, !1, RN);
              FN.clear()
            }
            const tN = HN.maxPerTick,
              BN = [];
            let TN = 0;
            const XN = [];
            for (const uN of fN) {
              if (TN >= tN) break;
              const KN = eN[dN](uN);
              void 0 !== KN ? (hN(this, NN, VN, uN, ON.ADD, nN, !1, !1, RN), rN.add(uN), BN.push(KN), XN.push(uN), TN++) : XN.push(uN)
            }
            for (const NN of XN) fN.delete(NN);
            for (const eN of BN) {
              const tN = eN[jN];
              if (void 0 === tN) continue;
              const VN = eN[KN];
              if (void 0 === VN) continue;
              NN[nN.offset++] = 255, nn.number(NN, VN, nN);
              const uN = tN.encDescriptor,
                HN = uN.encoder,
                FN = uN.metadata;
              tN.forEachLive((eN => {
                zn.hasUnreliableAtIndex(FN, eN) || HN(this, NN, tN, eN, ON.ADD, nN, !1, !1, FN)
              }))
            }
          }
          for (const tN of rN) {
            const ON = eN[dN](tN);
            if (void 0 === ON) continue;
            const VN = ON[jN];
            if (void 0 === VN || !VN.has()) continue;
            const uN = ON[KN];
            if (void 0 === uN) continue;
            NN[nN.offset++] = 255, nn.number(NN, uN, nN);
            const HN = VN.encDescriptor,
              FN = HN.encoder,
              fN = HN.metadata;
            VN.forEach(((eN, tN) => {
              eN < 0 || zn.hasUnreliableAtIndex(fN, eN) || FN(this, NN, VN, eN, tN, nN, !1, !1, fN)
            }))
          }
        }
      }
      _emitStreamPriority(NN) {
        const nN = this.root.streamTrees;
        if (0 === nN.size) return;
        const eN = NN.id;
        for (const tN of nN) {
          const nN = tN,
            VN = nN._stream,
            uN = VN.pendingByView.get(eN);
          if (void 0 === uN || 0 === uN.size) continue;
          const HN = VN.priorityByView?.get(eN),
            FN = void 0 !== HN,
            fN = VN.priority,
            rN = VN.maxPerTick,
            LN = [],
            BN = [];
          if (FN || void 0 !== fN) {
            const eN = [],
              tN = [];
            let ON = 0;
            for (const VN of uN) {
              const uN = nN[dN](VN);
              if (void 0 === uN) {
                BN.push(VN);
                continue
              }
              const KN = FN ? HN(uN) : fN(NN, uN);
              if (ON < rN) {
                let NN = ON++;
                for (; NN > 0 && tN[NN - 1] < KN;) tN[NN] = tN[NN - 1], eN[NN] = eN[NN - 1], NN--;
                tN[NN] = KN, eN[NN] = VN
              } else if (KN > tN[rN - 1]) {
                let NN = rN - 1;
                for (; NN > 0 && tN[NN - 1] < KN;) tN[NN] = tN[NN - 1], eN[NN] = eN[NN - 1], NN--;
                tN[NN] = KN, eN[NN] = VN
              }
            }
            for (let NN = 0; NN < ON; NN++) LN.push(eN[NN])
          } else
            for (const NN of uN) {
              if (LN.length >= rN) break;
              LN.push(NN)
            }
          for (const NN of BN) uN.delete(NN);
          const TN = LN.length;
          let hN = VN.sentByView.get(eN);
          void 0 === hN && (hN = new Set, VN.sentByView.set(eN, hN));
          for (let eN = 0; eN < TN; eN++) {
            const tN = LN[eN],
              VN = nN[dN](tN);
            if (void 0 === VN) {
              uN.delete(tN);
              continue
            }
            NN._addImmediate(VN);
            const HN = VN[jN];
            if (void 0 !== HN) {
              const nN = VN[KN];
              let eN = NN.changes.get(nN);
              void 0 === eN && (eN = new Map, NN.changes.set(nN, eN));
              const tN = HN.metadata;
              HN.forEachLive((NN => {
                zn.hasUnreliableAtIndex(tN, NN) || eN.set(NN, ON.ADD)
              }))
            }
            uN.delete(tN), hN.add(tN)
          }
        }
      }
      discardChanges() {
        const NN = this.root.changes;
        let nN = NN.next;
        const eN = this.root;
        for (; nN;) {
          const NN = nN.next;
          nN.changeTree.endEncode(), eN.releaseNode(nN), nN = NN
        }
        NN.next = void 0, NN.tail = void 0
      }
      discardUnreliableChanges() {
        const NN = this.root.unreliableChanges;
        let nN = NN.next;
        const eN = this.root;
        for (; nN;) {
          const NN = nN.next;
          nN.changeTree.endEncodeUnreliable(), eN.releaseNode(nN), nN = NN
        }
        NN.next = void 0, NN.tail = void 0
      }
      tryEncodeTypeId(NN, nN, eN, tN) {
        const ON = this.context.getTypeId(nN),
          VN = this.context.getTypeId(eN);
        void 0 !== VN ? ON !== VN && (NN[tN.offset++] = 213, nn.number(NN, VN, tN)) : console.warn(`@colyseus/schema WARNING: Class "${eN.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const NN = this.root;
        if (0 === NN.streamTrees.size) return !1;
        const nN = 0 === NN.activeViews.size;
        for (const eN of NN.streamTrees)
          if (nN ? Cn(eN) : yn(eN, NN)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class mt extends Error {
      constructor(NN) {
        super(NN), this.name = "DecodingWarning"
      }
    }
    const Wt = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class zt {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(NN, nN) {
        let eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(NN, nN), void 0 === nN[KN] ? (Wt.value = NN, Object.defineProperty(nN, KN, Wt)) : nN[KN] !== NN && (nN[KN] = NN), eN && (this.refCount[NN] = (this.refCount[NN] || 0) + 1), this.deletedRefs.has(NN) && this.deletedRefs.delete(NN)
      }
      removeRef(NN) {
        const nN = this.refCount[NN];
        if (void 0 !== nN)
          if (0 !== nN)(this.refCount[NN] = nN - 1) <= 0 && this.deletedRefs.add(NN);
          else try {
            const nN = this.refs.get(NN);
            throw new mt(`trying to remove refId '${NN}' with 0 refCount (${nN.constructor.name}: ${JSON.stringify(nN)})`)
          } catch (FO) {
            console.warn(FO)
          } else try {
            throw new mt("trying to remove refId that doesn't exist: " + NN)
          } catch (FO) {
            console.warn(FO)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((NN => {
          if (this.refCount[NN] > 0) return;
          const nN = this.refs.get(NN),
            eN = nN.constructor[Symbol.metadata];
          if (null != eN)
            for (const tN in eN) {
              const NN = nN[eN[tN].name];
              if ("object" === typeof NN && NN) {
                const nN = NN[KN];
                void 0 === nN || this.deletedRefs.has(nN) || this.removeRef(nN)
              }
            } else "function" === typeof nN[TN] && Array.from(nN.values()).forEach((NN => {
              const nN = NN[KN];
              void 0 === nN || this.deletedRefs.has(nN) || this.removeRef(nN)
            }));
          this.refs.delete(NN), delete this.refCount[NN], delete this.callbacks[NN]
        })), this.deletedRefs.clear()
      }
      addCallback(NN, nN, eN) {
        if (void 0 === NN) {
          const NN = "number" === typeof nN ? ON[nN] : nN;
          throw new Error(`Can't addCallback on '${NN}' (refId is undefined)`)
        }
        return this.callbacks[NN] || (this.callbacks[NN] = {}), this.callbacks[NN][nN] || (this.callbacks[NN][nN] = []), this.callbacks[NN][nN].push(eN), () => this.removeCallback(NN, nN, eN)
      }
      removeCallback(NN, nN, eN) {
        const tN = this.callbacks?.[NN]?.[nN]?.indexOf(eN);
        void 0 !== tN && -1 !== tN && Dt(this.callbacks[NN][nN], tN)
      }
    }
    class qt {
      context;
      state;
      root;
      currentRefId = 0;
      sE;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(NN, nN) {
        this.setState(NN), this.context = nN || new Qn(NN.constructor)
      }
      setState(NN) {
        this.state = NN, this.root = new zt, this.root.addRef(0, NN)
      }
      decode(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const ON = void 0 !== this.sE ? [] : null,
          VN = this.root,
          uN = NN.byteLength;
        let KN = eN.constructor[fN];
        for (this.currentRefId = 0; nN.offset < uN;) {
          if (NN[nN.offset] == tN) {
            nN.offset++, eN[YN]?.();
            const tN = Xn.number(NN, nN),
              ON = VN.refs.get(tN);
            ON ? (eN = ON, KN = eN.constructor[fN], this.currentRefId = tN) : (console.error(`"refId" not found: ${tN}`, {
              previousRef: eN,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(NN, nN, uN));
            continue
          } - 1 !== KN(this, NN, nN, eN, ON) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(NN, nN, uN))
        }
        return eN[YN]?.(), null !== this.resyncVisited && function(NN, nN) {
          NN.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : le(NN, NN.state, new Set, nN)
        }(this, ON), null !== ON && this.sE?.(ON), VN.garbageCollectDeletedRefs(), ON
      }
      decodeResync(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(NN, nN)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(NN, nN, eN) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const ON = {
          offset: nN.offset
        };
        for (; nN.offset < eN && (NN[nN.offset] !== tN || (ON.offset = nN.offset + 1, !this.root.refs.has(Xn.number(NN, ON))));) nN.offset++
      }
      getInstanceType(NN, nN, eN) {
        let tN;
        if (213 === NN[nN.offset]) {
          nN.offset++;
          const eN = Xn.number(NN, nN);
          tN = this.context.get(eN)
        }
        return tN || eN
      }
      createInstanceOfType(NN) {
        return NN.initializeForDecoder()
      }
      removeChildRefs(NN, nN) {
        const eN = "string" !== typeof NN[TN],
          tN = NN[KN];
        NN.forEach(((VN, uN) => {
          nN?.push({
            ref: NN,
            refId: tN,
            op: ON.DELETE,
            field: uN,
            value: void 0,
            previousValue: VN
          }), eN && this.root.removeRef(VN[KN])
        }))
      }
    }
    const At = ct({
        min: Tt.float64(),
        max: Tt.float64(),
        bits: Tt.uint8(),
        mode: Tt.uint8()
      }, "QuantizedDescriptor"),
      NO = ct({
        name: Tt.string(),
        type: Tt.string(),
        referencedType: Tt.number(),
        childPrimitive: Tt.string(),
        quantized: Tt.ref(At).optional()
      }, "ReflectionField"),
      nO = ct({
        id: Tt.number(),
        extendsId: Tt.number(),
        fields: Tt.array(NO)
      }, "ReflectionType"),
      eO = ct({
        types: Tt.array(nO),
        rootType: Tt.number()
      }, "Reflection");

    function tO(NN) {
      const nN = NN.root,
        eN = nN.callbacks,
        tN = new WeakMap;
      let VN;

      function uN(NN, eN) {
        let FN = eN.instance?.constructor[Symbol.metadata] || NN,
          fN = eN.instance && "function" === typeof eN.instance.forEach || NN && !yt.is(NN);
        if (FN && !fN) {
          const NN = function(NN, ON, uN, HN) {
            return HN && void 0 !== eN.instance[ON] && !tN.has(VN) && uN(eN.instance[ON], void 0), nN.addCallback(NN[KN], ON, uN)
          };
          return new Proxy({
            listen: function(nN, ON) {
              let uN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (eN.instance) return NN(eN.instance, nN, ON, uN);
              {
                let KN = () => {};
                return eN.onInstanceAvailable(((eN, HN) => {
                  KN = NN(eN, nN, ON, uN && HN && !tN.has(VN))
                })), () => KN()
              }
            },
            onChange: function(NN) {
              return nN.addCallback(eN.instance[KN], ON.REPLACE, NN)
            },
            bindTo: function(NN, tN) {
              return tN || (tN = Object.keys(FN).map((NN => FN[NN].name))), nN.addCallback(eN.instance[KN], ON.REPLACE, (() => {
                tN.forEach((nN => NN[nN] = eN.instance[nN]))
              }))
            }
          }, {
            get(NN, nN) {
              const tN = FN[FN[nN]];
              if (tN) {
                const NN = eN.instance?.[nN],
                  ON = tN => {
                    const ON = HN(eN.instance).listen(nN, ((NN, nN) => {
                      tN(NN, !1), ON?.()
                    }), !1);
                    void 0 !== NN?.[KN] && tN(NN, !0)
                  };
                return uN(tN.type, {
                  instance: void 0 !== NN?.[KN] && NN,
                  parentInstance: eN.instance,
                  onInstanceAvailable: ON
                })
              }
              return NN[nN]
            },
            has: (NN, nN) => void 0 !== FN[nN],
            set(NN, nN, eN) {
              throw new Error("not allowed")
            },
            deleteProperty(NN, nN) {
              throw new Error("not allowed")
            }
          })
        } {
          const NN = function(NN, eN, uN) {
              return uN && NN.forEach(((NN, nN) => eN(NN, nN))), nN.addCallback(NN[KN], ON.ADD, ((NN, nN) => {
                tN.set(eN, !0), VN = eN, eN(NN, nN), tN.delete(eN), VN = void 0
              }))
            },
            uN = function(NN, eN) {
              return nN.addCallback(NN[KN], ON.DELETE, eN)
            },
            HN = function(NN, eN) {
              return nN.addCallback(NN[KN], ON.REPLACE, eN)
            };
          return new Proxy({
            sG: function(nN) {
              let ON = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (eN.instance) return NN(eN.instance, nN, ON && !tN.has(VN));
              if (eN.onInstanceAvailable) {
                let uN = () => {};
                return eN.onInstanceAvailable(((eN, KN) => {
                  uN = NN(eN, nN, ON && KN && !tN.has(VN))
                })), () => uN()
              }
            },
            FQ: function(NN) {
              if (eN.instance) return uN(eN.instance, NN);
              if (eN.onInstanceAvailable) {
                let nN = () => {};
                return eN.onInstanceAvailable((eN => {
                  nN = uN(eN, NN)
                })), () => nN()
              }
            },
            onChange: function(NN) {
              if (eN.instance) return HN(eN.instance, NN);
              if (eN.onInstanceAvailable) {
                let nN = () => {};
                return eN.onInstanceAvailable((eN => {
                  nN = HN(eN, NN)
                })), () => nN()
              }
            }
          }, {
            get(NN, nN) {
              if (!NN[nN]) throw new Error(`Can't access '${nN}' through callback proxy. access the instance directly.`);
              return NN[nN]
            },
            has: (NN, nN) => void 0 !== NN[nN],
            set(NN, nN, eN) {
              throw new Error("not allowed")
            },
            deleteProperty(NN, nN) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function HN(NN) {
        return uN(void 0, {
          instance: NN
        })
      }
      return NN.sE = function(NN) {
        const nN = new Set;
        for (let tN = 0, VN = NN.length; tN < VN; tN++) {
          const VN = NN[tN],
            uN = VN.refId,
            HN = VN.ref,
            FN = eN[uN];
          if (FN) {
            if ((VN.op & ON.DELETE) === ON.DELETE && yt.isSchema(VN.previousValue)) {
              const NN = eN[VN.previousValue[KN]]?.[ON.DELETE];
              for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN]()
            }
            if (yt.isSchema(HN)) {
              if (!nN.has(uN)) {
                const NN = FN?.[ON.REPLACE];
                for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN]()
              }
              if (FN.hasOwnProperty(VN.field)) {
                const NN = FN[VN.field];
                for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN](VN.value, VN.previousValue)
              }
            } else {
              if ((VN.op & ON.DELETE) === ON.DELETE) {
                if (void 0 !== VN.previousValue) {
                  const NN = FN[ON.DELETE];
                  for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN](VN.previousValue, VN.dynamicIndex ?? VN.field)
                }
                if ((VN.op & ON.ADD) === ON.ADD) {
                  const NN = FN[ON.ADD];
                  for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN](VN.value, VN.dynamicIndex ?? VN.field)
                }
              } else if ((VN.op & ON.ADD) === ON.ADD && VN.previousValue !== VN.value) {
                const NN = FN[ON.ADD];
                for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN](VN.value, VN.dynamicIndex ?? VN.field)
              }
              if (VN.value !== VN.previousValue && (void 0 !== VN.value || void 0 !== VN.previousValue)) {
                const NN = FN[ON.REPLACE];
                for (let nN = NN?.length - 1; nN >= 0; nN--) NN[nN](VN.value, VN.dynamicIndex ?? VN.field)
              }
            }
            nN.add(uN)
          }
        }
      }, HN
    }

    function OO(NN, nN) {
      NN.sE = nN
    }
    eO.encode = function(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const eN = NN.context,
        tN = new eO,
        ON = new Et(tN),
        VN = eN.schemas.get(NN.state.constructor);
      VN > 0 && (tN.rootType = VN);
      const uN = new Set,
        KN = {},
        HN = NN => {
          if (void 0 === NN.extendsId || uN.has(NN.extendsId)) {
            uN.add(NN.id), tN.types.push(NN);
            const nN = KN[NN.id];
            void 0 !== nN && (delete KN[NN.id], nN.forEach((NN => HN(NN))))
          } else void 0 === KN[NN.extendsId] && (KN[NN.extendsId] = []), KN[NN.extendsId].push(NN)
        };
      eN.schemas.forEach(((NN, nN) => {
        const tN = new nO;
        tN.id = Number(NN);
        const ON = Object.getPrototypeOf(nN);
        ON !== yt && (tN.extendsId = eN.schemas.get(ON));
        const VN = nN[Symbol.metadata];
        if (VN !== ON[Symbol.metadata]) {
          const NN = VN[bN] ?? -1;
          for (let nN = 0; nN <= NN; nN++) {
            const NN = VN[nN];
            if (void 0 === NN) continue;
            const ON = NN.name;
            if (!Object.prototype.hasOwnProperty.call(VN, ON)) continue;
            const uN = new NO;
            let KN;
            if (uN.name = ON, "string" === typeof NN.type) KN = NN.type;
            else if (In(NN.type)) {
              const nN = NN.type.quantized;
              KN = "quantized";
              const eN = new At;
              eN.min = nN.min, eN.max = nN.max, eN.bits = nN.bits, eN.mode = nN.wrap ? 1 : 0, uN.quantized = eN
            } else {
              let nN;
              yt.is(NN.type) ? (KN = "ref", nN = NN.type) : (KN = Object.keys(NN.type)[0], "string" === typeof NN.type[KN] ? uN.childPrimitive = NN.type[KN] : nN = NN.type[KN]), uN.referencedType = nN ? eN.getTypeId(nN) : -1
            }
            uN.type = KN, tN.fields.push(uN)
          }
        }
        HN(tN)
      }));
      for (const FN in KN) KN[FN].forEach((NN => tN.types.push(NN)));
      return ON.encodeAll(nN).slice(0, nN.offset)
    }, eO.decode = function(NN, nN) {
      const eN = new eO;
      new qt(eN).decode(NN, nN);
      const tN = new Qn;
      eN.types.forEach((NN => {
        const nN = tN.get(NN.extendsId) ?? yt,
          eN = class extends nN {};
        Qn.register(eN), tN.add(eN, NN.id)
      }), {});
      eN.types.forEach((NN => {
        const nN = tN.get(NN.id),
          ON = zn.initialize(nN),
          VN = [];
        let uN = NN;
        do {
          VN.push(uN), uN = eN.types.find((NN => NN.id === uN.extendsId))
        } while (uN);
        let KN = 0;
        VN.reverse().forEach((NN => {
          ((NN, nN, eN) => {
            nN.fields.forEach(((nN, ON) => {
              const VN = eN + ON;
              if (void 0 !== nN.quantized) {
                const eN = nN.quantized;
                zn.addField(NN, VN, nN.name, {
                  quantized: vn({
                    min: eN.min,
                    max: eN.max,
                    bits: eN.bits,
                    mode: 1 === eN.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== nN.referencedType) {
                const eN = nN.type,
                  ON = tN.get(nN.referencedType) ?? nN.childPrimitive;
                "ref" === eN ? zn.addField(NN, VN, nN.name, ON) : zn.addField(NN, VN, nN.name, {
                  [eN]: ON
                })
              } else zn.addField(NN, VN, nN.name, nN.type)
            }))
          })(ON, NN, KN), KN += NN.fields.length
        }))
      }));
      const ON = new(tN.get(eN.rootType || 0));
      return new qt(ON, tN)
    }, eO.makeEncodable = function(NN) {
      const nN = NN[Symbol.metadata];
      if (!nN) return NN;
      const eN = nN[bN];
      if (void 0 === eN) return NN;
      for (let tN = 0; tN <= eN; tN++) {
        const eN = nN[tN];
        eN && zn.defineField(NN, nN, tN, eN.name, eN.type)
      }
      return Object.prototype.hasOwnProperty.call(NN, wN) && delete NN[wN], NN
    };
    class VO {
      gr;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(NN) {
        this.gr = NN, this.gr.sE = this.sE.bind(this)
      }
      get callbacks() {
        return this.gr.root.callbacks
      }
      get state() {
        return this.gr.state
      }
      addCallback(NN, nN, eN) {
        return this.gr.root.addCallback(NN, nN, eN)
      }
      addCallbackOrWaitCollectionAvailable(NN, nN, eN, tN) {
        let VN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          uN = () => {};
        const HN = () => uN(),
          FN = NN[nN];
        if (FN && void 0 !== FN[KN]) return VN = VN && !1 === this.isTriggering, eN === ON.ADD && VN && FN.forEach(((NN, nN) => {
          tN(NN, nN)
        })), this.addCallback(FN[KN], eN, tN);
        {
          let ON;
          return ON = this.addCallback(NN[KN], nN, ((NN, nN) => {
            null !== NN && void 0 !== NN && (ON(), uN = this.addCallback(NN[KN], eN, tN))
          })), uN = ON, HN
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(NN, nN, eN) {
        let tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        tN = tN && !1 === this.isTriggering;
        const ON = NN[nN];
        return tN && null !== ON && void 0 !== ON && eN(ON, void 0), this.addCallback(NN[KN], nN, eN)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const NN = arguments.length <= 0 ? void 0 : arguments[0],
            nN = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(NN[KN], ON.REPLACE, nN)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ON.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ON.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      sG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ON.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ON.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      FQ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ON.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ON.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(NN, nN, eN) {
        let tN = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const VN = NN.constructor[Symbol.metadata];
        eN || (eN = Object.keys(VN).filter((NN => !isNaN(Number(NN)))).map((NN => VN[NN].name)));
        const uN = () => {
          for (const tN of eN) {
            const eN = NN[tN];
            void 0 !== eN && (nN[tN] = eN)
          }
        };
        return tN && uN(), this.addCallback(NN[KN], ON.REPLACE, uN)
      }
      sE(NN) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let nN = 0, eN = NN.length; nN < eN; nN++) {
          const eN = NN[nN],
            tN = eN.refId,
            VN = eN.ref,
            uN = this.callbacks[tN];
          if (uN) {
            if ((eN.op & ON.DELETE) === ON.DELETE && yt.isSchema(eN.previousValue)) {
              const NN = eN.previousValue[KN],
                nN = this.callbacks[NN]?.[ON.DELETE];
              if (nN)
                for (let eN = nN.length - 1; eN >= 0; eN--) try {
                  nN[eN]()
                } catch (FO) {
                  console.error(FO)
                }
            }
            if (yt.isSchema(VN)) {
              if (!this.uniqueRefIds.has(tN)) {
                const NN = uN[ON.REPLACE];
                if (NN)
                  for (let nN = NN.length - 1; nN >= 0; nN--) try {
                    NN[nN]()
                  } catch (FO) {
                    console.error(FO)
                  }
              }
              const NN = uN[eN.field];
              if (NN)
                for (let nN = NN.length - 1; nN >= 0; nN--) try {
                  NN[nN](eN.value, eN.previousValue)
                } catch (FO) {
                  console.error(FO)
                }
            } else {
              const NN = eN.dynamicIndex ?? eN.field;
              if ((eN.op & ON.DELETE) === ON.DELETE) {
                if (void 0 !== eN.previousValue) {
                  const nN = uN[ON.DELETE];
                  if (nN)
                    for (let tN = nN.length - 1; tN >= 0; tN--) try {
                      nN[tN](eN.previousValue, NN)
                    } catch (FO) {
                      console.error(FO)
                    }
                }
                if ((eN.op & ON.ADD) === ON.ADD) {
                  const nN = uN[ON.ADD];
                  if (nN)
                    for (let tN = nN.length - 1; tN >= 0; tN--) try {
                      nN[tN](eN.value, NN)
                    } catch (FO) {
                      console.error(FO)
                    }
                }
              } else if ((eN.op & ON.ADD) === ON.ADD && eN.previousValue !== eN.value) {
                const nN = uN[ON.ADD];
                if (nN)
                  for (let tN = nN.length - 1; tN >= 0; tN--) try {
                    nN[tN](eN.value, NN)
                  } catch (FO) {
                    console.error(FO)
                  }
              }
              if (eN.value !== eN.previousValue) {
                const nN = uN[ON.REPLACE];
                if (nN)
                  for (let tN = nN.length - 1; tN >= 0; tN--) try {
                    nN[tN](NN, eN.value)
                  } catch (FO) {
                    console.error(FO)
                  }
              }
            }
            this.uniqueRefIds.add(tN)
          }
        }
        this.isTriggering = !1
      }
    }
    const uO = {
      get(NN) {
        if (NN instanceof qt) return new VO(NN);
        if ("gr" in NN.lX) return new VO(NN.lX.gr);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(NN) {
        if (NN instanceof qt) return tO(NN);
        if ("gr" in NN.lX) return tO(NN.lX.gr);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (NN, nN) => OO(NN, nN)
    };
    class KO {
      _free = [];
      _factory;
      _maxSize;
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = NN, this._maxSize = nN.maxSize ?? 1 / 0;
        const eN = nN.preallocate ?? 0;
        for (let tN = 0; tN < eN; tN++) this._free.push(NN())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(NN) {
        yt.reset(NN), this._free.length < this._maxSize && this._free.push(NN)
      }
      get size() {
        return this._free.length
      }
    }

    function HO(NN) {
      return new KO((() => new NN), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Jn("map", {
      constructor: Kt
    }), Jn("array", {
      constructor: Vt
    }), Jn("set", {
      constructor: Ft
    }), Jn("collection", {
      constructor: Ht
    })
  },
  12009: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      __addDisposableResource: () => pN,
      __assign: () => VN,
      __asyncDelegator: () => ZN,
      __asyncGenerator: () => wN,
      __asyncValues: () => bN,
      __await: () => iN,
      __awaiter: () => BN,
      __classPrivateFieldGet: () => CN,
      __classPrivateFieldIn: () => DN,
      __classPrivateFieldSet: () => MN,
      __createBinding: () => TN,
      __decorate: () => KN,
      __disposeResources: () => IN,
      __esDecorate: () => FN,
      __exportStar: () => hN,
      __extends: () => ON,
      __generator: () => jN,
      __importDefault: () => yN,
      __importStar: () => oN,
      __makeTemplateObject: () => GN,
      __metadata: () => LN,
      __param: () => HN,
      __propKey: () => rN,
      __read: () => XN,
      __rest: () => uN,
      __rewriteRelativeImportExtension: () => SN,
      __runInitializers: () => fN,
      __setFunctionName: () => dN,
      __spread: () => YN,
      __spreadArray: () => JN,
      __spreadArrays: () => gN,
      __values: () => RN,
      default: () => kN
    });
    var tN = function(NN, nN) {
      return tN = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(NN, nN) {
        NN.__proto__ = nN
      } || function(NN, nN) {
        for (var eN in nN) Object.prototype.hasOwnProperty.call(nN, eN) && (NN[eN] = nN[eN])
      }, tN(NN, nN)
    };

    function ON(NN, nN) {
      if ("function" !== typeof nN && null !== nN) throw new TypeError("Class extends value " + String(nN) + " is not a constructor or null");

      function eN() {
        this.constructor = NN
      }
      tN(NN, nN), NN.prototype = null === nN ? Object.create(nN) : (eN.prototype = nN.prototype, new eN)
    }
    var VN = function() {
      return VN = Object.assign || function(NN) {
        for (var nN, eN = 1, tN = arguments.length; eN < tN; eN++)
          for (var ON in nN = arguments[eN]) Object.prototype.hasOwnProperty.call(nN, ON) && (NN[ON] = nN[ON]);
        return NN
      }, VN.apply(this, arguments)
    };

    function uN(NN, nN) {
      var eN = {};
      for (var tN in NN) Object.prototype.hasOwnProperty.call(NN, tN) && nN.indexOf(tN) < 0 && (eN[tN] = NN[tN]);
      if (null != NN && "function" === typeof Object.getOwnPropertySymbols) {
        var ON = 0;
        for (tN = Object.getOwnPropertySymbols(NN); ON < tN.length; ON++) nN.indexOf(tN[ON]) < 0 && Object.prototype.propertyIsEnumerable.call(NN, tN[ON]) && (eN[tN[ON]] = NN[tN[ON]])
      }
      return eN
    }

    function KN(NN, nN, eN, tN) {
      var ON, VN = arguments.length,
        uN = VN < 3 ? nN : null === tN ? tN = Object.getOwnPropertyDescriptor(nN, eN) : tN;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) uN = Reflect.decorate(NN, nN, eN, tN);
      else
        for (var KN = NN.length - 1; KN >= 0; KN--)(ON = NN[KN]) && (uN = (VN < 3 ? ON(uN) : VN > 3 ? ON(nN, eN, uN) : ON(nN, eN)) || uN);
      return VN > 3 && uN && Object.defineProperty(nN, eN, uN), uN
    }

    function HN(NN, nN) {
      return function(eN, tN) {
        nN(eN, tN, NN)
      }
    }

    function FN(NN, nN, eN, tN, ON, VN) {
      function uN(NN) {
        if (void 0 !== NN && "function" !== typeof NN) throw new TypeError("Function expected");
        return NN
      }
      for (var KN, HN = tN.kind, FN = "getter" === HN ? "get" : "setter" === HN ? "set" : "value", fN = !nN && NN ? tN.static ? NN : NN.prototype : null, rN = nN || (fN ? Object.getOwnPropertyDescriptor(fN, tN.name) : {}), dN = !1, LN = eN.length - 1; LN >= 0; LN--) {
        var BN = {};
        for (var jN in tN) BN[jN] = "access" === jN ? {} : tN[jN];
        for (var jN in tN.access) BN.access[jN] = tN.access[jN];
        BN.addInitializer = function(NN) {
          if (dN) throw new TypeError("Cannot add initializers after decoration has completed");
          VN.push(uN(NN || null))
        };
        var TN = (0, eN[LN])("accessor" === HN ? {
          get: rN.get,
          set: rN.set
        } : rN[FN], BN);
        if ("accessor" === HN) {
          if (void 0 === TN) continue;
          if (null === TN || "object" !== typeof TN) throw new TypeError("Object expected");
          (KN = uN(TN.get)) && (rN.get = KN), (KN = uN(TN.set)) && (rN.set = KN), (KN = uN(TN.init)) && ON.unshift(KN)
        } else(KN = uN(TN)) && ("field" === HN ? ON.unshift(KN) : rN[FN] = KN)
      }
      fN && Object.defineProperty(fN, tN.name, rN), dN = !0
    }

    function fN(NN, nN, eN) {
      for (var tN = arguments.length > 2, ON = 0; ON < nN.length; ON++) eN = tN ? nN[ON].call(NN, eN) : nN[ON].call(NN);
      return tN ? eN : void 0
    }

    function rN(NN) {
      return "symbol" === typeof NN ? NN : "".concat(NN)
    }

    function dN(NN, nN, eN) {
      return "symbol" === typeof nN && (nN = nN.description ? "[".concat(nN.description, "]") : ""), Object.defineProperty(NN, "name", {
        configurable: !0,
        value: eN ? "".concat(eN, " ", nN) : nN
      })
    }

    function LN(NN, nN) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(NN, nN)
    }

    function BN(NN, nN, eN, tN) {
      return new(eN || (eN = Promise))((function(ON, VN) {
        function uN(NN) {
          try {
            HN(tN.next(NN))
          } catch (nN) {
            VN(nN)
          }
        }

        function KN(NN) {
          try {
            HN(tN.throw(NN))
          } catch (nN) {
            VN(nN)
          }
        }

        function HN(NN) {
          var nN;
          NN.done ? ON(NN.value) : (nN = NN.value, nN instanceof eN ? nN : new eN((function(NN) {
            NN(nN)
          }))).then(uN, KN)
        }
        HN((tN = tN.apply(NN, nN || [])).next())
      }))
    }

    function jN(NN, nN) {
      var eN, tN, ON, VN = {
          label: 0,
          sent: function() {
            if (1 & ON[0]) throw ON[1];
            return ON[1]
          },
          trys: [],
          ops: []
        },
        uN = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return uN.next = KN(0), uN.throw = KN(1), uN.return = KN(2), "function" === typeof Symbol && (uN[Symbol.iterator] = function() {
        return this
      }), uN;

      function KN(KN) {
        return function(HN) {
          return function(KN) {
            if (eN) throw new TypeError("Generator is already executing.");
            for (; uN && (uN = 0, KN[0] && (VN = 0)), VN;) try {
              if (eN = 1, tN && (ON = 2 & KN[0] ? tN.return : KN[0] ? tN.throw || ((ON = tN.return) && ON.call(tN), 0) : tN.next) && !(ON = ON.call(tN, KN[1])).done) return ON;
              switch (tN = 0, ON && (KN = [2 & KN[0], ON.value]), KN[0]) {
                case 0:
                case 1:
                  ON = KN;
                  break;
                case 4:
                  return VN.label++, {
                    value: KN[1],
                    done: !1
                  };
                case 5:
                  VN.label++, tN = KN[1], KN = [0];
                  continue;
                case 7:
                  KN = VN.ops.pop(), VN.trys.pop();
                  continue;
                default:
                  if (!(ON = (ON = VN.trys).length > 0 && ON[ON.length - 1]) && (6 === KN[0] || 2 === KN[0])) {
                    VN = 0;
                    continue
                  }
                  if (3 === KN[0] && (!ON || KN[1] > ON[0] && KN[1] < ON[3])) {
                    VN.label = KN[1];
                    break
                  }
                  if (6 === KN[0] && VN.label < ON[1]) {
                    VN.label = ON[1], ON = KN;
                    break
                  }
                  if (ON && VN.label < ON[2]) {
                    VN.label = ON[2], VN.ops.push(KN);
                    break
                  }
                  ON[2] && VN.ops.pop(), VN.trys.pop();
                  continue
              }
              KN = nN.call(NN, VN)
            } catch (HN) {
              KN = [6, HN], tN = 0
            } finally {
              eN = ON = 0
            }
            if (5 & KN[0]) throw KN[1];
            return {
              value: KN[0] ? KN[1] : void 0,
              done: !0
            }
          }([KN, HN])
        }
      }
    }
    var TN = Object.create ? function(NN, nN, eN, tN) {
      void 0 === tN && (tN = eN);
      var ON = Object.getOwnPropertyDescriptor(nN, eN);
      ON && !("get" in ON ? !nN.__esModule : ON.writable || ON.configurable) || (ON = {
        enumerable: !0,
        get: function() {
          return nN[eN]
        }
      }), Object.defineProperty(NN, tN, ON)
    } : function(NN, nN, eN, tN) {
      void 0 === tN && (tN = eN), NN[tN] = nN[eN]
    };

    function hN(NN, nN) {
      for (var eN in NN) "default" === eN || Object.prototype.hasOwnProperty.call(nN, eN) || TN(nN, NN, eN)
    }

    function RN(NN) {
      var nN = "function" === typeof Symbol && Symbol.iterator,
        eN = nN && NN[nN],
        tN = 0;
      if (eN) return eN.call(NN);
      if (NN && "number" === typeof NN.length) return {
        next: function() {
          return NN && tN >= NN.length && (NN = void 0), {
            value: NN && NN[tN++],
            done: !NN
          }
        }
      };
      throw new TypeError(nN ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function XN(NN, nN) {
      var eN = "function" === typeof Symbol && NN[Symbol.iterator];
      if (!eN) return NN;
      var tN, ON, VN = eN.call(NN),
        uN = [];
      try {
        for (;
          (void 0 === nN || nN-- > 0) && !(tN = VN.next()).done;) uN.push(tN.value)
      } catch (KN) {
        ON = {
          error: KN
        }
      } finally {
        try {
          tN && !tN.done && (eN = VN.return) && eN.call(VN)
        } finally {
          if (ON) throw ON.error
        }
      }
      return uN
    }

    function YN() {
      for (var NN = [], nN = 0; nN < arguments.length; nN++) NN = NN.concat(XN(arguments[nN]));
      return NN
    }

    function gN() {
      for (var NN = 0, nN = 0, eN = arguments.length; nN < eN; nN++) NN += arguments[nN].length;
      var tN = Array(NN),
        ON = 0;
      for (nN = 0; nN < eN; nN++)
        for (var VN = arguments[nN], uN = 0, KN = VN.length; uN < KN; uN++, ON++) tN[ON] = VN[uN];
      return tN
    }

    function JN(NN, nN, eN) {
      if (eN || 2 === arguments.length)
        for (var tN, ON = 0, VN = nN.length; ON < VN; ON++) !tN && ON in nN || (tN || (tN = Array.prototype.slice.call(nN, 0, ON)), tN[ON] = nN[ON]);
      return NN.concat(tN || Array.prototype.slice.call(nN))
    }

    function iN(NN) {
      return this instanceof iN ? (this.v = NN, this) : new iN(NN)
    }

    function wN(NN, nN, eN) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var tN, ON = eN.apply(NN, nN || []),
        VN = [];
      return tN = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), uN("next"), uN("throw"), uN("return", (function(NN) {
        return function(nN) {
          return Promise.resolve(nN).then(NN, FN)
        }
      })), tN[Symbol.asyncIterator] = function() {
        return this
      }, tN;

      function uN(NN, nN) {
        ON[NN] && (tN[NN] = function(nN) {
          return new Promise((function(eN, tN) {
            VN.push([NN, nN, eN, tN]) > 1 || KN(NN, nN)
          }))
        }, nN && (tN[NN] = nN(tN[NN])))
      }

      function KN(NN, nN) {
        try {
          (eN = ON[NN](nN)).value instanceof iN ? Promise.resolve(eN.value.v).then(HN, FN) : fN(VN[0][2], eN)
        } catch (tN) {
          fN(VN[0][3], tN)
        }
        var eN
      }

      function HN(NN) {
        KN("next", NN)
      }

      function FN(NN) {
        KN("throw", NN)
      }

      function fN(NN, nN) {
        NN(nN), VN.shift(), VN.length && KN(VN[0][0], VN[0][1])
      }
    }

    function ZN(NN) {
      var nN, eN;
      return nN = {}, tN("next"), tN("throw", (function(NN) {
        throw NN
      })), tN("return"), nN[Symbol.iterator] = function() {
        return this
      }, nN;

      function tN(tN, ON) {
        nN[tN] = NN[tN] ? function(nN) {
          return (eN = !eN) ? {
            value: iN(NN[tN](nN)),
            done: !1
          } : ON ? ON(nN) : nN
        } : ON
      }
    }

    function bN(NN) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var nN, eN = NN[Symbol.asyncIterator];
      return eN ? eN.call(NN) : (NN = RN(NN), nN = {}, tN("next"), tN("throw"), tN("return"), nN[Symbol.asyncIterator] = function() {
        return this
      }, nN);

      function tN(eN) {
        nN[eN] = NN[eN] && function(nN) {
          return new Promise((function(tN, ON) {
            (function(NN, nN, eN, tN) {
              Promise.resolve(tN).then((function(nN) {
                NN({
                  value: nN,
                  done: eN
                })
              }), nN)
            })(tN, ON, (nN = NN[eN](nN)).done, nN.value)
          }))
        }
      }
    }

    function GN(NN, nN) {
      return Object.defineProperty ? Object.defineProperty(NN, "raw", {
        value: nN
      }) : NN.raw = nN, NN
    }
    var sN = Object.create ? function(NN, nN) {
        Object.defineProperty(NN, "default", {
          enumerable: !0,
          value: nN
        })
      } : function(NN, nN) {
        NN.default = nN
      },
      cN = function(NN) {
        return cN = Object.getOwnPropertyNames || function(NN) {
          var nN = [];
          for (var eN in NN) Object.prototype.hasOwnProperty.call(NN, eN) && (nN[nN.length] = eN);
          return nN
        }, cN(NN)
      };

    function oN(NN) {
      if (NN && NN.__esModule) return NN;
      var nN = {};
      if (null != NN)
        for (var eN = cN(NN), tN = 0; tN < eN.length; tN++) "default" !== eN[tN] && TN(nN, NN, eN[tN]);
      return sN(nN, NN), nN
    }

    function yN(NN) {
      return NN && NN.__esModule ? NN : {
        default: NN
      }
    }

    function CN(NN, nN, eN, tN) {
      if ("a" === eN && !tN) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof nN ? NN !== nN || !tN : !nN.has(NN)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === eN ? tN : "a" === eN ? tN.call(NN) : tN ? tN.value : nN.get(NN)
    }

    function MN(NN, nN, eN, tN, ON) {
      if ("m" === tN) throw new TypeError("Private method is not writable");
      if ("a" === tN && !ON) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof nN ? NN !== nN || !ON : !nN.has(NN)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === tN ? ON.call(NN, eN) : ON ? ON.value = eN : nN.set(NN, eN), eN
    }

    function DN(NN, nN) {
      if (null === nN || "object" !== typeof nN && "function" !== typeof nN) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof NN ? nN === NN : NN.has(nN)
    }

    function pN(NN, nN, eN) {
      if (null !== nN && void 0 !== nN) {
        if ("object" !== typeof nN && "function" !== typeof nN) throw new TypeError("Object expected.");
        var tN, ON;
        if (eN) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          tN = nN[Symbol.asyncDispose]
        }
        if (void 0 === tN) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          tN = nN[Symbol.dispose], eN && (ON = tN)
        }
        if ("function" !== typeof tN) throw new TypeError("Object not disposable.");
        ON && (tN = function() {
          try {
            ON.call(this)
          } catch (NN) {
            return Promise.reject(NN)
          }
        }), NN.stack.push({
          value: nN,
          dispose: tN,
          async: eN
        })
      } else eN && NN.stack.push({
        async: !0
      });
      return nN
    }
    var vN = "function" === typeof SuppressedError ? SuppressedError : function(NN, nN, eN) {
      var tN = new Error(eN);
      return tN.name = "SuppressedError", tN.error = NN, tN.suppressed = nN, tN
    };

    function IN(NN) {
      function nN(nN) {
        NN.error = NN.hasError ? new vN(nN, NN.error, "An error was suppressed during disposal.") : nN, NN.hasError = !0
      }
      var eN, tN = 0;
      return function ON() {
        for (; eN = NN.stack.pop();) try {
          if (!eN.async && 1 === tN) return tN = 0, NN.stack.push(eN), Promise.resolve().then(ON);
          if (eN.dispose) {
            var VN = eN.dispose.call(eN.value);
            if (eN.async) return tN |= 2, Promise.resolve(VN).then(ON, (function(NN) {
              return nN(NN), ON()
            }))
          } else tN |= 1
        } catch (uN) {
          nN(uN)
        }
        if (1 === tN) return NN.hasError ? Promise.reject(NN.error) : Promise.resolve();
        if (NN.hasError) throw NN.error
      }()
    }

    function SN(NN, nN) {
      return "string" === typeof NN && /^\.\.?\//.test(NN) ? NN.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(NN, eN, tN, ON, VN) {
        return eN ? nN ? ".jsx" : ".js" : !tN || ON && VN ? tN + ON + "." + VN.toLowerCase() + "js" : NN
      })) : NN
    }
    const kN = {
      __extends: ON,
      __assign: VN,
      __rest: uN,
      __decorate: KN,
      __param: HN,
      __esDecorate: FN,
      __runInitializers: fN,
      __propKey: rN,
      __setFunctionName: dN,
      __metadata: LN,
      __awaiter: BN,
      __generator: jN,
      __createBinding: TN,
      __exportStar: hN,
      __values: RN,
      __read: XN,
      __spread: YN,
      __spreadArrays: gN,
      __spreadArray: JN,
      __await: iN,
      __asyncGenerator: wN,
      __asyncDelegator: ZN,
      __asyncValues: bN,
      __makeTemplateObject: GN,
      __importStar: oN,
      __importDefault: yN,
      __classPrivateFieldGet: CN,
      __classPrivateFieldSet: MN,
      __classPrivateFieldIn: DN,
      __addDisposableResource: pN,
      __disposeResources: IN,
      __rewriteRelativeImportExtension: SN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);