import { Language } from '../types/blueprint';

export interface Translations {
  appName: string;
  appSubtitle: string;
  // Header
  newProject: string;
  openProject: string;
  saveProject: string;
  exportImage: string;
  exportCode: string;
  importCode: string;
  undo: string;
  redo: string;
  settings: string;
  shortcuts: string;
  language: string;
  projectNamePlaceholder: string;
  // Tools
  tools: {
    select: string;
    pencil: string;
    eraser: string;
    line: string;
    rectangle: string;
    circle: string;
    rect_select: string;
    fill: string;
    move: string;
    hand: string;
    place_core: string;
    place_storage: string;
    annotation: string;
  };
  tooltips: {
    select: string;
    pencil: string;
    eraser: string;
    line: string;
    rectangle: string;
    circle: string;
    place_core: string;
    place_storage: string;
    rect_select: string;
    fill: string;
    move: string;
    hand: string;
    annotation: string;
  };
  placeCore: {
    title: string;
    centerOnBlueprint: string;
    centerTooltip: string;
    placedSuccessToast: string;
    hint: string;
  };
  toolOptions: {
    brushSize: string;
    eraseObjects: string;
    rectMode: string;
    circleMode: string;
    circleOrigin: string;
    fromCenter: string;
    fromCorner: string;
    radiusLabel: string;
    diameterLabel: string;
    outline: string;
    filled: string;
    connectedOnly: string;
  };
  doorOrientation: {
    title: string;
    horizontal: string;
    vertical: string;
  };
  objectRotation: {
    title: string;
    direction: (rotation: number) => string;
    shortcutsHint: string;
  };
  doorTooltip: {
    title: string;
    text: string;
    dismiss: string;
  };
  // Properties panel
  properties: string;
  dimensions: string;
  width: string;
  height: string;
  cells: string;
  cellSize: string;
  zoom: string;
  viewOptions: string;
  showGrid: string;
  showCenterGuide: string;
  showMajorGrid: string;
  showCoordinates: string;
  gridBackground: string;
  gridBgLight: string;
  gridBgDark: string;
  gridThickness: string;
  gridThicknessThin: string;
  gridThicknessMedium: string;
  gridThicknessThick: string;
  blockDivisionContrast: string;
  centerCanvas: string;
  fitToScreen: string;
  resetZoom: string;
  // Selection
  selection: string;
  noSelection: string;
  selectionCoords: string;
  selectionDims: string;
  selectionCount: string;
  copy: string;
  cut: string;
  paste: string;
  delete: string;
  duplicate: string;
  fillSelection: string;
  clearSelection: string;
  // Mirror Mode
  mirror: {
    title: string;
    realtime: string;
    none: string;
    horizontal: string;
    vertical: string;
    quad: string;
    axisLabelH: string;
    axisLabelV: string;
    axisShortH: string;
    axisShortV: string;
    mirrorSelectionTitle: string;
    mirrorSelectionOppositeH: string;
    mirrorSelectionOppositeV: string;
    flipSelectionH: string;
    flipSelectionV: string;
    duplicatedOppositeH: string;
    duplicatedOppositeV: string;
    flippedH: string;
    flippedV: string;
    centeredH: string;
    centeredV: string;
    centeredBoth: string;
    centerTitle: string;
    centerH: string;
    centerV: string;
    centerBoth: string;
    mirrorH: string;
    mirrorV: string;
    flipH: string;
    flipV: string;
  };
  // Palette & Colors
  palette: string;
  addColor: string;
  editColor: string;
  deleteColor: string;
  colorName: string;
  colorHex: string;
  saveColor: string;
  cancel: string;
  defaultColors: {
    wall: string;
    floor: string;
    doorway: string;
    storage: string;
    workshop: string;
    farm: string;
    enclosure: string;
    core: string;
    statue: string;
    lighting: string;
    npc: string;
    other: string;
  };
  legend: string;
  emptyCells: string;
  totalOccupied: string;
  // Modals
  newProjectModal: {
    title: string;
    desc: string;
    width: string;
    height: string;
    presets: string;
    namePlaceholder: string;
    presetRoom: string;
    presetMedium: string;
    presetLarge: string;
    presetHuge: string;
    create: string;
    cancel: string;
    confirmWarning: string;
  };
  resizeModal: {
    title: string;
    desc: string;
    currentSize: string;
    newSize: string;
    trimWarning: string;
    apply: string;
    cancel: string;
  };
  exportModal: {
    title: string;
    desc: string;
    format: string;
    fileName: string;
    scale: string;
    scaleNormal: string;
    scaleHigh: string;
    scaleUltra: string;
    scalePoster: string;
    background: string;
    bgDark: string;
    bgNavy: string;
    bgLight: string;
    bgTransparent: string;
    includeGrid: string;
    includeLegend: string;
    export: string;
    cancel: string;
    exporting: string;
  };
  exportCodeModal: {
    title: string;
    description: string;
    copy: string;
    copied: string;
    download: string;
    cancel: string;
    errorGenerate: string;
    errorUnexpected: string;
  };
  importCodeModal: {
    title: string;
    description: string;
    placeholder: string;
    clear: string;
    import: string;
    importing: string;
    cancel: string;
    errorEmpty: string;
    errorInvalid: string;
  };
  shortcutsModal: {
    title: string;
    toolsSection: string;
    canvasSection: string;
    clipboardSection: string;
    panInfo: string;
    panDirect: string;
    zoomInfo: string;
    zoomInOut: string;
    scrollWheel: string;
    spaceDrag: string;
    middleButton: string;
    close: string;
  };
  // Misc UI
  defaultProjectName: string;
  toolsSection: string;
  change: string;
  size: string;
  origin: string;
  activeColor: string;
  outsideCanvas: string;
  newColor: string;
  zoomOut: string;
  zoomIn: string;
  closeModal: string;
  propertiesPanelAria: string;
  toolbarAria: string;
  copyTooltip: string;
  cutTooltip: string;
  fillSelectionTooltip: string;
  deleteTooltip: string;
  editColorTooltip: string;
  deleteColorTooltip: string;
  rectOutlineTooltip: string;
  rectFilledTooltip: string;
  circleOutlineTooltip: string;
  circleFilledTooltip: string;
  circleFromCenterTooltip: string;
  circleFromCornerTooltip: string;
  clearBlueprint: string;
  confirmClearBlueprint: string;
  confirmClearQuestion: string;
  annotationPrompt: string;
  annotationEditPrompt: string;
  annotationAdded: string;
  annotationUpdated: string;
  annotationDeleted: string;
  alerts: {
    invalidJson: string;
    projectLoaded: string;
    projectSaved: string;
    imageExported: string;
    codeCopied: string;
    codeDownloaded: string;
    clipboardEmpty: string;
    copied: string;
    cut: string;
    pasted: string;
  };
  footer: {
    cursorPos: string;
    gridScale: string;
    panHint: string;
  };
  imageExport: {
    colorLegend: string;
    floorLegend: string;
    objectLegend: string;
    tiles: string;
    placed: string;
    scale: string;
    blueprint: string;
  };
  labels: Record<string, string>;
}

const spanishLabels: Record<string, string> = {
  headerRecoveryCount: '{count} puntos de recuperación',
  headerRecoveryHistory: 'Historial de recuperación',
  headerAutosaveActive: 'Autoguardado local activo',
  headerSaveFailed: 'No se pudo guardar en este navegador',
  headerSaved: 'Guardado',
  headerNotSaved: 'Sin respaldo',
  headerFile: 'Archivo',
  toolbarPlaceObject: 'Colocar objeto',
  toolbarPlaceObjectTooltip: 'Coloca el objeto de almacenamiento seleccionado en el lienzo',
  toolbarCatalogToggle: 'Mostrar u ocultar catálogo',
  toolbarShowOptions: 'Mostrar opciones de',
  toolbarToolOptions: 'Opciones de herramienta',
  toolbarHideOptions: 'Ocultar opciones',
  toolbarSelectionContents: 'Contenido de la selección',
  toolbarSelectAll: 'Seleccionar todo',
  toolbarFloorsOnly: 'Solo suelos',
  toolbarObjectsOnly: 'Solo objetos',
  toolbarSelectionDescription: 'El contenido elegido se aplicará al copiar, mover o borrar la región.',
  canvasMirrorCopyEastWest: 'COPIA ESPEJO E ↔ O',
  canvasMirrorCopyNorthSouth: 'COPIA ESPEJO N ↕ S',
  canvasFlipPreviewH: 'VISTA PREVIA VOLTEO H',
  canvasFlipPreviewV: 'VISTA PREVIA VOLTEO V',
  canvasOutsideBlueprint: 'Fuera del plano',
  canvasNeedsWall: 'Necesita pared detrás',
  canvasObject: 'objeto',
  canvasOccupied: 'Ocupado: {name} en {x},{y}',
  canvasLayerHidden: 'La capa está oculta',
  canvasLayerLocked: 'La capa está bloqueada',
  canvasFootprint: 'Huella',
  canvasHeight: 'Altura',
  canvasSelectObject: 'Selecciona un objeto en el catálogo',
  canvasObjectReady: 'Objeto listo para colocar',
  canvasActiveFloor: 'Suelo activo',
  canvasActiveColor: 'Color activo',
  canvasPlaceObject: 'Colocar objeto',
  canvasNoteActions: 'Acciones de nota',
  canvasRotateNote: 'Girar nota 90°',
  canvasRotateNoteAria: 'Girar nota 90 graus',
  canvasEditNote: 'Editar nota',
  canvasDeleteNote: 'Eliminar nota',
  canvasEdit: 'Editar',
  canvasDelete: 'Borrar',
  canvasNewNote: 'Nueva nota',
  canvasNoteText: 'Texto de la nota',
  canvasNotePlaceholder: 'Escribe una nota para este plano…',
  canvasSave: 'guardar',
  canvasSaveNote: 'Guardar nota',
  canvasCancel: 'Cancelar',
  canvasCopyOutside: 'La copia se sale del plano',
  canvasCannotPasteLayers: 'No se puede pegar con las capas actuales',
  canvasPasteReplaces: 'El pegado reemplazará contenido',
  canvasClickPaste: 'Haz clic para pegar aquí',
  canvasActivate: 'Activar',
  canvasPastePreviewHint: 'Haz clic en Pegar para ver la previsualización',
  canvasDismissHint: 'Cerrar aviso',
  canvasClose: 'Cerrar',
  canvasBlueprint: 'Plano',
  canvasTiles: 'casillas',
  canvasBlocks: 'bloques',
  canvasFloors: 'suelos',
  canvasPasteConflict: '{count} objeto(s) ocupan este espacio',
  canvasUseWith: 'Se usa con',
  propertyShowInspector: 'Mostrar inspector',
  propertyHideInspector: 'Ocultar inspector',
  propertyInspector: 'Inspector',
  propertyLightCoverage: 'Cobertura de luces (aprox.)',
  propertyLayers: 'Capas',
  propertyFloors: 'Suelos',
  propertyWallsBlocks: 'Paredes y bloques',
  propertyObjects: 'Objetos',
  propertyWallDecorations: 'Decoraciones de pared',
  propertyHideLayer: 'Ocultar capa',
  propertyShowLayer: 'Mostrar capa',
  propertyHide: 'Ocultar',
  propertyShow: 'Mostrar',
  propertyUnlockLayer: 'Desbloquear capa',
  propertyLockLayer: 'Bloquear capa',
  propertyUnlock: 'Desbloquear',
  propertyLock: 'Bloquear',
  propertySelectedFloors: 'Contenido seleccionado: solo suelos',
  propertySelectedObjects: 'Contenido seleccionado: solo objetos',
  propertySelectedAll: 'Contenido seleccionado: todo',
  propertyObjectOrientation: 'Orientación de los objetos seleccionados',
  propertyOrientationHelp: 'Aplica la dirección elegida a todos los objetos dentro de la selección.',
  propertyClickPaste: 'Haz clic en el plano para pegar · Esc cancela',
  propertySelectedOnBlueprint: 'Seleccionado en el plano',
  propertyTilesClickMove: 'casillas · clic para mover',
  propertyDelete: 'Eliminar',
  propertyReferenceCoverage: 'Cobertura orientativa',
  propertyReduceRange: 'Reducir alcance',
  propertyIncreaseRange: 'Aumentar alcance',
  propertyLightGuide: 'Guía visual: el juego usa iluminación direccional y no tiene un radio exacto fijo.',
  propertyPasteClipboard: 'portapapeles',
  propertyMirrorPreviewHelp: 'Pasa el cursor por copiar o voltear para previsualizar; haz clic para aplicar.',
  appOutsideBlueprint: 'fuera del plano',
  appLayerHiddenLocked: 'capa oculta o bloqueada',
  appBlocksLayerHiddenLocked: 'capa de bloques oculta o bloqueada',
  appFloorsLayerHiddenLocked: 'capa de suelos oculta o bloqueada',
  appRecoveryProtectFailed: 'No se pudo proteger el plano actual. No se restauró el respaldo.',
  appRecoveredBackup: 'Respaldo recuperado',
  appAutosaveRecovered: 'Se recuperó el respaldo automático.',
  appRecoveryPointRestored: 'Punto de recuperación restaurado',
  appSnapshotRestored: 'Se restauró el punto. El estado anterior quedó guardado en el historial.',
  appRecoveryPointProtectFailed: 'No se pudo proteger el plano actual. No se restauró el punto.',
  appMoveSelectionFailed: 'No se puede mover la selección: un objeto quedaría fuera del plano o chocaría con otro.',
  appPasteHint: 'Mueve el cursor al plano y haz clic para pegar. Esc cancela.',
  appCopyOutside: 'La copia se sale del plano.',
  appOccupiedSpace: 'Espacio ocupado: {names}{more}.',
  appMore: ' y {count} más',
  appReplacedContent: ' Se sustituyeron {blocks} bloques y {floors} suelos.',
  appMirroredSummary: 'Objetos añadidos: {added}; omitidos por espacio ocupado: {skipped}.',
  appItemOutside: 'El objeto queda fuera del plano.',
  appSpaceOccupied: 'Ese espacio ya está ocupado por otro objeto.',
  appCannotMoveItem: 'No se puede mover: el espacio está fuera del plano u ocupado.',
  appCannotRotateItem: 'No se puede girar: el espacio está fuera del plano u ocupado.',
  appRotateObject: 'Girar objeto a {rotation}°',
  appChangeOrientation: 'Cambiar orientación de {count} objetos',
  appPasteCancelled: 'Pegado cancelado.',
  appOrientationNotChanged: 'No se cambió la orientación: un objeto quedaría fuera del plano o chocaría con otro.',
  appSelectionNotFlipped: 'No se volteó la selección: los objetos chocarían con otros elementos.',
  appOrientationUpdated: 'Orientación actualizada para {count} {objectWord}.',
  appSingularObject: 'objeto',
  appPluralObjects: 'objetos',
  catalogTitle: 'Catálogo',
  catalogFurnitureDesc: 'Muebles, estaciones e iluminación',
  catalogNatureDesc: 'Plantas, cultivos y árboles',
  catalogFloorDesc: 'Suelos, alfombras y tiles de terreno en una capa independiente',
  catalogBlockDesc: 'Bloques, paredes, puentes, cercas y rieles como colores',
  catalogFloorsCount: 'suelos',
  catalogItemsCount: 'objetos',
  catalogBlocksCount: 'bloques',
  catalogClose: 'Cerrar',
  catalogBlocksTab: 'Bloques y colores',
  catalogFloorsTab: 'Suelos y alfombras',
  catalogStorageTab: 'Muebles y estaciones',
  catalogNatureTab: 'Plantas y árboles',
  catalogSearchFloors: 'Buscar suelos, alfombras o terrenos…',
  catalogSearchStorage: 'Buscar muebles, estaciones o luces…',
  catalogSearchNature: 'Buscar plantas, cultivos o árboles…',
  catalogSearchBlocks: 'Buscar bloques en español o inglés…',
  catalogClear: 'Limpiar',
  catalogFavorites: 'Favoritos',
  catalogAllTypes: 'Todos los tipos',
  catalogBaseFloors: 'Suelos base',
  catalogRugs: 'Alfombras y tapetes',
  catalogCrops: 'Cultivos',
  catalogTrees: 'Árboles',
  catalogPlants: 'Plantas',
  catalogSize: 'Tamaño',
  catalogAnySize: 'Todos',
  catalogTiles: 'casillas',
  catalogLayer: 'Capa',
  catalogAll: 'Todas',
  catalogWall: 'Paredes',
  catalogObjects: 'Objetos',
  catalogWallDecorations: 'Decoración de pared',
  catalogReset: 'Restablecer filtros',
  catalogCategoryAll: 'Todo',
  catalogChests: 'Cofres',
  catalogTables: 'Mesas',
  catalogPedestals: 'Pedestales',
  catalogPets: 'Mascotas',
  catalogBeds: 'Camas',
  catalogChairs: 'Sillas',
  catalogTerrariums: 'Terrarios',
  catalogAquariums: 'Acuarios',
  catalogOther: 'Otros',
  catalogStations: 'Estaciones',
  catalogMechanisms: 'Mecanismos',
  catalogDoors: 'Puertas',
  catalogGates: 'Portones',
  catalogFloors: 'Pisos',
  catalogBridges: 'Puentes',
  catalogRails: 'Rieles',
  catalogFences: 'Cercas',
  catalogLights: 'Luces',
  catalogRemoveFavorite: 'Quitar de favoritos',
  catalogAddFavorite: 'Añadir a favoritos',
  catalogTile: 'casilla',
  catalogEstimatedSize: 'Tamaño estimado',
  catalogEstimated: 'Estimado',
  catalogNoFloors: 'No se encontraron suelos.',
  catalogNoObjects: 'No se encontraron objetos.',
  catalogNoBlocks: 'No se encontraron bloques.',
  catalogStorageFootnote: 'El tamaño indica las casillas ocupadas; “estimado” marca medidas aún no verificadas pieza por pieza.',
  catalogFloorFootnote: 'Los suelos base comparten casilla con colores y objetos. Las alfombras y tapetes se colocan como objetos encima del suelo.',
  catalogBlockFootnote: 'Los colores marcados como estimados no aparecen en la tabla de colores de la wiki.',
  recoveryTitle: 'Historial de recuperación',
  recoveryDescription: 'Se guarda un punto cada 5 minutos cuando hay cambios. Se conservan los últimos {count} puntos.',
  recoveryThumbnail: 'Miniatura del plano guardado',
  recoveryThumbnailUnavailable: 'Miniatura no disponible',
  recoveryStorageUnavailable: 'El navegador no permitió acceder al almacenamiento del historial. El autoguardado normal sigue activo.',
  recoveryTiles: 'casillas',
  recoveryOccupied: 'casillas con suelo o color',
  recoveryObjects: 'objetos',
  recoveryRestore: 'Restaurar este punto',
  recoveryBeforeRestore: 'Antes de restaurar, se guardará el estado actual como otro punto.',
  recoveryNone: 'Aún no hay puntos de recuperación',
  recoveryFirst: 'Se creará el primero después de cinco minutos, siempre que hayas hecho cambios en el plano.',
  recoverySavedPoints: 'Puntos guardados',
  recoveryPreviousAutosave: 'Respaldo anterior',
  recoveryRegular: 'Respaldo automático',
  recoveryPoints: 'puntos de recuperación',
};

const englishLabels: Record<string, string> = {
  headerRecoveryCount: '{count} recovery points',
  headerRecoveryHistory: 'Recovery history',
  headerAutosaveActive: 'Local autosave active',
  headerSaveFailed: 'Could not save in this browser',
  headerSaved: 'Saved',
  headerNotSaved: 'Not saved',
  headerFile: 'File',
  toolbarPlaceObject: 'Place object',
  toolbarPlaceObjectTooltip: 'Place the selected storage item on the canvas',
  toolbarCatalogToggle: 'Show or hide catalog',
  toolbarShowOptions: 'Show options for',
  toolbarToolOptions: 'Tool options',
  toolbarHideOptions: 'Hide options',
  toolbarSelectionContents: 'Selection contents',
  toolbarSelectAll: 'Select all',
  toolbarFloorsOnly: 'Floors only',
  toolbarObjectsOnly: 'Objects only',
  toolbarSelectionDescription: 'The chosen contents will be used when copying, moving, or deleting the region.',
  canvasMirrorCopyEastWest: 'MIRROR COPY E ↔ W',
  canvasMirrorCopyNorthSouth: 'MIRROR COPY N ↕ S',
  canvasFlipPreviewH: 'FLIP PREVIEW H',
  canvasFlipPreviewV: 'FLIP PREVIEW V',
  canvasOutsideBlueprint: 'Outside blueprint',
  canvasNeedsWall: 'Needs a wall behind',
  canvasObject: 'object',
  canvasOccupied: 'Occupied: {name} at {x},{y}',
  canvasLayerHidden: 'Layer is hidden',
  canvasLayerLocked: 'Layer is locked',
  canvasFootprint: 'Footprint',
  canvasHeight: 'Height',
  canvasSelectObject: 'Select an object from the catalog',
  canvasObjectReady: 'Object ready to place',
  canvasActiveFloor: 'Active floor',
  canvasActiveColor: 'Active color',
  canvasPlaceObject: 'Place object',
  canvasNoteActions: 'Note actions',
  canvasRotateNote: 'Rotate note 90°',
  canvasRotateNoteAria: 'Rotate note 90 degrees',
  canvasEditNote: 'Edit note',
  canvasDeleteNote: 'Delete note',
  canvasEdit: 'Edit',
  canvasDelete: 'Delete',
  canvasNewNote: 'New note',
  canvasNoteText: 'Note text',
  canvasNotePlaceholder: 'Write a note for this blueprint…',
  canvasSave: 'save',
  canvasSaveNote: 'Save note',
  canvasCancel: 'Cancel',
  canvasCopyOutside: 'Copy extends beyond the blueprint',
  canvasCannotPasteLayers: 'Cannot paste with the current layers',
  canvasPasteReplaces: 'Pasting will replace content',
  canvasClickPaste: 'Click to paste here',
  canvasActivate: 'Activate',
  canvasPastePreviewHint: 'Click Paste to see the preview',
  canvasDismissHint: 'Dismiss hint',
  canvasClose: 'Close',
  canvasBlueprint: 'Blueprint',
  canvasTiles: 'tiles',
  canvasBlocks: 'blocks',
  canvasFloors: 'floors',
  canvasPasteConflict: '{count} object(s) occupy this space',
  canvasUseWith: 'Use with',
  propertyShowInspector: 'Show inspector',
  propertyHideInspector: 'Hide inspector',
  propertyInspector: 'Inspector',
  propertyLightCoverage: 'Light coverage (approx.)',
  propertyLayers: 'Layers',
  propertyFloors: 'Floors',
  propertyWallsBlocks: 'Walls & blocks',
  propertyObjects: 'Objects',
  propertyWallDecorations: 'Wall decorations',
  propertyHideLayer: 'Hide layer',
  propertyShowLayer: 'Show layer',
  propertyHide: 'Hide',
  propertyShow: 'Show',
  propertyUnlockLayer: 'Unlock layer',
  propertyLockLayer: 'Lock layer',
  propertyUnlock: 'Unlock',
  propertyLock: 'Lock',
  propertySelectedFloors: 'Selected contents: floors only',
  propertySelectedObjects: 'Selected contents: objects only',
  propertySelectedAll: 'Selected contents: all',
  propertyObjectOrientation: 'Selected object orientation',
  propertyOrientationHelp: 'Apply the chosen direction to every object inside the selection.',
  propertyClickPaste: 'Click on the blueprint to paste · Esc cancels',
  propertySelectedOnBlueprint: 'Selected on blueprint',
  propertyTilesClickMove: 'tiles · click to move',
  propertyDelete: 'Delete',
  propertyReferenceCoverage: 'Reference coverage',
  propertyReduceRange: 'Reduce range',
  propertyIncreaseRange: 'Increase range',
  propertyLightGuide: 'Visual guide: the game uses directional lighting and has no exact fixed radius.',
  propertyPasteClipboard: 'clipboard',
  propertyMirrorPreviewHelp: 'Hover over copy or flip to preview; click to apply.',
  appOutsideBlueprint: 'outside blueprint',
  appLayerHiddenLocked: 'layer hidden or locked',
  appBlocksLayerHiddenLocked: 'block layer hidden or locked',
  appFloorsLayerHiddenLocked: 'floor layer hidden or locked',
  appRecoveryProtectFailed: 'The current blueprint could not be protected. The backup was not restored.',
  appRecoveredBackup: 'Recovered backup',
  appAutosaveRecovered: 'The autosave backup was recovered.',
  appRecoveryPointRestored: 'Recovery point restored',
  appSnapshotRestored: 'Recovery point restored. The previous state was kept in the history.',
  appRecoveryPointProtectFailed: 'The current blueprint could not be protected. The recovery point was not restored.',
  appMoveSelectionFailed: 'Cannot move the selection: an item would leave the blueprint or overlap another item.',
  appPasteHint: 'Move the cursor over the blueprint and click to paste. Esc cancels.',
  appCopyOutside: 'The copy extends beyond the blueprint.',
  appOccupiedSpace: 'Occupied space: {names}{more}.',
  appMore: ' and {count} more',
  appReplacedContent: ' Replaced {blocks} blocks and {floors} floors.',
  appMirroredSummary: 'Objects added: {added}; skipped because space is occupied: {skipped}.',
  appItemOutside: 'The item would extend beyond the blueprint.',
  appSpaceOccupied: 'That space is occupied by another item.',
  appCannotMoveItem: 'Cannot move: the space is outside the blueprint or occupied.',
  appCannotRotateItem: 'Cannot rotate: the space is outside the blueprint or occupied.',
  appRotateObject: 'Rotate item to {rotation}°',
  appChangeOrientation: 'Change orientation of {count} objects',
  appPasteCancelled: 'Paste cancelled.',
  appOrientationNotChanged: 'Orientation was not changed because an object would leave the blueprint or overlap another item.',
  appSelectionNotFlipped: 'The selection was not flipped because objects would overlap other items.',
  appOrientationUpdated: 'Updated orientation for {count} {objectWord}.',
  appSingularObject: 'object',
  appPluralObjects: 'objects',
  catalogTitle: 'Catalog',
  catalogFurnitureDesc: 'Furniture, stations and lighting',
  catalogNatureDesc: 'Plants, crops and trees',
  catalogFloorDesc: 'Floors, rugs and terrain tiles on a separate layer',
  catalogBlockDesc: 'Blocks, walls, bridges, fences and rails as colors',
  catalogFloorsCount: 'floors',
  catalogItemsCount: 'items',
  catalogBlocksCount: 'blocks',
  catalogClose: 'Close',
  catalogBlocksTab: 'Blocks and colors',
  catalogFloorsTab: 'Floors and rugs',
  catalogStorageTab: 'Furniture and stations',
  catalogNatureTab: 'Plants and trees',
  catalogSearchFloors: 'Search floors, rugs or ground…',
  catalogSearchStorage: 'Search furniture, stations or lights…',
  catalogSearchNature: 'Search plants, crops or trees…',
  catalogSearchBlocks: 'Search blocks in English or Spanish…',
  catalogClear: 'Clear',
  catalogFavorites: 'Favorites',
  catalogAllTypes: 'All types',
  catalogBaseFloors: 'Base floors',
  catalogRugs: 'Rugs and mats',
  catalogCrops: 'Crops',
  catalogTrees: 'Trees',
  catalogPlants: 'Plants',
  catalogSize: 'Size',
  catalogAnySize: 'Any',
  catalogTiles: 'tiles',
  catalogLayer: 'Layer',
  catalogAll: 'All',
  catalogWall: 'Walls',
  catalogObjects: 'Objects',
  catalogWallDecorations: 'Wall decorations',
  catalogReset: 'Reset filters',
  catalogCategoryAll: 'All',
  catalogChests: 'Chests',
  catalogTables: 'Tables',
  catalogPedestals: 'Pedestals',
  catalogPets: 'Pets',
  catalogBeds: 'Beds',
  catalogChairs: 'Chairs',
  catalogTerrariums: 'Terrariums',
  catalogAquariums: 'Aquariums',
  catalogOther: 'Other',
  catalogStations: 'Stations',
  catalogMechanisms: 'Mechanisms',
  catalogDoors: 'Doors',
  catalogGates: 'Gates',
  catalogFloors: 'Floors',
  catalogBridges: 'Bridges',
  catalogRails: 'Rails',
  catalogFences: 'Fences',
  catalogLights: 'Lights',
  catalogRemoveFavorite: 'Remove from favorites',
  catalogAddFavorite: 'Add to favorites',
  catalogTile: 'tile',
  catalogEstimatedSize: 'Estimated size',
  catalogEstimated: 'Estimated',
  catalogNoFloors: 'No floors found.',
  catalogNoObjects: 'No items found.',
  catalogNoBlocks: 'No blocks found.',
  catalogStorageFootnote: 'Footprints show occupied tiles; “estimated” marks sizes not yet verified item by item.',
  catalogFloorFootnote: 'Base floors share tiles with colors and objects. Rugs and mats are placed as objects over the floor.',
  catalogBlockFootnote: 'Colors marked estimated are missing from the wiki color table.',
  recoveryTitle: 'Recovery history',
  recoveryDescription: 'A recovery point is saved every 5 minutes when changes are detected. The latest {count} points are kept.',
  recoveryThumbnail: 'Saved blueprint thumbnail',
  recoveryThumbnailUnavailable: 'Thumbnail unavailable',
  recoveryStorageUnavailable: 'The browser did not allow access to recovery history storage. Regular autosave is still active.',
  recoveryTiles: 'tiles',
  recoveryOccupied: 'floor or color tiles',
  recoveryObjects: 'objects',
  recoveryRestore: 'Restore this point',
  recoveryBeforeRestore: 'Before restoring, the current state will be saved as another point.',
  recoveryNone: 'No recovery points yet',
  recoveryFirst: 'The first one will be created after five minutes, if you have made changes to the blueprint.',
  recoverySavedPoints: 'Saved recovery points',
  recoveryPreviousAutosave: 'Previous autosave',
  recoveryRegular: 'Autosave backup',
  recoveryPoints: 'recovery points',
};

const portugueseLabels: Record<string, string> = {
  headerRecoveryCount: '{count} pontos de recuperação',
  headerRecoveryHistory: 'Histórico de recuperação',
  headerAutosaveActive: 'Salvamento automático local ativo',
  headerSaveFailed: 'Não foi possível salvar neste navegador',
  headerSaved: 'Salvo',
  headerNotSaved: 'Sem cópia de segurança',
  headerFile: 'Arquivo',
  toolbarPlaceObject: 'Posicionar objeto',
  toolbarPlaceObjectTooltip: 'Posiciona o objeto selecionado no mapa',
  toolbarCatalogToggle: 'Mostrar ou ocultar catálogo',
  toolbarShowOptions: 'Mostrar opções de',
  toolbarToolOptions: 'Opções da ferramenta',
  toolbarHideOptions: 'Ocultar opções',
  toolbarSelectionContents: 'Conteúdo da seleção',
  toolbarSelectAll: 'Selecionar tudo',
  toolbarFloorsOnly: 'Somente pisos',
  toolbarObjectsOnly: 'Somente objetos',
  toolbarSelectionDescription: 'O conteúdo escolhido será usado ao copiar, mover ou excluir a região.',
  canvasMirrorCopyEastWest: 'CÓPIA ESPELHADA L ↔ O',
  canvasMirrorCopyNorthSouth: 'CÓPIA ESPELHADA N ↕ S',
  canvasFlipPreviewH: 'PRÉVIA DE INVERSÃO H',
  canvasFlipPreviewV: 'PRÉVIA DE INVERSÃO V',
  canvasOutsideBlueprint: 'Fora da planta',
  canvasNeedsWall: 'Precisa de uma parede atrás',
  canvasObject: 'objeto',
  canvasOccupied: 'Ocupado: {name} em {x},{y}',
  canvasLayerHidden: 'A camada está oculta',
  canvasLayerLocked: 'A camada está bloqueada',
  canvasFootprint: 'Área ocupada',
  canvasHeight: 'Altura',
  canvasSelectObject: 'Selecione um objeto no catálogo',
  canvasObjectReady: 'Objeto pronto para posicionar',
  canvasActiveFloor: 'Piso ativo',
  canvasActiveColor: 'Cor ativa',
  canvasPlaceObject: 'Posicionar objeto',
  canvasNoteActions: 'Ações da anotação',
  canvasRotateNote: 'Girar anotação em 90°',
  canvasRotateNoteAria: 'Girar anotação em 90 graus',
  canvasEditNote: 'Editar anotação',
  canvasDeleteNote: 'Excluir anotação',
  canvasEdit: 'Editar',
  canvasDelete: 'Excluir',
  canvasNewNote: 'Nova anotação',
  canvasNoteText: 'Texto da anotação',
  canvasNotePlaceholder: 'Escreva uma anotação para esta planta…',
  canvasSave: 'salvar',
  canvasSaveNote: 'Salvar anotação',
  canvasCancel: 'Cancelar',
  canvasCopyOutside: 'A cópia ultrapassa os limites da planta',
  canvasCannotPasteLayers: 'Não é possível colar com as camadas atuais',
  canvasPasteReplaces: 'A colagem substituirá o conteúdo',
  canvasClickPaste: 'Clique para colar aqui',
  canvasActivate: 'Ativar',
  canvasPastePreviewHint: 'Clique em Colar para ver a prévia',
  canvasDismissHint: 'Dispensar aviso',
  canvasClose: 'Fechar',
  canvasBlueprint: 'Planta',
  canvasTiles: 'células',
  canvasBlocks: 'blocos',
  canvasFloors: 'pisos',
  canvasPasteConflict: '{count} objeto(s) ocupam este espaço',
  canvasUseWith: 'Usar com',
  propertyShowInspector: 'Mostrar inspetor',
  propertyHideInspector: 'Ocultar inspetor',
  propertyInspector: 'Inspetor',
  propertyLightCoverage: 'Alcance da iluminação (aprox.)',
  propertyLayers: 'Camadas',
  propertyFloors: 'Pisos',
  propertyWallsBlocks: 'Paredes e blocos',
  propertyObjects: 'Objetos',
  propertyWallDecorations: 'Decorações de parede',
  propertyHideLayer: 'Ocultar camada',
  propertyShowLayer: 'Mostrar camada',
  propertyHide: 'Ocultar',
  propertyShow: 'Mostrar',
  propertyUnlockLayer: 'Desbloquear camada',
  propertyLockLayer: 'Bloquear camada',
  propertyUnlock: 'Desbloquear',
  propertyLock: 'Bloquear',
  propertySelectedFloors: 'Conteúdo selecionado: somente pisos',
  propertySelectedObjects: 'Conteúdo selecionado: somente objetos',
  propertySelectedAll: 'Conteúdo selecionado: tudo',
  propertyObjectOrientation: 'Orientação dos objetos selecionados',
  propertyOrientationHelp: 'Aplica a direção escolhida a todos os objetos dentro da seleção.',
  propertyClickPaste: 'Clique na planta para colar · Esc cancela',
  propertySelectedOnBlueprint: 'Selecionado na planta',
  propertyTilesClickMove: 'células · clique para mover',
  propertyDelete: 'Excluir',
  propertyReferenceCoverage: 'Alcance de referência',
  propertyReduceRange: 'Reduzir alcance',
  propertyIncreaseRange: 'Aumentar alcance',
  propertyLightGuide: 'Guia visual: o jogo usa iluminação direcional e não tem um raio fixo exato.',
  propertyPasteClipboard: 'área de transferência',
  propertyMirrorPreviewHelp: 'Passe o cursor sobre copiar ou inverter para ver a prévia; clique para aplicar.',
  appOutsideBlueprint: 'fora da planta',
  appLayerHiddenLocked: 'camada oculta ou bloqueada',
  appBlocksLayerHiddenLocked: 'camada de blocos oculta ou bloqueada',
  appFloorsLayerHiddenLocked: 'camada de pisos oculta ou bloqueada',
  appRecoveryProtectFailed: 'Não foi possível proteger a planta atual. A cópia não foi restaurada.',
  appRecoveredBackup: 'Cópia de segurança recuperada',
  appAutosaveRecovered: 'A cópia de segurança automática foi recuperada.',
  appRecoveryPointRestored: 'Ponto de recuperação restaurado',
  appSnapshotRestored: 'Ponto restaurado. O estado anterior foi mantido no histórico.',
  appRecoveryPointProtectFailed: 'Não foi possível proteger a planta atual. O ponto não foi restaurado.',
  appMoveSelectionFailed: 'Não é possível mover a seleção: um objeto sairia dos limites da planta ou se sobreporia a outro.',
  appPasteHint: 'Mova o cursor sobre a planta e clique para colar. Esc cancela.',
  appCopyOutside: 'A cópia ultrapassa os limites da planta.',
  appOccupiedSpace: 'Espaço ocupado: {names}{more}.',
  appMore: ' e mais {count}',
  appReplacedContent: ' {blocks} blocos e {floors} pisos foram substituídos.',
  appMirroredSummary: 'Objetos adicionados: {added}; ignorados por falta de espaço: {skipped}.',
  appItemOutside: 'O objeto ultrapassaria os limites da planta.',
  appSpaceOccupied: 'Esse espaço já está ocupado por outro objeto.',
  appCannotMoveItem: 'Não é possível mover: o espaço está fora da planta ou ocupado.',
  appCannotRotateItem: 'Não é possível girar: o espaço está fora da planta ou ocupado.',
  appRotateObject: 'Girar objeto para {rotation}°',
  appChangeOrientation: 'Alterar orientação de {count} objetos',
  appPasteCancelled: 'Colagem cancelada.',
  appOrientationNotChanged: 'A orientação não foi alterada: um objeto sairia dos limites da planta ou se sobreporia a outro.',
  appSelectionNotFlipped: 'A seleção não foi invertida porque os objetos se sobreporiam a outros elementos.',
  appOrientationUpdated: 'Orientação atualizada para {count} {objectWord}.',
  appSingularObject: 'objeto',
  appPluralObjects: 'objetos',
  catalogTitle: 'Catálogo',
  catalogFurnitureDesc: 'Móveis, estações e iluminação',
  catalogNatureDesc: 'Plantas, cultivos e árvores',
  catalogFloorDesc: 'Pisos, tapetes e terrenos em uma camada separada',
  catalogBlockDesc: 'Blocos, paredes, pontes, cercas e trilhos como cores',
  catalogFloorsCount: 'pisos',
  catalogItemsCount: 'itens',
  catalogBlocksCount: 'blocos',
  catalogClose: 'Fechar',
  catalogBlocksTab: 'Blocos e cores',
  catalogFloorsTab: 'Pisos e tapetes',
  catalogStorageTab: 'Móveis e estações',
  catalogNatureTab: 'Plantas e árvores',
  catalogSearchFloors: 'Buscar pisos, tapetes ou terrenos…',
  catalogSearchStorage: 'Buscar móveis, estações ou luzes…',
  catalogSearchNature: 'Buscar plantas, cultivos ou árvores…',
  catalogSearchBlocks: 'Buscar blocos em português, inglês ou espanhol…',
  catalogClear: 'Limpar',
  catalogFavorites: 'Favoritos',
  catalogAllTypes: 'Todos os tipos',
  catalogBaseFloors: 'Pisos básicos',
  catalogRugs: 'Tapetes e esteiras',
  catalogCrops: 'Cultivos',
  catalogTrees: 'Árvores',
  catalogPlants: 'Plantas',
  catalogSize: 'Tamanho',
  catalogAnySize: 'Qualquer',
  catalogTiles: 'células',
  catalogLayer: 'Camada',
  catalogAll: 'Todas',
  catalogWall: 'Paredes',
  catalogObjects: 'Objetos',
  catalogWallDecorations: 'Decorações de parede',
  catalogReset: 'Redefinir filtros',
  catalogCategoryAll: 'Tudo',
  catalogChests: 'Baús',
  catalogTables: 'Mesas',
  catalogPedestals: 'Pedestais',
  catalogPets: 'Mascotes',
  catalogBeds: 'Camas',
  catalogChairs: 'Cadeiras',
  catalogTerrariums: 'Terrários',
  catalogAquariums: 'Aquários',
  catalogOther: 'Outros',
  catalogStations: 'Estações',
  catalogMechanisms: 'Mecanismos',
  catalogDoors: 'Portas',
  catalogGates: 'Portões',
  catalogFloors: 'Pisos',
  catalogBridges: 'Pontes',
  catalogRails: 'Trilhos',
  catalogFences: 'Cercas',
  catalogLights: 'Luzes',
  catalogRemoveFavorite: 'Remover dos favoritos',
  catalogAddFavorite: 'Adicionar aos favoritos',
  catalogTile: 'célula',
  catalogEstimatedSize: 'Tamanho estimado',
  catalogEstimated: 'Estimado',
  catalogNoFloors: 'Nenhum piso encontrado.',
  catalogNoObjects: 'Nenhum item encontrado.',
  catalogNoBlocks: 'Nenhum bloco encontrado.',
  catalogStorageFootnote: 'As dimensões indicam as células ocupadas; “estimado” identifica medidas ainda não verificadas item por item.',
  catalogFloorFootnote: 'Pisos básicos compartilham células com cores e objetos. Tapetes e esteiras são posicionados como objetos sobre o piso.',
  catalogBlockFootnote: 'As cores marcadas como estimadas não aparecem na tabela de cores da wiki.',
  recoveryTitle: 'Histórico de recuperação',
  recoveryDescription: 'Um ponto é salvo a cada 5 minutos quando há alterações. Os últimos {count} pontos são mantidos.',
  recoveryThumbnail: 'Miniatura da planta salva',
  recoveryThumbnailUnavailable: 'Miniatura indisponível',
  recoveryStorageUnavailable: 'O navegador não permitiu acessar o armazenamento do histórico. O salvamento automático continua ativo.',
  recoveryTiles: 'células',
  recoveryOccupied: 'células com piso ou cor',
  recoveryObjects: 'objetos',
  recoveryRestore: 'Restaurar este ponto',
  recoveryBeforeRestore: 'Antes de restaurar, o estado atual será salvo como outro ponto.',
  recoveryNone: 'Ainda não há pontos de recuperação',
  recoveryFirst: 'O primeiro será criado após cinco minutos, desde que você tenha feito alterações na planta.',
  recoverySavedPoints: 'Pontos salvos',
  recoveryPreviousAutosave: 'Salvamento automático anterior',
  recoveryRegular: 'Cópia automática',
  recoveryPoints: 'pontos de recuperação',
};

const spanishTranslations: Translations = {
    labels: spanishLabels,
    appName: 'Core Keeper Planner',
    appSubtitle: 'Planificador de construcción y habitaciones 1:1',
    newProject: 'Nuevo',
    openProject: 'Abrir',
    saveProject: 'Guardar',
    exportImage: 'Exportar imagen',
    exportCode: 'Exportar código',
    importCode: 'Importar código',
    undo: 'Deshacer',
    redo: 'Rehacer',
    settings: 'Configurar plano',
    shortcuts: 'Atajos de teclado',
    language: 'Idioma',
    projectNamePlaceholder: 'Nombre del plano...',
    tools: {
      select: 'Seleccionar',
      pencil: 'Lápiz',
      eraser: 'Borrador',
      line: 'Línea',
      rectangle: 'Rectángulo',
      circle: 'Círculo',
      rect_select: 'Selección rectangular',
      fill: 'Rellenar área',
      move: 'Mover selección',
      place_core: 'Colocar Core',
      place_storage: 'Colocar objeto',
      hand: 'Mano',
      annotation: 'Anotación',
    },
    tooltips: {
      select: 'Seleccionar casilla o inspeccionar (V)',
      pencil: 'Pintar casillas con el color activo (P)',
      eraser: 'Borrar contenido de casillas (E)',
      line: 'Dibujar línea recta o diagonal (L)',
      rectangle: 'Dibujar habitación o bloque rectangular (R)',
      circle: 'Dibujar habitación o estructura circular perfecta (C)',
      place_core: 'Colocar el sprite completo del Core (K)',
      place_storage: 'Colocar muebles, estaciones y estructuras',
      hand: 'Mover el lienzo arrastrando (H)',
      rect_select: 'Seleccionar región para copiar, mover o borrar (S)',
      fill: 'Rellenar área conectada de casillas (B / G)',
      move: 'Mover casillas de la selección (M)',
      annotation: 'Agregar o editar una anotación de texto en una casilla (T)',
    },
    placeCore: {
      title: 'Colocar Core',
      centerOnBlueprint: 'Centrar Core en el plano',
      centerTooltip: 'Coloca el sprite completo del Core en el centro exacto del plano',
      placedSuccessToast: 'Core colocado en el centro del plano',
      hint: 'Haz clic para colocar el sprite completo del Core o usa el botón para centrarlo.',
    },
    toolOptions: {
      brushSize: 'Grosor',
      eraseObjects: 'Borrar objetos y suelos',
      rectMode: 'Modo rectángulo',
      circleMode: 'Modo círculo',
      circleOrigin: 'Trazado',
      fromCenter: 'Desde centro (Simétrico)',
      fromCorner: 'Desde esquina',
      radiusLabel: 'Radio',
      diameterLabel: 'Diámetro',
      outline: 'Solo muros (hueco)',
      filled: 'Relleno completo',
      connectedOnly: 'Solo celdas conectadas',
    },
    doorOrientation: {
      title: 'Orientación de puerta',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
    },
    objectRotation: {
      title: 'Orientación del objeto',
      shortcutsHint: 'Atajos: [ y ] giran 90°',
      direction: rotation => ({ 0: 'Arriba', 90: 'Derecha', 180: 'Abajo', 270: 'Izquierda' }[rotation] ?? `${rotation}°`),
    },
    doorTooltip: {
      title: 'Orientación de puerta',
      text: 'Aquí puedes cambiar la orientación de la puerta entre horizontal y vertical.',
      dismiss: 'Cerrar',
    },
    properties: 'Propiedades',
    dimensions: 'Dimensiones del plano',
    width: 'Ancho',
    height: 'Alto',
    cells: 'casillas',
    cellSize: 'Tamaño visual',
    zoom: 'Zoom',
    viewOptions: 'Opciones de vista',
    showGrid: 'Mostrar cuadrícula',
    showCenterGuide: 'Guía del centro',
    showMajorGrid: 'Guía de chunks 16x16',
    showCoordinates: 'Reglas y coordenadas',
    gridBackground: 'Fondo del plano',
    gridBgLight: 'Blanco (Papel / Plano)',
    gridBgDark: 'Oscuro (Carbón)',
    gridThickness: 'Grosor de líneas',
    gridThicknessThin: 'Fina (1px)',
    gridThicknessMedium: 'Media (1.5px)',
    gridThicknessThick: 'Gruesa (2.5px)',
    blockDivisionContrast: 'Separador oscuro entre bloques',
    centerCanvas: 'Centrar plano',
    fitToScreen: 'Ajustar a pantalla',
    resetZoom: 'Reiniciar zoom (100%)',
    selection: 'Selección',
    noSelection: 'Ninguna región seleccionada',
    selectionCoords: 'Posición inicial',
    selectionDims: 'Dimensiones',
    selectionCount: 'Casillas seleccionadas',
    copy: 'Copiar',
    cut: 'Cortar',
    paste: 'Pegar',
    delete: 'Eliminar',
    duplicate: 'Duplicar',
    fillSelection: 'Rellenar con color activo',
    clearSelection: 'Deseleccionar',
    mirror: {
      title: 'Modo espejo',
      realtime: 'Espejo en tiempo real',
      none: 'Desactivado',
      horizontal: 'Horizontal (Izq / Der)',
      vertical: 'Vertical (Arr / Abajo)',
      quad: 'Cuádruple (4 cuadrantes)',
      axisLabelH: 'Eje de simetría horizontal',
      axisLabelV: 'Eje de simetría vertical',
      axisShortH: 'EJE H',
      axisShortV: 'EJE V',
      mirrorSelectionTitle: 'Copiar selección al lado opuesto',
      mirrorSelectionOppositeH: 'Vista previa y copiar al lado opuesto (Este ↔ Oeste)',
      mirrorSelectionOppositeV: 'Vista previa y copiar al lado opuesto (Norte ↕ Sur)',
      flipSelectionH: 'Voltear selección horizontalmente',
      flipSelectionV: 'Voltear selección verticalmente',
      duplicatedOppositeH: 'Región duplicada en espejo horizontalmente.',
      duplicatedOppositeV: 'Región duplicada en espejo verticalmente.',
      flippedH: 'Selección volteada horizontalmente.',
      flippedV: 'Selección volteada verticalmente.',
      centeredH: 'Selección centrada horizontalmente.',
      centeredV: 'Selección centrada verticalmente.',
      centeredBoth: 'Selección centrada en ambos ejes.',
      centerTitle: 'Centrar selección',
      centerH: 'H',
      centerV: 'V',
      centerBoth: 'Ambos',
      mirrorH: 'Copiar E ↔ O',
      mirrorV: 'Copiar N ↕ S',
      flipH: 'Voltear H',
      flipV: 'Voltear V',
    },
    palette: 'Paleta de colores',
    addColor: 'Añadir color',
    editColor: 'Editar color',
    deleteColor: 'Eliminar',
    colorName: 'Nombre del elemento',
    colorHex: 'Color (HEX)',
    saveColor: 'Guardar',
    cancel: 'Cancelar',
    defaultColors: {
      wall: 'Pared / Muro',
      floor: 'Suelo / Camino',
      doorway: 'Entrada / Puerta',
      storage: 'Almacén / Cofres',
      workshop: 'Taller / Estaciones',
      farm: 'Zona de cultivo',
      enclosure: 'Corral de animales',
      core: 'Núcleo / Portal',
      statue: 'Estatua / Altar',
      lighting: 'Iluminación / Antorchas',
      npc: 'Habitación NPC / Muebles',
      other: 'Otro / Libre',
    },
    legend: 'Leyenda y estadísticas',
    emptyCells: 'Vacías',
    totalOccupied: 'Ocupadas',
    newProjectModal: {
      title: 'Crear nuevo plano',
      desc: 'Define el tamaño inicial de la cuadrícula de construcción.',
      width: 'Ancho (casillas)',
      height: 'Alto (casillas)',
      presets: 'Tamaños predefinidos',
      namePlaceholder: 'Mi Base Principal...',
      presetRoom: 'Habitación',
      presetMedium: 'Base mediana',
      presetLarge: 'Gran complejo',
      presetHuge: 'Base masiva',
      create: 'Crear plano',
      cancel: 'Cancelar',
      confirmWarning: 'Se perderán las modificaciones no guardadas del plano actual.',
    },
    resizeModal: {
      title: 'Cambiar tamaño del plano',
      desc: 'Modifica las dimensiones de la cuadrícula de trabajo.',
      currentSize: 'Tamaño actual',
      newSize: 'Nuevo tamaño',
      trimWarning: '¡Atención! Reducir el plano dejará {count} casillas fuera de los límites y se eliminarán.',
      apply: 'Aplicar cambios',
      cancel: 'Cancelar',
    },
    exportModal: {
      title: 'Exportar imagen del plano',
      desc: 'Genera una imagen en formato PNG de alta resolución.',
      format: 'Formato',
      fileName: 'Nombre de archivo',
      scale: 'Resolución de exportación',
      scaleNormal: 'Normal (16px / casilla)',
      scaleHigh: 'Alta (24px / casilla)',
      scaleUltra: 'Ultra HD (36px / casilla)',
      scalePoster: 'Póster 4K (48px / casilla)',
      background: 'Color de fondo',
      bgDark: 'Gris oscuro carbón',
      bgNavy: 'Azul plano técnico',
      bgLight: 'Fondo claro',
      bgTransparent: 'Transparente',
      includeGrid: 'Incluir líneas de cuadrícula',
      includeLegend: 'Incluir leyendas de colores y objetos',
      export: 'Descargar PNG',
      cancel: 'Cancelar',
      exporting: 'Generando imagen...',
    },
    exportCodeModal: {
      title: 'Código compartible',
      description: 'Copia este código y pégalo en cualquier red social o foro. Cualquiera puede importarlo en el editor para cargar tu diseño exactamente como lo creaste.',
      copy: 'Copiar código',
      copied: '¡Código copiado al portapapeles!',
      download: 'Descargar como archivo',
      cancel: 'Cancelar',
      errorGenerate: 'No se pudo generar el código.',
      errorUnexpected: 'Error inesperado al generar el código.',
    },
    importCodeModal: {
      title: 'Importar desde código',
      description: 'Pega aquí el código CKBP que te compartieron para cargar ese diseño en tu editor.',
      placeholder: 'Pega aquí el código CKBP...',
      clear: 'Limpiar',
      import: 'Cargar diseño',
      importing: 'Cargando...',
      cancel: 'Cancelar',
      errorEmpty: 'Por favor pega un código primero.',
      errorInvalid: 'Código inválido o corrupto.',
    },
    shortcutsModal: {
      title: 'Atajos de teclado',
      toolsSection: 'Herramientas',
      canvasSection: 'Navegación del lienzo',
      clipboardSection: 'Edición y portapapeles',
      panInfo: 'Botón central del ratón, o Espacio + Arrastrar',
      panDirect: 'Desplazamiento directo',
      zoomInfo: 'Rueda del ratón sobre el cursor o teclas + / -',
      zoomInOut: 'Aumentar / Reducir zoom',
      scrollWheel: 'Rueda del ratón',
      spaceDrag: 'Espacio + Arrastrar',
      middleButton: 'Botón Central',
      close: 'Cerrar',
    },
    defaultProjectName: 'Plano Base Core Keeper',
    toolsSection: 'Herramientas',
    change: 'Cambiar',
    size: 'Tamaño',
    origin: 'Origen',
    activeColor: 'Color activo',
    outsideCanvas: 'Fuera del plano',
    newColor: 'Nuevo color',
    zoomOut: 'Reducir zoom',
    zoomIn: 'Aumentar zoom',
    closeModal: 'Cerrar modal',
    propertiesPanelAria: 'Panel de propiedades',
    toolbarAria: 'Barra de herramientas',
    copyTooltip: 'Copiar (Ctrl+C)',
    cutTooltip: 'Cortar (Ctrl+X)',
    fillSelectionTooltip: 'Rellenar selección con color activo',
    deleteTooltip: 'Eliminar (Supr / Backspace)',
    editColorTooltip: 'Editar color',
    deleteColorTooltip: 'Eliminar color',
    rectOutlineTooltip: 'Dibuja muros perimetrales con interior vacío',
    rectFilledTooltip: 'Dibuja bloque sólido de casillas',
    circleOutlineTooltip: 'Dibuja anillo de muros perimetrales con interior vacío',
    circleFilledTooltip: 'Dibuja disco sólido circular de casillas',
    circleFromCenterTooltip: 'Clic en el bloque central y expandir hacia fuera de forma simétrica',
    circleFromCornerTooltip: 'Arrastrar entre dos esquinas de una caja cuadrada',
    clearBlueprint: 'Limpiar plano',
    confirmClearBlueprint: 'Sí, borrar todo',
    confirmClearQuestion: '¿Seguro?',
    annotationPrompt: 'Texto de la anotación:',
    annotationEditPrompt: 'Editar anotación:',
    annotationAdded: 'Anotación añadida',
    annotationUpdated: 'Anotación actualizada',
    annotationDeleted: 'Anotación eliminada',
    alerts: {
      invalidJson: 'El archivo seleccionado no es un plano JSON válido.',
      projectLoaded: 'Plano cargado correctamente.',
      projectSaved: 'Plano guardado como archivo JSON.',
      imageExported: 'Imagen del plano exportada con éxito.',
      codeCopied: 'Código copiado al portapapeles.',
      codeDownloaded: 'Código descargado como archivo.',
      clipboardEmpty: 'El portapapeles está vacío.',
      copied: 'Región copiada al portapapeles.',
      cut: 'Región cortada al portapapeles.',
      pasted: 'Región pegada. Haz clic en el lienzo para colocarla.',
    },
    imageExport: {
      colorLegend: 'LEYENDA DE COLORES',
      floorLegend: 'LEYENDA DE SUELOS',
      objectLegend: 'LEYENDA DE OBJETOS',
      tiles: 'casillas',
      placed: 'colocados',
      scale: 'Escala 1:1',
      blueprint: 'Plano de Core Keeper',
    },
    footer: {
      cursorPos: 'Casilla',
      gridScale: 'Escala 1:1 bloque Core Keeper',
      panHint: 'Espacio + Arrastre o botón central para mover',
    },
};

const englishTranslations: Translations = {
    labels: englishLabels,
    appName: 'Core Keeper Planner',
    appSubtitle: '1:1 Room & Base Construction Planner',
    newProject: 'New',
    openProject: 'Open',
    saveProject: 'Save',
    exportImage: 'Export Image',
    exportCode: 'Export Code',
    importCode: 'Import Code',
    undo: 'Undo',
    redo: 'Redo',
    settings: 'Blueprint Settings',
    shortcuts: 'Keyboard Shortcuts',
    language: 'Language',
    projectNamePlaceholder: 'Blueprint name...',
    tools: {
      select: 'Select',
      pencil: 'Pencil',
      eraser: 'Eraser',
      line: 'Line',
      rectangle: 'Rectangle',
      circle: 'Circle',
      rect_select: 'Rect Select',
      fill: 'Fill Area',
      move: 'Move Selection',
      place_core: 'Place Core',
      place_storage: 'Place object',
      hand: 'Hand',
      annotation: 'Annotation',
    },
    tooltips: {
      select: 'Select cell or inspect (V)',
      pencil: 'Paint cells with active color (P)',
      eraser: 'Clear cell contents (E)',
      line: 'Draw straight or diagonal line (L)',
      rectangle: 'Draw room or rectangular block (R)',
      circle: 'Draw perfect circular room or structure (C)',
      place_core: 'Place the complete Core sprite (K)',
      place_storage: 'Place furniture, stations, and structures',
      hand: 'Pan canvas by dragging (H)',
      rect_select: 'Select region to copy, move or delete (S)',
      fill: 'Flood fill connected area (B / G)',
      move: 'Move selection cells (M)',
      annotation: 'Add or edit a text annotation on a cell (T)',
    },
    placeCore: {
      title: 'Place Core',
      centerOnBlueprint: 'Center Core on blueprint',
      centerTooltip: 'Place the complete Core sprite at the exact center of the blueprint',
      placedSuccessToast: 'Core placed in the center of the blueprint',
      hint: 'Click to place the complete Core sprite, or use the button to center it.',
    },
    toolOptions: {
      brushSize: 'Size',
      eraseObjects: 'Erase objects and floors',
      rectMode: 'Rectangle Mode',
      circleMode: 'Circle Mode',
      circleOrigin: 'Drawing Origin',
      fromCenter: 'From Center (Symmetric)',
      fromCorner: 'From Corner',
      radiusLabel: 'Radius',
      diameterLabel: 'Diameter',
      outline: 'Walls only (Hollow)',
      filled: 'Solid fill',
      connectedOnly: 'Connected cells only',
    },
    doorOrientation: {
      title: 'Door Orientation',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
    },
    objectRotation: {
      title: 'Object orientation',
      shortcutsHint: 'Shortcuts: [ and ] rotate 90°',
      direction: rotation => ({ 0: 'Up', 90: 'Right', 180: 'Down', 270: 'Left' }[rotation] ?? `${rotation}°`),
    },
    doorTooltip: {
      title: 'Door Orientation',
      text: 'Here you can change the door orientation between horizontal and vertical.',
      dismiss: 'Close',
    },
    properties: 'Properties',
    dimensions: 'Blueprint Dimensions',
    width: 'Width',
    height: 'Height',
    cells: 'cells',
    cellSize: 'Visual size',
    zoom: 'Zoom',
    viewOptions: 'View Options',
    showGrid: 'Show grid lines',
    showCenterGuide: 'Center guide',
    showMajorGrid: 'Chunk guides 16x16',
    showCoordinates: 'Rulers & coordinates',
    gridBackground: 'Blueprint background',
    gridBgLight: 'White (Paper / Blueprint)',
    gridBgDark: 'Dark (Charcoal)',
    gridThickness: 'Grid line thickness',
    gridThicknessThin: 'Thin (1px)',
    gridThicknessMedium: 'Medium (1.5px)',
    gridThicknessThick: 'Thick (2.5px)',
    blockDivisionContrast: 'Dark block divider lines',
    centerCanvas: 'Center blueprint',
    fitToScreen: 'Fit to screen',
    resetZoom: 'Reset zoom (100%)',
    selection: 'Selection',
    noSelection: 'No active selection',
    selectionCoords: 'Top-left position',
    selectionDims: 'Dimensions',
    selectionCount: 'Selected cells',
    copy: 'Copy',
    cut: 'Cut',
    paste: 'Paste',
    delete: 'Delete',
    duplicate: 'Duplicate',
    fillSelection: 'Fill with active color',
    clearSelection: 'Clear selection',
    mirror: {
      title: 'Mirror Mode',
      realtime: 'Real-time Mirror',
      none: 'Off',
      horizontal: 'Horizontal (Left / Right)',
      vertical: 'Vertical (Top / Bottom)',
      quad: 'Quad (4 Quadrants)',
      axisLabelH: 'Horizontal symmetry axis',
      axisLabelV: 'Vertical symmetry axis',
      axisShortH: 'AXIS H',
      axisShortV: 'AXIS V',
      mirrorSelectionTitle: 'Copy selection to opposite side',
      mirrorSelectionOppositeH: 'Preview and copy to opposite side (East ↔ West)',
      mirrorSelectionOppositeV: 'Preview and copy to opposite side (North ↕ South)',
      flipSelectionH: 'Flip selection horizontally',
      flipSelectionV: 'Flip selection vertically',
      duplicatedOppositeH: 'Region duplicated horizontally in mirror.',
      duplicatedOppositeV: 'Region duplicated vertically in mirror.',
      flippedH: 'Selection flipped horizontally.',
      flippedV: 'Selection flipped vertically.',
      centeredH: 'Selection centered horizontally.',
      centeredV: 'Selection centered vertically.',
      centeredBoth: 'Selection centered on both axes.',
      centerTitle: 'Center selection',
      centerH: 'H',
      centerV: 'V',
      centerBoth: 'Both',
      mirrorH: 'Copy E ↔ W',
      mirrorV: 'Copy N ↕ S',
      flipH: 'Flip H',
      flipV: 'Flip V',
    },
    palette: 'Color Palette',
    addColor: 'Add Color',
    editColor: 'Edit Color',
    deleteColor: 'Delete',
    colorName: 'Element Name',
    colorHex: 'Color (HEX)',
    saveColor: 'Save',
    cancel: 'Cancel',
    defaultColors: {
      wall: 'Wall / Boundary',
      floor: 'Floor / Path',
      doorway: 'Doorway / Entrance',
      storage: 'Storage / Chests',
      workshop: 'Workshop / Stations',
      farm: 'Farm Plots',
      enclosure: 'Cattle Enclosure',
      core: 'Core / Waypoint',
      statue: 'Statue / Altar',
      lighting: 'Lighting / Torch',
      npc: 'NPC Room / Furniture',
      other: 'Other / Custom',
    },
    legend: 'Legend & Statistics',
    emptyCells: 'Empty',
    totalOccupied: 'Occupied',
    newProjectModal: {
      title: 'Create New Blueprint',
      desc: 'Set the initial dimensions for the construction grid.',
      width: 'Width (cells)',
      height: 'Height (cells)',
      presets: 'Preset sizes',
      namePlaceholder: 'My Main Base...',
      presetRoom: 'Room',
      presetMedium: 'Medium base',
      presetLarge: 'Large complex',
      presetHuge: 'Huge base',
      create: 'Create Blueprint',
      cancel: 'Cancel',
      confirmWarning: 'Unsaved changes to the current blueprint will be lost.',
    },
    resizeModal: {
      title: 'Change Blueprint Dimensions',
      desc: 'Modify the working grid dimensions.',
      currentSize: 'Current size',
      newSize: 'New size',
      trimWarning: 'Warning! Shrinking the blueprint will leave {count} cells outside the boundary and they will be removed.',
      apply: 'Apply changes',
      cancel: 'Cancel',
    },
    exportModal: {
      title: 'Export Blueprint Image',
      desc: 'Generate a high-resolution PNG image of the blueprint.',
      format: 'Format',
      fileName: 'File name',
      scale: 'Export resolution',
      scaleNormal: 'Normal (16px / cell)',
      scaleHigh: 'High (24px / cell)',
      scaleUltra: 'Ultra HD (36px / cell)',
      scalePoster: 'Poster 4K (48px / cell)',
      background: 'Background color',
      bgDark: 'Dark charcoal',
      bgNavy: 'Blueprint navy',
      bgLight: 'Light background',
      bgTransparent: 'Transparent',
      includeGrid: 'Include grid lines',
      includeLegend: 'Include color and object legends',
      export: 'Download PNG',
      cancel: 'Cancel',
      exporting: 'Rendering image...',
    },
    exportCodeModal: {
      title: 'Shareable Code',
      description: 'Copy this code and paste it on any social media or forum. Anyone can import it into the editor to load your design exactly as you created it.',
      copy: 'Copy code',
      copied: 'Code copied to clipboard!',
      download: 'Download as file',
      cancel: 'Cancel',
      errorGenerate: 'Could not generate the code.',
      errorUnexpected: 'Unexpected error while generating the code.',
    },
    importCodeModal: {
      title: 'Import from Code',
      description: 'Paste the CKBP code shared with you to load that design into your editor.',
      placeholder: 'Paste the CKBP code here...',
      clear: 'Clear',
      import: 'Load design',
      importing: 'Loading...',
      cancel: 'Cancel',
      errorEmpty: 'Please paste a code first.',
      errorInvalid: 'Invalid or corrupt code.',
    },
    shortcutsModal: {
      title: 'Keyboard Shortcuts',
      toolsSection: 'Tools',
      canvasSection: 'Canvas Navigation',
      clipboardSection: 'Editing & Clipboard',
      panInfo: 'Middle mouse button, or Space + Drag',
      panDirect: 'Direct pan',
      zoomInfo: 'Mouse wheel over cursor or + / - keys',
      zoomInOut: 'Zoom in / Zoom out',
      scrollWheel: 'Mouse wheel',
      spaceDrag: 'Space + Drag',
      middleButton: 'Middle button',
      close: 'Close',
    },
    defaultProjectName: 'Core Keeper Base Plan',
    toolsSection: 'Tools',
    change: 'Change',
    size: 'Size',
    origin: 'Origin',
    activeColor: 'Active color',
    outsideCanvas: 'Outside the canvas',
    newColor: 'New color',
    zoomOut: 'Zoom out',
    zoomIn: 'Zoom in',
    closeModal: 'Close modal',
    propertiesPanelAria: 'Properties panel',
    toolbarAria: 'Tool bar',
    copyTooltip: 'Copy (Ctrl+C)',
    cutTooltip: 'Cut (Ctrl+X)',
    fillSelectionTooltip: 'Fill selection with active color',
    deleteTooltip: 'Delete (Del / Backspace)',
    editColorTooltip: 'Edit color',
    deleteColorTooltip: 'Delete color',
    rectOutlineTooltip: 'Draws perimeter walls with an empty interior',
    rectFilledTooltip: 'Draws a solid block of cells',
    circleOutlineTooltip: 'Draws a ring of perimeter walls with an empty interior',
    circleFilledTooltip: 'Draws a solid circular disk of cells',
    circleFromCenterTooltip: 'Click the center cell and expand outward symmetrically',
    circleFromCornerTooltip: 'Drag between two corners of a square box',
    clearBlueprint: 'Clear blueprint',
    confirmClearBlueprint: 'Yes, delete all',
    confirmClearQuestion: 'Are you sure?',
    annotationPrompt: 'Annotation text:',
    annotationEditPrompt: 'Edit annotation:',
    annotationAdded: 'Annotation added',
    annotationUpdated: 'Annotation updated',
    annotationDeleted: 'Annotation deleted',
    alerts: {
      invalidJson: 'The selected file is not a valid JSON blueprint.',
      projectLoaded: 'Blueprint loaded successfully.',
      projectSaved: 'Blueprint saved as JSON file.',
      imageExported: 'Blueprint image exported successfully.',
      codeCopied: 'Code copied to clipboard.',
      codeDownloaded: 'Code downloaded as file.',
      clipboardEmpty: 'Clipboard is empty.',
      copied: 'Region copied to clipboard.',
      cut: 'Region cut to clipboard.',
      pasted: 'Region pasted. Click on canvas to place it.',
    },
    imageExport: {
      colorLegend: 'COLOR LEGEND',
      floorLegend: 'FLOOR LEGEND',
      objectLegend: 'OBJECT LEGEND',
      tiles: 'tiles',
      placed: 'placed',
      scale: '1:1 Scale',
      blueprint: 'Core Keeper Blueprint',
    },
    footer: {
      cursorPos: 'Cell',
      gridScale: '1:1 Core Keeper block scale',
      panHint: 'Space + Drag or Middle Click to pan',
    },
};

const portugueseTranslations: Translations = {
    ...englishTranslations,
    labels: portugueseLabels,
    appName: 'Core Keeper Planner',
    appSubtitle: 'Planejador de construções e bases em escala 1:1',
    newProject: 'Novo',
    openProject: 'Abrir',
    saveProject: 'Salvar',
    exportImage: 'Exportar imagem',
    exportCode: 'Exportar código',
    importCode: 'Importar código',
    undo: 'Desfazer',
    redo: 'Refazer',
    settings: 'Configurações da planta',
    shortcuts: 'Atalhos de teclado',
    language: 'Idioma',
    projectNamePlaceholder: 'Nome da planta...',
    tools: {
      ...englishTranslations.tools,
      select: 'Selecionar',
      pencil: 'Lápis',
      eraser: 'Borracha',
      line: 'Linha',
      rectangle: 'Retângulo',
      circle: 'Círculo',
      rect_select: 'Seleção retangular',
      fill: 'Preencher área',
      move: 'Mover seleção',
      hand: 'Mão',
      place_core: 'Posicionar o Núcleo',
      place_storage: 'Posicionar objeto',
      annotation: 'Anotação',
    },
    tooltips: {
      ...englishTranslations.tooltips,
      select: 'Selecione uma célula ou inspecione (V)',
      pencil: 'Pinte células com a cor ativa (P)',
      eraser: 'Apague o conteúdo das células (E)',
      line: 'Desenhe uma linha reta ou diagonal (L)',
      rectangle: 'Desenhe um cômodo ou bloco retangular (R)',
      circle: 'Desenhe um cômodo ou estrutura circular perfeita (C)',
      place_core: 'Posicione a imagem completa do Núcleo (K)',
      place_storage: 'Posicione móveis, estações e estruturas',
      hand: 'Mova a tela arrastando (H)',
      rect_select: 'Selecione uma área para copiar, mover ou apagar (S)',
      fill: 'Preencha uma área conectada (B / G)',
      move: 'Mova as células da seleção (M)',
      annotation: 'Adicione ou edite uma anotação de texto em uma célula (T)',
    },
    placeCore: {
      ...englishTranslations.placeCore,
      title: 'Posicionar o Núcleo',
      centerOnBlueprint: 'Centralizar o Núcleo na planta',
      centerTooltip: 'Posiciona a imagem completa do Núcleo exatamente no centro da planta',
      placedSuccessToast: 'Núcleo posicionado no centro da planta',
      hint: 'Clique para posicionar a imagem completa do Núcleo ou use o botão para centralizá-lo.',
    },
    toolOptions: {
      ...englishTranslations.toolOptions,
      brushSize: 'Espessura',
      eraseObjects: 'Apagar objetos e pisos',
      rectMode: 'Modo do retângulo',
      circleMode: 'Modo do círculo',
      circleOrigin: 'Origem do desenho',
      fromCenter: 'A partir do centro (simétrico)',
      fromCorner: 'A partir do canto',
      radiusLabel: 'Raio',
      diameterLabel: 'Diâmetro',
      outline: 'Somente paredes (vazio)',
      filled: 'Preenchimento sólido',
      connectedOnly: 'Somente células conectadas',
    },
    doorOrientation: {
      ...englishTranslations.doorOrientation,
      title: 'Orientação da porta',
      horizontal: 'Horizontal',
      vertical: 'Vertical',
    },
    objectRotation: {
      ...englishTranslations.objectRotation,
      title: 'Orientação do objeto',
      direction: rotation => ({ 0: 'Cima', 90: 'Direita', 180: 'Baixo', 270: 'Esquerda' }[rotation] ?? `${rotation}°`),
      shortcutsHint: 'Atalhos: [ e ] giram 90°',
    },
    doorTooltip: {
      ...englishTranslations.doorTooltip,
      title: 'Orientação da porta',
      text: 'Aqui você pode alternar a orientação da porta entre horizontal e vertical.',
      dismiss: 'Fechar',
    },
    properties: 'Propriedades',
    dimensions: 'Dimensões da planta',
    width: 'Largura',
    height: 'Altura',
    cells: 'células',
    cellSize: 'Tamanho visual',
    zoom: 'Zoom',
    viewOptions: 'Opções de visualização',
    showGrid: 'Mostrar linhas da grade',
    showCenterGuide: 'Guia central',
    showMajorGrid: 'Guias de blocos 16×16',
    showCoordinates: 'Réguas e coordenadas',
    gridBackground: 'Fundo da planta',
    gridBgLight: 'Claro (papel / planta)',
    gridBgDark: 'Escuro (carvão)',
    gridThickness: 'Espessura das linhas',
    gridThicknessThin: 'Fina (1 px)',
    gridThicknessMedium: 'Média (1,5 px)',
    gridThicknessThick: 'Grossa (2,5 px)',
    blockDivisionContrast: 'Divisórias escuras entre blocos',
    centerCanvas: 'Centralizar planta',
    fitToScreen: 'Ajustar à tela',
    resetZoom: 'Redefinir zoom (100%)',
    selection: 'Seleção',
    noSelection: 'Nenhuma área selecionada',
    selectionCoords: 'Posição inicial',
    selectionDims: 'Dimensões',
    selectionCount: 'Células selecionadas',
    copy: 'Copiar',
    cut: 'Recortar',
    paste: 'Colar',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    fillSelection: 'Preencher com a cor ativa',
    clearSelection: 'Limpar seleção',
    mirror: {
      ...englishTranslations.mirror,
      title: 'Modo espelho',
      realtime: 'Espelhamento em tempo real',
      none: 'Desativado',
      horizontal: 'Horizontal (esquerda / direita)',
      vertical: 'Vertical (cima / baixo)',
      quad: 'Quádruplo (4 quadrantes)',
      axisLabelH: 'Eixo horizontal de simetria',
      axisLabelV: 'Eixo vertical de simetria',
      axisShortH: 'EIXO H',
      axisShortV: 'EIXO V',
      mirrorSelectionTitle: 'Copiar seleção para o lado oposto',
      mirrorSelectionOppositeH: 'Visualizar e copiar para o lado oposto (Leste ↔ Oeste)',
      mirrorSelectionOppositeV: 'Visualizar e copiar para o lado oposto (Norte ↕ Sul)',
      flipSelectionH: 'Inverter seleção na horizontal',
      flipSelectionV: 'Inverter seleção na vertical',
      duplicatedOppositeH: 'Área duplicada com espelhamento horizontal.',
      duplicatedOppositeV: 'Área duplicada com espelhamento vertical.',
      flippedH: 'Seleção invertida na horizontal.',
      flippedV: 'Seleção invertida na vertical.',
      centeredH: 'Seleção centralizada na horizontal.',
      centeredV: 'Seleção centralizada na vertical.',
      centeredBoth: 'Seleção centralizada nos dois eixos.',
      centerTitle: 'Centralizar seleção',
      centerH: 'H',
      centerV: 'V',
      centerBoth: 'Ambos',
      mirrorH: 'Copiar L ↔ O',
      mirrorV: 'Copiar N ↕ S',
      flipH: 'Inverter H',
      flipV: 'Inverter V',
    },
    palette: 'Paleta de cores',
    addColor: 'Adicionar cor',
    editColor: 'Editar cor',
    deleteColor: 'Excluir',
    colorName: 'Nome do elemento',
    colorHex: 'Cor (HEX)',
    saveColor: 'Salvar',
    cancel: 'Cancelar',
    defaultColors: {
      ...englishTranslations.defaultColors,
      wall: 'Parede / Limite',
      floor: 'Piso / Caminho',
      doorway: 'Entrada / Porta',
      storage: 'Armazenamento / Baús',
      workshop: 'Oficina / Estações',
      farm: 'Área de cultivo',
      enclosure: 'Cercado de animais',
      core: 'Núcleo / Portal',
      statue: 'Estátua / Altar',
      lighting: 'Iluminação / Tochas',
      npc: 'Quarto de NPC / Móveis',
      other: 'Outro / Personalizado',
    },
    legend: 'Legenda e estatísticas',
    emptyCells: 'Vazias',
    totalOccupied: 'Ocupadas',
    newProjectModal: {
      ...englishTranslations.newProjectModal,
      title: 'Criar nova planta',
      desc: 'Defina as dimensões iniciais da grade de construção.',
      width: 'Largura (células)',
      height: 'Altura (células)',
      presets: 'Tamanhos predefinidos',
      namePlaceholder: 'Minha base principal...',
      presetRoom: 'Cômodo',
      presetMedium: 'Base média',
      presetLarge: 'Complexo grande',
      presetHuge: 'Base enorme',
      create: 'Criar planta',
      cancel: 'Cancelar',
      confirmWarning: 'As alterações não salvas na planta atual serão perdidas.',
    },
    resizeModal: {
      ...englishTranslations.resizeModal,
      title: 'Redimensionar planta',
      desc: 'Altere as dimensões da grade de trabalho.',
      currentSize: 'Tamanho atual',
      newSize: 'Novo tamanho',
      trimWarning: 'Atenção! Ao reduzir a planta, {count} células ficarão fora dos limites e serão removidas.',
      apply: 'Aplicar alterações',
      cancel: 'Cancelar',
    },
    exportModal: {
      ...englishTranslations.exportModal,
      title: 'Exportar imagem da planta',
      desc: 'Gere uma imagem PNG em alta resolução.',
      format: 'Formato',
      fileName: 'Nome do arquivo',
      scale: 'Resolução da exportação',
      scaleNormal: 'Normal (16 px / célula)',
      scaleHigh: 'Alta (24 px / célula)',
      scaleUltra: 'Ultra HD (36 px / célula)',
      scalePoster: 'Pôster 4K (48 px / célula)',
      background: 'Cor do fundo',
      bgDark: 'Cinza carvão escuro',
      bgNavy: 'Azul-marinho técnico',
      bgLight: 'Fundo claro',
      bgTransparent: 'Transparente',
      includeGrid: 'Incluir linhas da grade',
      includeLegend: 'Incluir legendas de cores e objetos',
      export: 'Baixar PNG',
      cancel: 'Cancelar',
      exporting: 'Gerando imagem...',
    },
    exportCodeModal: {
      ...englishTranslations.exportCodeModal,
      title: 'Código compartilhável',
      description: 'Copie este código e compartilhe em qualquer rede social ou fórum. Qualquer pessoa poderá importá-lo no editor para carregar seu projeto.',
      copy: 'Copiar código',
      copied: 'Código copiado para a área de transferência!',
      download: 'Baixar como arquivo',
      cancel: 'Cancelar',
      errorGenerate: 'Não foi possível gerar o código.',
      errorUnexpected: 'Erro inesperado ao gerar o código.',
    },
    importCodeModal: {
      ...englishTranslations.importCodeModal,
      title: 'Importar código',
      description: 'Cole aqui o código CKBP que compartilharam com você para carregar o projeto no editor.',
      placeholder: 'Cole o código CKBP aqui...',
      clear: 'Limpar',
      import: 'Carregar projeto',
      importing: 'Carregando...',
      cancel: 'Cancelar',
      errorEmpty: 'Cole um código primeiro.',
      errorInvalid: 'Código inválido ou corrompido.',
    },
    shortcutsModal: {
      ...englishTranslations.shortcutsModal,
      title: 'Atalhos de teclado',
      toolsSection: 'Ferramentas',
      canvasSection: 'Navegação da tela',
      clipboardSection: 'Edição e área de transferência',
      panInfo: 'Botão do meio do mouse ou Espaço + arrastar',
      panDirect: 'Deslocamento direto',
      zoomInfo: 'Roda do mouse sobre o cursor ou teclas + / -',
      zoomInOut: 'Aumentar / diminuir zoom',
      scrollWheel: 'Roda do mouse',
      spaceDrag: 'Espaço + arrastar',
      middleButton: 'Botão do meio',
      close: 'Fechar',
    },
    defaultProjectName: 'Planta da base de Core Keeper',
    toolsSection: 'Ferramentas',
    change: 'Alterar',
    size: 'Tamanho',
    origin: 'Origem',
    activeColor: 'Cor ativa',
    outsideCanvas: 'Fora da planta',
    newColor: 'Nova cor',
    zoomOut: 'Diminuir zoom',
    zoomIn: 'Aumentar zoom',
    closeModal: 'Fechar janela',
    propertiesPanelAria: 'Painel de propriedades',
    toolbarAria: 'Barra de ferramentas',
    copyTooltip: 'Copiar (Ctrl+C)',
    cutTooltip: 'Recortar (Ctrl+X)',
    fillSelectionTooltip: 'Preencher seleção com a cor ativa',
    deleteTooltip: 'Excluir (Del / Backspace)',
    editColorTooltip: 'Editar cor',
    deleteColorTooltip: 'Excluir cor',
    rectOutlineTooltip: 'Desenha paredes no perímetro e deixa o interior vazio',
    rectFilledTooltip: 'Desenha um bloco sólido de células',
    circleOutlineTooltip: 'Desenha um anel de paredes e deixa o interior vazio',
    circleFilledTooltip: 'Desenha um disco circular sólido de células',
    circleFromCenterTooltip: 'Clique na célula central e expanda simetricamente para fora',
    circleFromCornerTooltip: 'Arraste entre dois cantos de um quadrado',
    clearBlueprint: 'Limpar planta',
    confirmClearBlueprint: 'Sim, apagar tudo',
    confirmClearQuestion: 'Tem certeza?',
    annotationPrompt: 'Texto da anotação:',
    annotationEditPrompt: 'Editar anotação:',
    annotationAdded: 'Anotação adicionada',
    annotationUpdated: 'Anotação atualizada',
    annotationDeleted: 'Anotação excluída',
    alerts: {
      ...englishTranslations.alerts,
      invalidJson: 'O arquivo selecionado não é uma planta JSON válida.',
      projectLoaded: 'Planta carregada.',
      projectSaved: 'Planta salva como arquivo JSON.',
      imageExported: 'Imagem da planta exportada.',
      codeCopied: 'Código copiado para a área de transferência.',
      codeDownloaded: 'Código baixado como arquivo.',
      clipboardEmpty: 'A área de transferência está vazia.',
      copied: 'Área copiada para a área de transferência.',
      cut: 'Área recortada para a área de transferência.',
      pasted: 'Área colada. Clique na tela para posicioná-la.',
    },
    imageExport: {
      colorLegend: 'LEGENDA DE CORES',
      floorLegend: 'LEGENDA DE PISOS',
      objectLegend: 'LEGENDA DE OBJETOS',
      tiles: 'células',
      placed: 'posicionados',
      scale: 'Escala 1:1',
      blueprint: 'Planta de Core Keeper',
    },
    footer: {
      ...englishTranslations.footer,
      cursorPos: 'Célula',
      gridScale: 'Escala de blocos 1:1 de Core Keeper',
      panHint: 'Espaço + arrastar ou botão do meio para mover',
    },
};

export const translations: Record<Language, Translations> = {
    es: spanishTranslations,
    en: englishTranslations,
    pt: portugueseTranslations,
};

export function formatTranslation(
    template: string,
    values: Readonly<Record<string, string | number>>,
): string {
    return template.replace(/\{([^}]+)\}/g, (placeholder, key: string) =>
      Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : placeholder,
    );
}


