import { Aaron, AaronFront, AaronBack } from './aaron.jsx'
import { Albert, AlbertFront } from './albert.jsx'
import { Ashley, AshleyFront, AshleyBack } from './ashley.jsx'
import { Bee, BeeFront } from './bee.jsx'
import { Bella, BellaFront, BellaBack } from './bella.jsx'
import { Benjamin, BenjaminFront } from './benjamin.jsx'
import { Bent, BentFront, BentBack } from './bent.jsx'
import { Bibi, BibiFront, BibiBack } from './bibi.jsx'
import { Bob, BobFront, BobBack } from './bob.jsx'
import { Breanna, BreannaFront, BreannaBack } from './breanna.jsx'
import { Brian, BrianFront, BrianBack } from './brian.jsx'
import { Bruce, BruceFront, BruceBack } from './bruce.jsx'
import { Carlita, CarlitaFront, CarlitaBack } from './carlita.jsx'
import { Carlton, CarltonFront, CarltonBack } from './carlton.jsx'
import { Cathrin, CathrinFront, CathrinBack } from './cathrin.jsx'
import { Charlie, CharlieFront, CharlieBack } from './charlie.jsx'
import { Cornelius, CorneliusFront, CorneliusBack } from './cornelius.jsx'
import { Crux, CruxFront /*, CruxBack*/ } from './crux.jsx'
import { Devon, DevonFront /*, DevonBack*/ } from './devon.jsx'
import { Diana, DianaFront, DianaBack } from './diana.jsx'
import { Florence, FlorenceFront } from './florence.jsx'
import { Florent, FlorentFront } from './florent.jsx'
import { Gozer, GozerFront, GozerBack } from './gozer.jsx'
import { Hi, HiFront } from './hi.jsx'
import { Holmes, HolmesFront } from './holmes.jsx'
import { Hortensia, HortensiaFront } from './hortensia.jsx'
import { Hannah, HannahFront, HannahBack } from './hannah.jsx'
import { Huey, HueyFront, HueyBack } from './huey.jsx'
import { Hugo, HugoFront, HugoBack } from './hugo.jsx'
import { Jane, JaneFront, JaneBack } from './jane.jsx'
import { Jett, JettFront, JettBack } from './jett.jsx'
import { Lucy, LucyFront } from './lucy.jsx'
import { Lumina, LuminaFront, LuminaBack } from './lumina.jsx'
import { Lumira, LumiraFront, LumiraBack } from './lumira.jsx'
import { Lunetius, LunetiusFront } from './lunetius.jsx'
import { Percy, PercyFront } from './percy.jsx'
import { Polly, PollyFront } from './polly.jsx'
import { Noble, NobleFront, NobleBack } from './noble.jsx'
import { Octoplushy, OctoplushyFront /*, OctoplushyBack*/ } from './octoplushy.jsx'
import { Otis, OtisFront /*, OtisBack*/ } from './otis.jsx'
import { Onyx, OnyxFront } from './onyx.jsx'
import { Penelope, PenelopeFront /*, PenelopeBack*/ } from './penelope.jsx'
import { Sabrina, SabrinaFront, SabrinaBack } from './sabrina.jsx'
import { Sandy, SandyFront } from './sandy.jsx'
import { Sarah, SarahFront, SarahBack } from './sarah.jsx'
import { Shelly, ShellyFront } from './shelly.jsx'
import { Simon, SimonFront, SimonBack } from './simon.jsx'
import { Simone, SimoneFront } from './simone.jsx'
import { Shale, ShaleFront, ShaleBack } from './shale.jsx'
import { Shin, ShinFront } from './shin.jsx'
import { Skully, SkullyFront /*, SkullyBack*/ } from './skully.jsx'
import { Sophie, SophieFront, SophieBack } from './sophie.jsx'
import { Sven, SvenFront } from './sven.jsx'
import { Teagan, TeaganFront, TeaganBack } from './teagan.jsx'
import { Tina, TinaFront, TinaBack } from './tina.jsx'
import { Titan, TitanFront } from './titan.jsx'
import { Toni, ToniFront, ToniBack } from './toni.jsx'
import { Trayvon, TrayvonFront } from './trayvon.jsx'
import { Tristan, TristanFront, TristanBack } from './tristan.jsx'
import { Uma, UmaFront, UmaBack } from './uma.jsx'
import { Umbra, UmbraFront, UmbraBack } from './umbra.jsx'
import { Wahid, WahidFront, WahidBack } from './wahid.jsx'
import { Waralee, WaraleeFront /*, WaraleeBack*/ } from './waralee.jsx'
import { Yuri, YuriFront, YuriBack } from './yuri.jsx'
// Missing linedrawing
import { MissingLinedrawing } from './missing.jsx'

/**
 * An object where the key is the design name and the value the front LineDrawing component
 *
 * @constant
 * @public
 */
export const lineDrawingsFront = {
  aaron: AaronFront,
  albert: AlbertFront,
  ashley: AshleyFront,
  bee: BeeFront,
  bella: BellaFront,
  benjamin: BenjaminFront,
  bent: BentFront,
  bibi: BibiFront,
  bob: BobFront,
  breanna: BreannaFront,
  brian: BrianFront,
  bruce: BruceFront,
  carlita: CarlitaFront,
  carlton: CarltonFront,
  cathrin: CathrinFront,
  charlie: CharlieFront,
  cornelius: CorneliusFront,
  crux: CruxFront,
  devon: DevonFront,
  diana: DianaFront,
  florence: FlorenceFront,
  florent: FlorentFront,
  gozer: GozerFront,
  hannah: HannahFront,
  hi: HiFront,
  holmes: HolmesFront,
  hortensia: HortensiaFront,
  huey: HueyFront,
  hugo: HugoFront,
  jane: JaneFront,
  jett: JettFront,
  lucy: LucyFront,
  lumina: LuminaFront,
  lumira: LumiraFront,
  lunetius: LunetiusFront,
  percy: PercyFront,
  polly: PollyFront,
  noble: NobleFront,
  octoplushy: OctoplushyFront,
  onyx: OnyxFront,
  otis: OtisFront,
  penelope: PenelopeFront,
  sabrina: SabrinaFront,
  sandy: SandyFront,
  sarah: SarahFront,
  shale: ShaleFront,
  shelly: ShellyFront,
  shin: ShinFront,
  simon: SimonFront,
  simone: SimoneFront,
  skully: SkullyFront,
  sven: SvenFront,
  sophie: SophieFront,
  teagan: TeaganFront,
  tina: TinaFront,
  titan: TitanFront,
  toni: ToniFront,
  trayvon: TrayvonFront,
  tristan: TristanFront,
  uma: UmaFront,
  umbra: UmbraFront,
  wahid: WahidFront,
  waralee: WaraleeFront,
  yuri: YuriFront,
}

/**
 * An object where the key is the design name and the value the back LineDrawing component
 *
 * @constant
 * @public
 */
export const lineDrawingsBack = {
  aaron: AaronBack,
  ashley: AshleyBack,
  bella: BellaBack,
  bent: BentBack,
  bibi: BibiBack,
  bob: BobBack,
  breanna: BreannaBack,
  brian: BrianBack,
  bruce: BruceBack,
  carlita: CarlitaBack,
  carlton: CarltonBack,
  cathrin: CathrinBack,
  charlie: CharlieBack,
  cornelius: CorneliusBack,
  /*crux: CruxBack,*/
  /*devon: DevonBack,*/
  diana: DianaBack,
  gozer: GozerBack,
  hannah: HannahBack,
  huey: HueyBack,
  hugo: HugoBack,
  jane: JaneBack,
  jett: JettBack,
  lumina: LuminaBack,
  lumira: LumiraBack,
  noble: NobleBack,
  /*octoplushy: OctoplushyBack,*/
  /*otis: OtisBack,*/
  /*penelope: PenelopeBack,*/
  sabrina: SabrinaBack,
  sarah: SarahBack,
  shale: ShaleBack,
  simon: SimonBack,
  simone: SimonBack,
  /* skully: SkullyBack, */
  sophie: SophieBack,
  teagan: TeaganBack,
  tina: TinaBack,
  toni: ToniBack,
  tristan: TristanBack,
  uma: UmaBack,
  umbra: UmbraBack,
  wahid: WahidBack,
  /*waralee: WaraleeBack,*/
  yuri: YuriBack,
}

/**
 * An object where the key is the design name and the value the full LineDrawing component
 *
 * @constant
 * @public
 */
export const lineDrawings = {
  aaron: Aaron,
  albert: Albert,
  ashley: Ashley,
  bee: Bee,
  bella: Bella,
  benjamin: Benjamin,
  bent: Bent,
  bibi: Bibi,
  bob: Bob,
  breanna: Breanna,
  brian: Brian,
  bruce: Bruce,
  carlita: Carlita,
  carlton: Carlton,
  cathrin: Cathrin,
  charlie: Charlie,
  cornelius: Cornelius,
  crux: Crux,
  devon: Devon,
  diana: Diana,
  florence: Florence,
  florent: Florent,
  gozer: Gozer,
  hannah: Hannah,
  hi: Hi,
  holmes: Holmes,
  hortensia: Hortensia,
  huey: Huey,
  hugo: Hugo,
  jane: Jane,
  jett: Jett,
  lucy: Lucy,
  lumina: Lumina,
  lumira: Lumira,
  lunetius: Lunetius,
  percy: Percy,
  polly: Polly,
  noble: Noble,
  octoplushy: Octoplushy,
  onyx: Onyx,
  otis: Otis,
  penelope: Penelope,
  sarah: Sarah,
  shin: Shin,
  sabrina: Sabrina,
  sandy: Sandy,
  shale: Shale,
  shelly: Shelly,
  skully: Skully,
  simon: Simon,
  simone: Simone,
  sophie: Sophie,
  sven: Sven,
  teagan: Teagan,
  tina: Tina,
  titan: Titan,
  toni: Toni,
  trayvon: Trayvon,
  tristan: Tristan,
  uma: Uma,
  umbra: Umbra,
  wahid: Wahid,
  waralee: Waralee,
  yuri: Yuri,
}

/*
 * Named exports
 */
export {
  // Aaron
  Aaron,
  AaronFront,
  AaronBack,
  // Albert
  Albert,
  AlbertFront,
  //Ashley
  Ashley,
  AshleyFront,
  // Bee
  Bee,
  BeeFront,
  // Bella
  Bella,
  BellaFront,
  BellaBack,
  // Benjamin
  Benjamin,
  BenjaminFront,
  // Bent
  Bent,
  BentFront,
  BentBack,
  // Bibi
  Bibi,
  BibiFront,
  BibiBack,
  // Bob
  Bob,
  BobFront,
  BobBack,
  // Breanna
  Breanna,
  BreannaFront,
  BreannaBack,
  // Brian
  Brian,
  BrianFront,
  BrianBack,
  // Bruce
  Bruce,
  BruceFront,
  BruceBack,
  // Carlita
  Carlita,
  CarlitaFront,
  CarlitaBack,
  // Carlton
  Carlton,
  CarltonFront,
  CarltonBack,
  // Cathrin
  Cathrin,
  CathrinFront,
  CathrinBack,
  // Charlie
  Charlie,
  CharlieFront,
  CharlieBack,
  // Cornelius
  Cornelius,
  CorneliusFront,
  CorneliusBack,
  // Crux
  Crux,
  CruxFront,
  /*CruxBack,*/
  // Devon
  Devon,
  DevonFront,
  /*DevonBack,*/
  // Diana
  Diana,
  DianaFront,
  DianaBack,
  // Florence
  Florence,
  FlorenceFront,
  // Florent
  Florent,
  FlorentFront,
  // Gozer
  Gozer,
  GozerFront,
  GozerBack,
  // Hannah
  Hannah,
  HannahFront,
  HannahBack,
  // Hi
  Hi,
  HiFront,
  // Holmes
  Holmes,
  HolmesFront,
  // Hortensia
  Hortensia,
  HortensiaFront,
  // Huey
  Huey,
  HueyFront,
  HueyBack,
  // Hugo
  Hugo,
  HugoFront,
  HugoBack,
  // Jane
  Jane,
  JaneFront,
  JaneBack,
  // Jett
  Jett,
  JettFront,
  JettBack,
  // Lucy
  Lucy,
  LucyFront,
  // Lumina
  Lumina,
  LuminaFront,
  LuminaBack,
  // Lumira
  Lumira,
  LumiraFront,
  LumiraBack,
  // Lunetius
  Lunetius,
  LunetiusFront,
  // Percy
  Percy,
  PercyFront,
  // Polly
  Polly,
  PollyFront,
  // Noble
  Noble,
  NobleFront,
  NobleBack,
  // Octoplushy
  Octoplushy,
  OctoplushyFront,
  /*OctoplushyBack,*/
  //Onyx
  Onyx,
  OnyxFront,
  // Otis
  Otis,
  OtisFront,
  /*OtisBack,*/
  // Penelope
  Penelope,
  PenelopeFront,
  /*PenelopeBack,*/
  //Sandy
  Sandy,
  SandyFront,
  // Sarah
  Sarah,
  SarahFront,
  SarahBack,
  //Shale
  Shale,
  ShaleFront,
  ShaleBack,
  //Shelly
  Shelly,
  ShellyFront,
  //Shin
  Shin,
  ShinFront,
  // Simon
  Simon,
  SimonFront,
  SimonBack,
  // Simone
  Simone,
  SimoneFront,
  // Sophie
  Sophie,
  SophieFront,
  SophieBack,
  // Skully
  Skully,
  SkullyFront,
  // SkullyBack,
  //Sven
  Sven,
  SvenFront,
  // Teagan
  Teagan,
  TeaganFront,
  TeaganBack,
  // Tina
  Tina,
  TinaFront,
  TinaBack,
  //Titan
  Titan,
  TitanFront,
  // Toni,
  Toni,
  ToniFront,
  ToniBack,
  //Trayvon
  Trayvon,
  TrayvonFront,
  // Tristan
  Tristan,
  TristanFront,
  TristanBack,
  // Uma
  Uma,
  UmaFront,
  UmaBack,
  // Umbra
  Umbra,
  UmbraFront,
  UmbraBack,
  // Wahid
  Wahid,
  WahidFront,
  WahidBack,
  // Waralee
  Waralee,
  WaraleeFront,
  /*WaraleeBack,*/
  //Yuri
  Yuri,
  YuriFront,
  YuriBack,
  // Missing
  MissingLinedrawing,
}
