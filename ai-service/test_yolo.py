from ultralytics import YOLO

model = YOLO("yolo11n.pt")

results = model("uploads/E108ZHCJ.avif", save=True)

for result in results:

    print("Boxes:", result.boxes)

    for box in result.boxes:

        cls = int(box.cls)

        print(
            model.names[cls],
            float(box.conf)
        )