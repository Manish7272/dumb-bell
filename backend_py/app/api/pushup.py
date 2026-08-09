from fastapi import APIRouter

from app.schemas.pushup_schema import FrameRequest

from app.services.pushup_service import PushupService

from app.utils.image_decoder import ImageDecoder


router = APIRouter(
    prefix="/pushup",
    tags=["Pushup"]
)

service = PushupService()


@router.post("/process")
def process(request: FrameRequest):

    frame = ImageDecoder.decode(request.image)

    result = service.process(frame)


    

    return result