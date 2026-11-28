extends Control

class SourceData:
	var name: String
	var text: String
	
	func _init(p_name: String, p_text: String):
		name = p_name
		text = p_text

const Source = preload("res://components/source.tscn")

var sources: Array[SourceData] = [
	SourceData.new("SOURCE1", "text1"),
	SourceData.new("SOURCE2", "text2")
]

# Called when the node enters the scene tree for the first time.
func _ready() -> void:	
	for s in sources:
		var button = Button.new()
		button.text = s.name
		button.pressed.connect(_open_source.bind(s))
		$VBoxContainer.add_child(button)


# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
	pass

func _open_source(source_data: SourceData):
	var source = Source.instantiate()
	
	source.title = source_data.name
	source.text = source.text
	
	add_child(source)
	
func _on_button_pressed() -> void:
	print("Button Pressed!")
