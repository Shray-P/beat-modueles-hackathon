extends Node2D

@onready var title_label = %Title
@onready var text_label = %Text

var title: String
var text: String

# Called when the node enters the scene tree for the first time.
func _ready() -> void:
	title_label.text = title
	text_label.text = text


# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
	pass
