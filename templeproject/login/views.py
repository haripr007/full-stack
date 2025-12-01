from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from .models import loginform,feedbackform,fileupload
from django.views.decorators.csrf import csrf_exempt
def showdata(request):
    return HttpResponse("<h1>This is a Django project</h1>")

def message(request):
    return HttpResponse("<h1>Welcome to our page</h1>")
@csrf_exempt
def logindata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        regno=data.get("regno")
        phoneno=data.get("phoneno")
        address=data.get("address")
        loginform.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            regno=regno,
            phoneno=phoneno,
            address=address
        )
        return JsonResponse({"message":"registered successfully"})
    return JsonResponse({"error":"only post method is allowed"})
@csrf_exempt
def feedbackdata(request):
    if request.method=='POST':
        data=json.loadsrequest.body.decode("utf-8")
        regno=data.get("regno")
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        phoneno=data.get("phoneno")
        rating=data.get("rating")
        comment=data.get("comment")
        feedbackform.objects.create(
            regno=regno,
            firstname=firstname,
            lastname=lastname,
            email=email,
            phoneno=phoneno,
            rating=rating,
            comment=comment,
        )
        return JsonResponse({"message":"registered successfully"})
    return JsonResponse({"error":"only post method is allowed"})

@csrf_exempt
def login(request):
      if request.method=="POST":
       data=json.loads(request.body.decode("utf-8"))
       email=data.get("email")
       password=data.get("password")
       user=loginform.objects.filter(email=email,password=password)
       if user:
           return JsonResponse({"message":"login Successfully"})
       else:
           return JsonResponse({"Error":"invalid Email/Password"})
      return JsonResponse({"error":"only post method is allowed"})
@csrf_exempt
def fileup(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        documentation=request.POST.get("documentation")
        image=request.POST.get("image")
        medialink=request.POST.get("medialink")
        user = fileupload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            image=image,
            medialink=medialink
        )
        if user:
           return JsonResponse({"Message":"file uploaded  Successfully"})
        else:
           return JsonResponse({"Error":"invalid Email/Password"})
    return JsonResponse({"error":"only post method is allowed"})
       
@csrf_exempt           
def getalldata(request):
    if request.method=="GET":
        users=loginform.objects.all()
        data=[]
        for  user  in    users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "confirmpassword":user.confirmpassword,
                "regno":user.regno,
                "phoneno":user.phoneno,
                "address":user.address
            })
        print(user)
        return JsonResponse({"data":data})
    return JsonResponse({"error":"GET method"})

@csrf_exempt
def deletedata(request):
    if request.method=='DELETE':
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        users=loginform.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"message""removed Succesfully"})
        else:
            return JsonResponse({"error":"Not Found"})
    return JsonResponse({"error":"Only Delete Method is allowed"})

@csrf_exempt
def updateuser(request):
    if request.method=='PUT':
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        loginform.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        regno=data.get("regno"),
        phoneno=data.get("phoneno"),
        address=data.get("address")
        )
        return JsonResponse({"message":"update successful"})
    return JsonResponse({"error":"only put method is allowed"})
        



        
